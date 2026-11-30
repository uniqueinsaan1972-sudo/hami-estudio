# HAMI ESTUDIO website

React 18 · TypeScript · Vite · GSAP + ScrollTrigger. Mobile-first, no runtime UI framework (hand-written CSS in `src/styles/hami.css`).

    npm install
    npm run dev      # local
    npm run build    # type-check + production build

## Add real content (nothing is invented)
- **Projects:** `src/data/projects.ts` (empty = "coming soon" state, no fake work). Put photos in `public/images/originals`, run `npm run images`, then reference the generated `.jpg`. The first project's `cover` becomes the hero photograph.
- **Services:** `src/data/services.ts` — confirm/trim to what the studio really offers; add `image` per service.
- **Testimonials:** `TESTIMONIALS` in `src/data/site.ts` (empty = section hidden).
- **LinkedIn / Behance:** intentionally not shown until official URLs exist.
- **Domain:** change `SITE.url` in `src/data/site.ts`, `public/sitemap.xml`, `public/robots.txt`, `index.html`.
- Until photos exist, original abstract architectural artwork (`ArchScene`) is shown. It is never labelled as a real project.

## Contact form (server-side, `api/contact.ts`)
Deploy on Vercel and set the variables in `.env.example` (never commit real values).
- **Email:** Resend (`RESEND_API_KEY`, verified sender).
- **WhatsApp:** Meta WhatsApp Business Cloud API with an approved template that has 4 body variables (name, project type, location, phone). A plain `wa.me` link cannot send notifications, so the form uses the API; the floating button is a normal click-to-chat link.
- The form reports success if at least one channel delivered, otherwise shows an error with WhatsApp/email fallbacks. Includes validation, honeypot and basic rate-limiting.

## Opening animation
Full intro plays once per browser session on `/` (skippable, disabled for reduced-motion). Later visits/navigation skip it and play the hero at 2.2x speed.

## Publishing (Vercel)
1. Push this folder to a GitHub repo and import it in Vercel (Framework: Vite). Every push redeploys automatically.
2. The contact form needs no setup: it opens WhatsApp (number in `src/data/site.ts`) with the visitor's message ready to send.
3. Open the Vercel URL on a phone and test the intro, hero, map, menu, services, projects and contact form.

## Fonts
- Client font pair: **Argent** (headings, numbers, highlighted words) + **Source Sans** (everything else).
- Argent is a commercial font, so **Source Serif 4** is the fallback loaded from Google Fonts; Source Sans 3 is the current name of Source Sans Pro.
- To use real Argent: put the licensed `argent-regular.woff2` (and optional italic) in `public/fonts/` and replace the `@font-face` for "Argent" at the top of `src/styles/hami.css` with `src:url("/fonts/argent-regular.woff2") format("woff2")`.

## Logo
`src/components/LogoMark.tsx` is the vector symbol rebuilt from the construction sheet (9:12). Static copies: `public/logo-mark.svg` (white) and `public/logo-mark-black.svg`. Replace the path in `LogoMark.tsx` if the official master SVG is supplied.


## SEO, AEO, GEO and blog (how it works)
- **One source of truth:** `src/data/seo.ts` builds every page's title, description, canonical, Open Graph image, JSON-LD (WebPage, Service, CreativeWork, BlogPosting, FAQPage, BreadcrumbList) and a crawlable HTML snapshot. `src/lib/seo.ts` applies it while visitors navigate.
- **Build:** `npm run build` = type-check, `vite build`, then `scripts/prerender.mjs`, which writes a real HTML file for every URL, `404.html` and `sitemap.xml` (with image entries). The build fails if the template cannot be processed.
- **Organization / Founder / team schema:** hand-written in `index.html` (`@graph`). Edit it there if business details change, and keep `src/data/site.ts` in step.
- **Add a blog article:** add an entry to `src/data/articles.ts`, run `npm run og` (creates the 1200x630 share card), then `npm run check:seo`. The blog index, sitemap, prerender and share buttons update automatically. Write from real studio experience; do not invent statistics, prices or client stories.
- **Add a project:** add it to `src/data/projects.ts` (see above), run `npm run images` and `npm run og`. Remove `demo: true` only for real, completed work.
- **Checks:** `npm run check:seo` (add `-- --dist` after a build) verifies title/description length and uniqueness, one H1 per page, internal links, image files, declared image sizes, JSON-LD and the sitemap.
