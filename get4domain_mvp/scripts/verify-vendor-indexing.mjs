// Vendor-site robots.txt, sitemap.xml and page tag, checked through the real host rewrite against a fake API (no database, no live server).
// Build first with the fake API address, because Next bakes it in:
//   NEXT_PUBLIC_API_URL=http://127.0.0.1:3987 npm run build && npm run verify:vendor-indexing
import http from 'node:http';
import { spawn } from 'node:child_process';

const API_PORT = 3987;
const WEB_PORT = 3988;
const base = { preview: false, themeRef: null, themeNotice: null, pagesLimit: 1, pack: null, theme: null, paymentsEnabled: false, checkoutMode: 'NONE' };
const cms = (o) => ({ businessName: 'Test Shop', tagline: null, about: null, logo: null, banner: null, phone: null, whatsapp: null, email: null, address: null, seoTitle: null, seoDesc: null, seoKeywords: null, testimonials: [], pages: null, ...o });
const product = { id: 'p1', name: 'Item', description: null, price: null, image: null, category: null, customFields: null };

/** subdomain -> [API answer (null = 404, as for drafts, unknown and sandbox/demo vendors), expected open] */
const CASES = {
  'old-about': [{ docV2: false, indexable: true, cms: cms({ about: 'Family shop since 1990.' }), products: [] }, true],
  'old-items': [{ docV2: false, indexable: true, cms: cms({}), products: [product] }, true],
  'old-banner-only': [{ docV2: false, indexable: true, cms: cms({ banner: 'https://example.com/a.jpg' }), products: [] }, false],
  'old-blank-about': [{ docV2: false, indexable: true, cms: cms({ about: '   ' }), products: [] }, false],
  'old-no-cms': [{ docV2: false, indexable: true, cms: null, products: [] }, false],
  'old-api-says-no': [{ docV2: false, indexable: false, cms: cms({ about: 'Trial shop.' }), products: [product] }, false],
  'new-real': [{ docV2: true, indexable: true, cms: cms({ about: 'Real text.' }), products: [] }, true],
  'new-starter': [{ docV2: true, indexable: false, cms: cms({ about: 'Starter text.' }), products: [product] }, false],
  'draft-or-demo': [null, false],
};

const api = http.createServer((req, res) => {
  const sub = decodeURIComponent((req.url ?? '').split('?')[0].split('/').pop() ?? '');
  const answer = req.url?.startsWith('/cms/site/') ? CASES[sub]?.[0] : null;
  res.writeHead(answer ? 200 : 404, { 'content-type': 'application/json' });
  res.end(JSON.stringify(answer ? { success: true, data: { ...base, ...answer, vendor: { id: sub, businessName: 'Test Shop', industry: 'general', subdomain: sub } } } : { success: false }));
});

const get = (path, host) => new Promise((resolve, reject) => {
  http.get({ host: '127.0.0.1', port: WEB_PORT, path, headers: { host } }, (r) => {
    let body = ''; r.setEncoding('utf8'); r.on('data', (c) => { body += c; }); r.on('end', () => resolve({ status: r.statusCode, body }));
  }).on('error', reject);
});

let failed = 0; let passed = 0;
const ok = (name, cond, detail = '') => { if (cond) { passed += 1; } else { failed += 1; } console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${cond ? '' : `  ${detail}`}`); };

await new Promise((r) => api.listen(API_PORT, '127.0.0.1', r));
const web = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(WEB_PORT)], { stdio: 'ignore' });
try {
  let up = false;
  for (let i = 0; i < 60 && !up; i += 1) { await new Promise((r) => setTimeout(r, 500)); up = await get('/robots.txt', 'localhost').then((r) => r.status === 200, () => false); }
  if (!up) throw new Error('web app did not start (was it built?)');
  for (const [sub, [, open]] of Object.entries(CASES)) {
    const host = `${sub}.get4domain.com`;
    const [robots, sitemap, page] = await Promise.all([get('/robots.txt', host), get('/sitemap.xml', host), get('/', host)]);
    const closed = /^Disallow: \/\s*$/m.test(robots.body);
    ok(`${sub}: robots.txt is ${open ? 'open and names its own sitemap' : 'closed'}`, open ? !closed && /^Allow: \/$/m.test(robots.body) && robots.body.includes(`Sitemap: https://${host}/sitemap.xml`) : closed, robots.body);
    ok(`${sub}: sitemap ${open ? 'lists the home page' : 'is empty'}`, open ? sitemap.body.includes(`<loc>https://${host}/</loc>`) : !sitemap.body.includes('<loc>'), sitemap.body);
    if (open) ok(`${sub}: home page answers 200 and has no noindex`, page.status === 200 && !/<meta name="robots" content="[^"]*noindex/.test(page.body), String(page.status));
  }
  const main = await get('/robots.txt', 'get4domain.com');
  ok('main site robots.txt still open', /^Allow: \/$/m.test(main.body) && !/^Disallow: \/\s*$/m.test(main.body), main.body);
} finally { web.kill(); api.close(); }
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
