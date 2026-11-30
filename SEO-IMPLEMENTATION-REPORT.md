# HAMI ESTUDIO — SEO / AEO / GEO / AIO / SXO implementation report

Date: 30 Nov 2026 · Site: https://hamiestudio.site · Codebase: `hamiestudio-final-v9` (React 18 + Vite SPA)

## 0. Read this first

| Status | Item |
|---|---|
| Done in code | Everything in sections 2–4 below. |
| **Not yet verified** | I could not run `npm install`, `vite build`, Lighthouse or PageSpeed Insights in my environment (no network). The new data layer, prerender script, sitemap, JSON-LD and link/image checks were run and pass; React/CSS changes were reviewed but **not rendered in a browser**. Before deploying: `npm install && npm run build && npm run preview`, then click through Home, a project, a service, the blog and the share buttons on phone and desktop. |
| Needs your access | Google Search Console, Bing Webmaster Tools, Google Business Profile, hosting (domain redirect). See section 7. |
| Not done on purpose | City/doorway pages, fake reviews, fake projects, bought links, hidden text, invented addresses. |

## 1. Audit findings (before)

1. **Client-rendered SPA with one shared `<head>`.** Every URL served the same title, description and canonical (home) until JavaScript ran. Bing, social crawlers and many AI crawlers do not run JS, so they saw an empty page. *Biggest issue.*
2. Per-page metadata was set client-side only; `og:image` was the same generic card everywhere; no `og:image:alt`, no article tags.
3. `sitemap.xml` was hand-written, had no image entries, and would go stale when pages were added.
4. Catch-all rewrite returned HTTP 200 + `index.html` for any junk URL (soft 404s).
5. Home title was 76 characters; service/project titles were just the bare name ("Services", "The Studio").
6. Structured data: one `ProfessionalService` block; FAQ JSON-LD injected by JS; no Person, Service, Breadcrumb, Article or ImageObject data; founder not machine-readable.
7. No blog, no breadcrumbs, no share buttons.
8. No content answering the real questions customers ask (what an architecture firm does, costs, choosing an architect…).
9. Phone shown as `03457254660` on the site vs `+92 345 7254660` in your brand identity.
10. Good already: self-hosted AVIF/WebP at 480/960/1600 with width/height, lazy loading, descriptive file names, alt text, skip link, security headers, Instagram as only social profile, honest "illustrative" labelling of demo projects.

## 2. What was implemented

**Crawlability / technical SEO**
- `src/data/seo.ts` = single source of truth for every page's title, description, canonical, OG image, JSON-LD and crawlable body text.
- `scripts/prerender.mjs` (runs inside `npm run build`): writes a real HTML file for each of the 30 URLs with unique head tags, JSON-LD and a text snapshot inside `#root`, plus `404.html` and `sitemap.xml`. React replaces the snapshot on load. The build fails loudly if anything is off.
- `vercel.json`: catch-all rewrite removed → unknown URLs now return a real **404** (noindex page); long-cache headers added for fonts, client logos and OG cards.
- `sitemap.xml` generated automatically, with image entries (caption + title) for projects, services and articles. `robots.txt` allows all crawlers and links the sitemap. `llms.txt` added (an emerging convention; no guaranteed effect).
- Titles ≤ 65 chars and descriptions 70–160 chars, all unique (enforced by `npm run check:seo`). Exactly one H1 per page.
- Breadcrumb UI + `BreadcrumbList` JSON-LD on service, project, blog and static pages.
- Existing URLs preserved; nothing renamed.

**Structured data (all valid JSON-LD, parsed in tests)**
- Sitewide (`index.html`): `Organization` + `ProfessionalService` with name, alt name, logo, contact, `areaServed` (5 cities), `knowsAbout`, `sameAs` (Instagram only); `Person` nodes for Hammad Mir (CEO & Founder), Mahin Ali Mir (Co-Founder), Aneeza Mir (Business Development Executive). **No address, geo, rating or review data** because none is verified.
- Per page: `WebSite`/`WebPage`, `CollectionPage` + `ItemList`, `AboutPage`, `ContactPage`, `Service` (per service), `CreativeWork` + `ImageObject` (per project, described as illustrative where applicable), `Blog`/`BlogPosting`, `FAQPage`.
- Note: Google now shows FAQ rich results only for a few site types, so expect no FAQ snippet in Google; the markup still helps Bing and AI systems parse the answers.

**AEO / GEO / AIO content**
- FAQ expanded with the exact questions from your brief (what an architecture firm does; architecture vs interior design; choosing an architect; cost in Pakistan; design process; modern residential architecture; who founded HAMI ESTUDIO).
- New blog (`/blog`, `/blog/:slug`) with 6 original guides. Each opens with a 40–60-word direct answer, then detail, a short FAQ and internal links to services/contact. Author is "HAMI ESTUDIO" (not attributed to a named person).
- Home page gained a text section (residential / commercial / villa design, cities served, links to guides) and CTAs: EXPLORE OUR PROJECTS, CONTACT HAMI ESTUDIO. Service pages: DISCUSS YOUR DESIGN. Project pages: START YOUR PROJECT. Studio page: "Where we work" block.
- Phone standardised to `+92 345 7254660` (display); `tel:` and WhatsApp links unchanged.

**Image / visual search**
- 21 branded 1200×630 social cards generated in `public/og/` (one per project, service, article); `og:image:width/height/alt` and `twitter:image:alt` set.
- Image sitemap; `ImageObject` schema with caption, creator and copyright holder.
- The check script confirms every image file and every AVIF/WebP size exists and that declared width/height match the real file.

**Sharing**
- `ShareBar` on projects, services and articles: WhatsApp, Facebook, LinkedIn, Pinterest (with image), X, Instagram, Copy link, native share on phones. Instagram has no web share URL, so that button copies the link and tells the visitor to paste it into Instagram.

**Publishing system**
- Add an object to `src/data/articles.ts` → blog index, article page, sitemap, schema, breadcrumbs and share buttons all appear (README has the 3-step workflow).

## 3. Keyword-to-page map

I had no access to keyword-volume tools (Google Keyword Planner, Search Console, Ahrefs/Semrush), so **I have not claimed any search volumes**. Targets are mapped by intent; validate demand in Keyword Planner / Search Console after indexing.

| Target | Page | Notes |
|---|---|---|
| Architecture firm / studio Pakistan | `/` (title, H2, intro) | Brand + category + country |
| Interior design Pakistan | `/services/interior-designing`, `/blog/architecture-vs-interior-design` | |
| Architects in Lahore / architecture firm Lahore | `/` + `/studio` ("Where we work") + `/contact` | No separate city pages: they would be doorway pages. Lahore appears honestly as a served city. |
| Residential architecture | `/services/architectural-design`, `/blog/designing-homes-for-pakistans-climate` | |
| Modern house design Pakistan | `/blog/designing-homes-for-pakistans-climate`, residential projects | |
| Villa architecture and interior design Lahore | `/projects/luxury-residence`, `/projects/luxury-villa` | Only credible once real villa projects exist |
| Commercial architecture | `/projects/commercial-building`, `/projects/modern-office` | |
| What does an architecture firm do? | `/blog/what-does-an-architecture-firm-do` + FAQ | Direct-answer format |
| How much does architectural design cost in Pakistan? | `/blog/architectural-design-cost-in-pakistan` + FAQ | Explains structure and cost drivers, no invented rates |
| How do I choose an architect? | `/blog/how-to-choose-an-architect-in-pakistan` | |
| Design process | `/blog/architectural-design-process-stages` | |

**Competitor/SERP observation (one live check):** results for "architecture firm Lahore" were dominated by Google Business Profiles, directories (Clutch, Architizer, Archilovers), a Graana "best architects in Lahore" list and Behance. A search for "HAMI ESTUDIO" returned unrelated studios, so the brand has little search presence yet. Winning here means getting listed where those results come from (section 6), not just on-page work.

## 4. Verification performed

- `npm run check:seo`: 30 pages, 279 internal links, 39 image sets, titles/descriptions/H1/JSON-LD/sitemap → **passed**.
- Prerender dry run against the project template: 30 pages + `404.html` + `sitemap.xml`; every JSON-LD block parsed as JSON; head tags de-duplicated correctly.
- TypeScript: reviewed with stubbed React typings (no unused imports/locals from my edits). Full `tsc -b` still needs to run on your side with real dependencies.
- **Not done:** Lighthouse/PSI/Core Web Vitals measurement, rendering in desktop/mobile browsers, Rich Results Test, real share-button clicks.

## 5. Performance notes (not measured; to check after `npm run build`)

- Image delivery is already strong (AVIF/WebP, responsive sizes, lazy loading).
- The static snapshot gives crawlers (and first paint) real text; check CLS on first load when React takes over.
- Google Fonts CSS (Bricolage Grotesque + Instrument Sans) is render-blocking and cross-origin. Self-hosting those two families as WOFF2 in `/public/fonts` (as already done for Archivo/Montserrat/Poppins) would help LCP; I could not download them from here.
- Articles add some text to the main JS bundle because `seo.ts` is shared; if bundle size matters, load article data lazily later.
- GSAP + Lenis smooth-scroll are the likely INP/main-thread cost; profile on a mid-range Android phone.

## 6. Things I recommend you decide (content/trust)

1. **Projects are illustrative.** The site already labels them honestly; schema describes them as such. Replace with real, photographed projects (with permission) to compete for "villa/residential architecture Lahore". Remove `demo: true` only for real work.
2. **Footer stats ("100+ projects delivered, 6+ years, 2M+ sqf") sit awkwardly beside "illustrative" projects.** Keep only claims you can substantiate; I did not mark them up in schema.
3. **Reviews** on the home page use marketplace-style usernames. I did not add `Review`/`AggregateRating` schema (self-published, unverifiable reviews can trigger penalties). Link each to its source, or ask clients for named reviews.
4. **Client logos** (including Pak Army): confirm you have permission to display them.
5. **Article accuracy:** please have a founder read the six articles (especially PCATP and approval-authority wording) before publishing. They contain no statistics, prices or client stories.
6. **Genuine authority sources** (never bought): Google Business Profile (service-area business; do not invent a street address), Behance, Archilovers, Architizer, Pinterest, LinkedIn company page (add to `sameAs` once official), Instagram project posts linking to project pages, guest articles / interviews, local property blogs, supplier and partner pages. Add each to `sameAs` only when it is a real, official profile.

## 7. Access needed from you

- **Google Search Console:** add property `https://hamiestudio.site` (DNS TXT or HTML tag) → submit `https://hamiestudio.site/sitemap.xml` → request indexing for `/`, `/services`, `/projects`, `/blog`.
- **Bing Webmaster Tools:** import from GSC or verify the same way → submit the sitemap.
- **Google Business Profile:** verification requires your own phone/video/postcard; choose service-area business if there is no public office.
- **Hosting (Vercel):** confirm one canonical host (apex or `www`) with a 301 from the other, HTTPS on, and that `npm run build` is the build command (it now includes prerendering).
- **Analytics:** none is installed (the privacy page says no tracking). If you want measurement, tell me which tool and I will add it with consent handling.

## 8. Files changed / added

Added: `src/data/seo.ts`, `src/data/articles.ts`, `src/pages/Blog.tsx`, `src/pages/BlogPost.tsx`, `src/components/Breadcrumbs.tsx`, `src/components/ShareBar.tsx`, `scripts/prerender.mjs`, `scripts/generate-og.mjs`, `scripts/check-seo.mjs`, `scripts/lib/load-seo.mjs`, `public/og/*.jpg` (21), `public/llms.txt`.
Changed: `src/lib/seo.ts` (rewritten), `src/App.tsx`, all pages (per-page SEO calls removed in favour of the central hook; breadcrumbs/share/CTA additions on Home, Project, Service, Studio), `src/data/site.ts` (phone display, Blog nav, team names), `src/data/faq.ts`, `src/styles/hami.css` (appended block), `index.html`, `package.json`, `vercel.json`, `public/robots.txt`, `README.md`.
Removed: `public/sitemap.xml` (now generated at build).

## 9. Design re-applied on top of the SEO build (30 Nov 2026)

The layered backgrounds (paper-cut waves, glass orbs, corner waves) were re-applied after the SEO build, with no SEO file touched or removed. Added `src/components/Backdrop.tsx` and a CSS block appended to `src/styles/hami.css`; the components that use it (`Home`, `ProcessSection`, `Reviews`, `Contact`, `Services`, `Faq`, `LegalPage`, `Blog`) only gained a decorative `aria-hidden` element, so page text, headings, links and structured data are unchanged.

Team change: **Aneeza Mir was removed** from the Studio page, so she was also removed from the matching data so visible content and structured data stay consistent: Person node and `member` entry in `index.html`, the crawler text in `src/data/seo.ts`, the "Who founded HAMI ESTUDIO?" FAQ answer, `public/llms.txt` and `SITE.businessDevelopment`. Section 2 above (listing three Person nodes) therefore now reads two: Hammad Mir and Mahin Ali Mir.
