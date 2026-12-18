# STATUS: Home hero to "Turn Your Website Into a WebApp" (18 Dec 2026)

Branch: work/hero-webapp-18dec (from d3b2f67b). Local commit only. Nothing pushed, deployed, migrated. No .env touched.

## Files changed
- get4domain_mvp/src/components/marketing/home/LeadSpaceHero.tsx (only file)

## What changed
- H1: "Turn Your Website Into a WebApp" (last two words keep the gradient span).
- Subheadline: "Manage your full business operations, along with AI Studio."
- Paragraph: "A professional industry website and the full web-app behind it: leads, CRM, bookings, invoices, WhatsApp and AI content, from your laptop or phone."
- No price line anywhere in the hero text.
- Main button unchanged: "Create your free page" -> /register?product=leadspace (same link as before).
- Second button: "See how it works" -> /how-it-works (existing page). The home page's own "Go Live in 3 Simple Steps" section has no anchor id, and the brief said not to touch other sections, so I linked the page.
- Removed: the three checkmarks (they included "Prepaid wallet"), the "For drivers, freelancers..." line (with its DomainApp link), and the "Verified on WhatsApp · billed from your wallet" caption under the phone.
- Kept: badge, layout, fonts, button styles, phone mockup (Ravi Plumbing Works), component name, section id="leadspace", register link, and the 3 step cards under the hero.

## Checks
- npx tsc --noEmit: clean.
- npm run build (get4domain_mvp): succeeded.
- npm run lint: NOT RUN. The project has no ESLint config; `next lint` stops at an interactive setup prompt. I did not create a config (out of scope). tsc and build are the only checks.

## Home title / meta description
BRAND_TITLE and BRAND_DESCRIPTION (src/constants/site.ts:49,51) contain none of the old wording, so unchanged. They are shared with root layout and JSON-LD.

## Check in the browser (/ on get4domain.com build)
1. Hero shows the new headline, subheadline and paragraph, with no price and no "LeadSpace" text.
2. "Create your free page" opens /register?product=leadspace.
3. "See how it works" opens /how-it-works.
4. Phone mockup is unchanged and the wallet caption is gone.
5. Mobile width: text centred, buttons full width.
6. The 3 step cards under the hero still say "Pay only per verified customer" (see list below).

## Other old wording to fix next (NOT changed)
Marketing and public surfaces only; the signed-in app (dashboard, admin, leadspace app, ls/[slug]) has ~380 more hits, left out on purpose.
All paths are under C:\Get4Domain\get4domain-mseo\get4domain_mvp\src\.

### Same hero component
- components/marketing/home/LeadSpaceHero.tsx:7 "Pay only per verified customer" / "No monthly fee. Top up a wallet and each verified customer is charged once..." (step card 3; step 1 and 2 also mention WhatsApp verify)

### Home page (app/(marketing)/page.tsx)
- :48 FAQ "What is LeadSpace?" ... "pay a small amount only for each verified customer, from a prepaid wallet. There is no monthly fee."
- :51 FAQ "How much does it cost?" ... "Top up your wallet (from ₹499)..." (accurate for DomainApp, review)
- :59-60 comment and <LeadSpaceHero /> (code only)

### Nav / footer / SEO config
- constants/site.ts:58 nav link label "LeadSpace" -> /leadspace
- constants/site.ts:68 SEO entry: "A free landing page, customers verified on WhatsApp, and you pay only for those who verify."
- components/Footer.tsx:16 footer link "LeadSpace"
- config/seo-routes.ts:24 sitemap label "LeadSpace" (priority 0.95)
- app/robots.ts:42 and app/sitemap-leadspace.xml/route.ts (sitemap-leadspace.xml, technical, keep unless the product goes)

### /leadspace page (app/(marketing)/leadspace/page.tsx), whole page is the old product
- :8 title "LeadSpace: Free Page, Pay Per Verified Customer"
- :9 meta description "...pay a small amount only for each verified customer, from a prepaid wallet you control."
- :16, :22, :23, :31-33, :37-38 step/feature/FAQ copy (wallet, per verified customer, no monthly fee)
- :53 "LeadSpace · Your Online Business Visibility Partner"
- :56 H1 "A free page for your business. Pay only for customers who verify."
- :62 CTA link /register?product=leadspace
- :69 "No monthly fee. No contract. Your wallet, your control."
- :107, :114, :122 body copy and FAQ subtitle

### Pricing (app/(marketing)/pricing/page.tsx)
- :17 title "Pricing: LeadSpace, DomainApp & Managed Services"
- :18 meta description "LeadSpace is a free page where you pay only for each verified customer from a prepaid wallet..."
- :38 FAQ "How does LeadSpace pricing work?" (prepaid wallet, per verified customer, no monthly fee)
- :39 FAQ "Is LeadSpace included in DomainApp?"
- :80 card: name LeadSpace, "Free page", "pay only per verified customer", "prepaid wallet. No monthly fee."
- :102 "A free page where you pay only for real customers..."
- :126 "LeadSpace prices per verified customer ... shown in your wallet..."
- :42, :149-150, :169 DomainApp wallet copy (DomainApp, review)
- components/marketing/pricing/CampaignPricing.tsx:105 "Managed Ads is separate from LeadSpace..."

### Features / other marketing (DomainApp wallet, mostly legitimate, review only)
- app/(marketing)/features/page.tsx:16, :31, :58, :98 wallet / prepaid wallet / pay-per-use
- components/marketing/home/AIStudio.tsx:53, CommunicationHub.tsx:9,11,34 ("No monthly fee" WhatsApp API), HomePricing.tsx:27,88,104, lib/pricing.ts:169-170 ("no monthly fee", "pay only when posted")

### Register page (app/register/page.tsx)
- :28-30, :52, :64-65, :71 code for product=leadspace
- :90 "Start free with LeadSpace"
- :91 "A free page for your business. You pay only for customers who verify their number."

### Legal
- app/(marketing)/refund-policy/page.tsx:73,77 "DomainApp Plan & Wallet Refunds" / "Wallet top-up credits" (DomainApp, not LeadSpace; review).
- terms/privacy: no matches in this search.

### Not found
- how-it-works page (components/HowItWorks.tsx): no matches.

## Update: step cards (follow-up change)
Only the STEPS array in get4domain_mvp/src/components/marketing/home/LeadSpaceHero.tsx changed (3 lines). Layout and styling untouched.
- Card 1: "Pick your industry" / "Choose your trade and city. Your professional website is ready in minutes, with services, pictures and prices."
- Card 2: "Customers reach you on WhatsApp" / "Every enquiry and booking comes to you through the Get4Domain WhatsApp number, and lands in your leads list."
- Card 3: "Grow with our team" / "Your site is free to start. Our team runs campaigns to bring you more customers, on a monthly plan you choose."
No prices, wallet, per-verified-customer, no-monthly-fee wording or phone number. The old step-card line in the "Other old wording" list above (LeadSpaceHero.tsx:7) is now fixed.
Build: npm run build succeeded (823 pages). Lint still not configured. Check in browser: three cards under the hero show the new text.

## Update: one hero only (owner correction)
Files changed: get4domain_mvp/src/app/(marketing)/page.tsx, get4domain_mvp/src/components/marketing/HeroMockup.tsx.
- page.tsx: LeadSpaceHero (headline, Ravi Plumbing phone, step cards) no longer used on the home page; import removed. LeadSpaceHero.tsx is NOT deleted. The animated HeroMockup is now the first section under the nav (still inside <div id="domainapp">).
- HeroMockup.tsx: removed only the price pill ("₹999/mo or ₹1,999/mo" + "Billed annually") and the now-unused `Check` import. The headline tag changed h2 -> h1 (same classes, same look): removing LeadSpaceHero removed the page's only h1, and SEO needs one. HeroMockup is used only on the home page.
- Spacing: the Header is `sticky top-0` (in flow, not fixed), so the hero starts right below it; existing hero top padding (pt-6 / sm:pt-10 / lg:pt-14) kept. Nothing is hidden under the nav.
- Built home HTML (.next/server/app/index.html): "Turn Your Website Into" appears once, one <h1>, no "Ravi Plumbing".
- Build: npm run build OK (823 pages), tsc clean. Lint not configured.
- Browser check: hero is first, no price pill, tabs/animation/chips/buttons as before, no double headline, spacing under the nav looks right on mobile and desktop.

### Prices still on the home page (NOT changed, per "keep everything else")
- HeroMockup.tsx: "Buy Now — ₹999/mo" button label (in the hero itself, check this against the no-price decision).
- HeroMockup.tsx: "BOS ₹1,999/mo" inside the phone mockup; "From ₹999/mo" mini-card.
- Home meta/OG description ends "From ₹999/mo." (set outside site.ts BRAND_DESCRIPTION; find where) and JSON-LD Offers with prices.
- HomePricing section, home FAQ "How much does it cost?".
- The old home FAQ "What is LeadSpace?" is still there (page.tsx).
