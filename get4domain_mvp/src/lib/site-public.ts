// What a vendor's own host publishes about itself to search engines: robots.txt and sitemap.xml (industry designs, 15 Oct 2026).
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://gapi.get4domain.com';
export const SITE_BASE = (process.env.NEXT_PUBLIC_SITE_BASE_DOMAIN || 'get4domain.com').toLowerCase();

export interface PublicSiteLite { docV2?: boolean; indexable?: boolean; products?: unknown[] | null; cms?: { about?: string | null; pages?: { slug: string }[] | null } | null }

/** The public site for a subdomain, or null when it does not exist or is still a draft (the API answers 404 for both). Cached for a minute and refreshed on Publish. */
export async function fetchSiteLite(subdomain: string): Promise<PublicSiteLite | null> {
  try {
    const res = await fetch(`${API_BASE}/cms/site/${encodeURIComponent(subdomain)}`, { next: { tags: [`site:${subdomain}`], revalidate: 60 } });
    if (!res.ok) return null;
    const json = await res.json();
    return (json.data ?? json) as PublicSiteLite;
  } catch { return null; }
}

/** A site on the original renderer (docV2 off) counts as filled in once it has an About text or at least one listed item. A banner alone is seeded at sign-up, so it does not count. */
const hasOwnContent = (s: PublicSiteLite): boolean => !!s.cms?.about?.trim() || (s.products?.length ?? 0) > 0;

/**
 * Whether search engines may index a vendor site. The API's `indexable` is always required (false for a preview, a draft or a starter-only site).
 * For sites on the new Website Manager it already covers content. For sites on the original renderer it does not, so an unfilled site stays closed here.
 */
export const mayIndex = (s: PublicSiteLite | null): boolean => !!s && s.indexable === true && (s.docV2 === true || hasOwnContent(s));
