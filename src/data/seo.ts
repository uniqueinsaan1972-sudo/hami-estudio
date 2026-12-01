/*
 * Single source of truth for page-level SEO: titles, descriptions, canonical paths, Open Graph images,
 * JSON-LD and the crawlable HTML snapshot. It is used by
 *   - src/lib/seo.ts          (client side, keeps <head> right while visitors navigate), and
 *   - scripts/prerender.mjs   (build time, writes a real HTML file per URL + sitemap.xml).
 * Keep this file free of React / DOM imports so Node can load it.
 */
import { SITE, PROCESS } from "./site";
import { projects } from "./projects";
import { services } from "./services";
import { articles } from "./articles";
import { areas } from "./areas";
import { FAQS } from "./faq";
import type { ImageAsset } from "./types";

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const DEFAULT_OG = { src: "/og-image.jpg", alt: "HAMI ESTUDIO — architecture and interior design studio, Timeless by Design", width: 1200, height: 630 };

export interface SitemapImage { loc: string; caption: string; title: string }

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  ogImage: { src: string; alt: string; width: number; height: number };
  ogType: "website" | "article";
  noindex?: boolean;
  published?: string;
  modified?: string;
  breadcrumbs: { name: string; path: string }[];
  /** schema.org nodes for this page (without @context). Organization/Person nodes live in index.html. */
  jsonLd: Record<string, unknown>[];
  /** crawlable HTML placed inside #root at build time; React replaces it on load */
  body: string;
  sitemapImages: SitemapImage[];
}

export const abs = (p: string) => (p.startsWith("http") ? p : `${SITE.url}${p === "/" ? "/" : p}`);

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const cities = () => [...SITE.locations];
const cityNodes = () => cities().map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "Country", name: "Pakistan" } }));
const trim = (s: string, n = 158) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

const ogFor = (kind: "project" | "service" | "article" | "area", slug: string, alt: string) => ({
  src: `/og/${kind}-${slug}.jpg`,
  alt,
  width: 1200,
  height: 630,
});

/** Source image used to generate each 1200x630 social card (see scripts/generate-og.mjs). */
export function ogSources(): { out: string; src: string }[] {
  return [
    ...projects.filter((p) => p.cover).map((p) => ({ out: `project-${p.slug}`, src: p.cover!.src })),
    ...services.filter((s) => s.image).map((s) => ({ out: `service-${s.slug}`, src: s.image!.src })),
    ...articles.map((a) => ({ out: `article-${a.slug}`, src: a.image.src })),
    ...areas.map((a) => ({ out: `area-${a.slug}`, src: a.image.src })),
  ];
}

const imageObject = (im: ImageAsset) => ({
  "@type": "ImageObject",
  contentUrl: abs(im.src),
  url: abs(im.src),
  caption: im.alt,
  width: im.width,
  height: im.height,
  creator: { "@id": ORG_ID },
  creditText: "HAMI ESTUDIO",
  copyrightNotice: `© ${SITE.name}`,
});

function crumbsLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

const webPage = (type: string, m: { path: string; title: string; description: string; image?: string; modified?: string; published?: string }) => ({
  "@type": type,
  "@id": `${abs(m.path)}#webpage`,
  url: abs(m.path),
  name: m.title,
  description: m.description,
  inLanguage: "en",
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  ...(m.image ? { primaryImageOfPage: { "@type": "ImageObject", url: abs(m.image) } } : {}),
  ...(m.published ? { datePublished: m.published } : {}),
  ...(m.modified ? { dateModified: m.modified } : {}),
});

const list = (items: { href: string; label: string }[]) =>
  `<ul>${items.map((i) => `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`).join("")}</ul>`;

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/studio", label: "Studio" },
  { href: "/blog", label: "Journal" },
  { href: "/architects-in-lahore", label: "Architects in Lahore" },
  { href: "/architects-in-gujrat", label: "Architects in Gujrat" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const contactBlock = () =>
  `<p>Contact HAMI ESTUDIO: <a href="tel:${SITE.phoneTel}">${esc(SITE.phoneDisplay)}</a> · <a href="mailto:${SITE.email}">${SITE.email}</a> · Serving ${cities().join(", ")}, Pakistan.</p>`;

/** Wraps page content in the shared static shell. */
const shell = (inner: string) => `<div class="seo-static"><header><a href="/">HAMI ESTUDIO</a><nav aria-label="Primary">${list(NAV_LINKS)}</nav></header><main>${inner}</main><footer>${contactBlock()}</footer></div>`;

// ---------------------------------------------------------------------------------------------
// Static pages
// ---------------------------------------------------------------------------------------------

function staticPages(): PageMeta[] {
  const crumbHome = { name: "Home", path: "/" };
  const home: PageMeta = (() => {
    const title = "Architecture & Interior Design in Lahore & Gujrat | HAMI ESTUDIO";
    const description = "Architects and interior designers in Lahore and Gujrat: house design, villas and commercial architecture across Pakistan. Timeless by design.";
    return {
      path: "/",
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: [crumbHome],
      jsonLd: [
        {
          "@type": "WebSite",
          "@id": WEBSITE_ID,
          url: abs("/"),
          name: SITE.name,
          description,
          inLanguage: "en",
          publisher: { "@id": ORG_ID },
        },
        webPage("WebPage", { path: "/", title, description, image: DEFAULT_OG.src }),
      ],
      sitemapImages: [],
      body: shell(
        `<h1>HAMI ESTUDIO — architecture and interior design in Pakistan</h1>
<p>${esc(SITE.tagline)}. HAMI ESTUDIO is an architecture and interior design studio working across Pakistan. We design calm, resolved spaces shaped by site, climate and the way people actually live: homes, villas, workplaces and public spaces in ${cities().join(", ")}.</p>
<h2>Services</h2>${list(services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })))}
<h2>Projects</h2>${list(projects.map((p) => ({ href: `/projects/${p.slug}`, label: `${p.name} — ${p.location}` })))}
<h2>Our process</h2><ol>${PROCESS.map((p) => `<li><strong>${esc(p.title)}</strong>: ${esc(p.text)}</li>`).join("")}</ol>
<h2>Architects in Lahore and Gujrat</h2>${list(areas.map((a) => ({ href: `/${a.slug}`, label: a.h1 })))}
<h2>From the journal</h2>${list(articles.slice(0, 4).map((a) => ({ href: `/blog/${a.slug}`, label: a.title })))}
<p><a href="/contact">Start your project</a></p>`
      ),
    };
  })();

  const projectsPage: PageMeta = (() => {
    const title = "Architecture & Interior Design Projects | HAMI ESTUDIO";
    const description = "Explore residential, commercial, interior and landscape design projects by HAMI ESTUDIO across Lahore, Islamabad, Gujrat, Murree and Karachi.";
    const bc = [crumbHome, { name: "Projects", path: "/projects" }];
    return {
      path: "/projects",
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [
        webPage("CollectionPage", { path: "/projects", title, description }),
        {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/projects/${p.slug}`), name: p.name })),
        },
        crumbsLd(bc),
      ],
      sitemapImages: [],
      body: shell(
        `<h1>Projects</h1><p>Homes, workplaces and public spaces, designed across Pakistan. Projects marked as illustrative are concept work, not completed client buildings.</p>
${list(projects.map((p) => ({ href: `/projects/${p.slug}`, label: `${p.name} — ${p.category}, ${p.location}` })))}`
      ),
    };
  })();

  const servicesPage: PageMeta = (() => {
    const title = "Architecture & Interior Design Services | HAMI ESTUDIO";
    const description = "Architectural design, master planning, interior design, landscape, 3D visualization, MEP, BIM, documentation and project management in Pakistan.";
    const bc = [crumbHome, { name: "Services", path: "/services" }];
    return {
      path: "/services",
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [
        webPage("CollectionPage", { path: "/services", title, description }),
        {
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/services/${s.slug}`), name: s.title })),
        },
        crumbsLd(bc),
      ],
      sitemapImages: [],
      body: shell(
        `<h1>What we design</h1><p>HAMI ESTUDIO offers architecture, interior design and related design services for clients in ${cities().join(", ")}.</p>
${list(services.map((s) => ({ href: `/services/${s.slug}`, label: `${s.title} — ${s.short}` })))}`
      ),
    };
  })();

  const studio: PageMeta = (() => {
    const title = "About HAMI ESTUDIO | Architecture Studio, Timeless by Design";
    const description = "Meet HAMI ESTUDIO, an architecture and interior design studio founded by Hammad Mir with co-founder Mahin Ali Mir. Our approach: Timeless by Design.";
    const bc = [crumbHome, { name: "Studio", path: "/studio" }];
    return {
      path: "/studio",
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [{ ...webPage("AboutPage", { path: "/studio", title, description }), about: { "@id": ORG_ID } }, crumbsLd(bc)],
      sitemapImages: [],
      body: shell(
        `<h1>TIMELESS BY DESIGN.</h1>
<p>HAMI ESTUDIO is an architecture and interior design studio working across Pakistan. We design calm, resolved spaces that feel as relevant in decades as they do today.</p>
<h2>Design philosophy</h2><p>Architecture should outlast fashion. We favour proportion, light and honest materials over ornament. Every project begins with listening: to the client, the site and the climate.</p>
<h2>Founder</h2><p>Hammad Mir founded HAMI ESTUDIO and leads the studio as CEO &amp; Founder.</p>
<h2>Team</h2><ul><li>Hammad Mir — CEO &amp; Founder</li><li>Mahin Ali Mir — Co-Founder</li><li>Aneeza Mir — Business Development Executive</li></ul>
<h2>Where we work</h2><p>${cities().join(", ")}.</p>`
      ),
    };
  })();

  const faq: PageMeta = (() => {
    const title = "Architecture & Design FAQ | HAMI ESTUDIO";
    const description = "Answers to common questions about architecture, interior design, costs, timelines, revisions, approvals and working with HAMI ESTUDIO.";
    const bc = [crumbHome, { name: "FAQ", path: "/faq" }];
    return {
      path: "/faq",
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [
        webPage("FAQPage", { path: "/faq", title, description }),
        {
          "@type": "FAQPage",
          "@id": `${abs("/faq")}#faq`,
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
        crumbsLd(bc),
      ],
      sitemapImages: [],
      body: shell(`<h1>Questions, answered.</h1>${FAQS.map((f) => `<h2>${esc(f.q)}</h2><p>${esc(f.a)}</p>`).join("")}`),
    };
  })();

  const contact: PageMeta = (() => {
    const title = "Contact HAMI ESTUDIO | Start Your Architecture Project";
    const description = "Start your architecture or interior design project. Call, WhatsApp or email HAMI ESTUDIO. We usually reply within one working day.";
    const bc = [crumbHome, { name: "Contact", path: "/contact" }];
    return {
      path: "/contact",
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [{ ...webPage("ContactPage", { path: "/contact", title, description }), mainEntity: { "@id": ORG_ID } }, crumbsLd(bc)],
      sitemapImages: [],
      body: shell(`<h1>Start a project.</h1><p>Tell us about your space. We usually reply within one working day.</p>${contactBlock()}<p><a href="https://wa.me/${SITE.whatsappNumber}">Chat on WhatsApp</a></p>`),
    };
  })();

  const blog: PageMeta = (() => {
    const title = "Architecture & Interior Design Blog | HAMI ESTUDIO";
    const description = "Spaces shaped with purpose: practical guides on architecture, interior design, costs, process and climate-responsive homes in Pakistan.";
    const bc = [crumbHome, { name: "Blog", path: "/blog" }];
    return {
      path: "/blog",
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [
        {
          "@type": "Blog",
          "@id": `${abs("/blog")}#blog`,
          url: abs("/blog"),
          name: `${SITE.name} Blog`,
          description,
          publisher: { "@id": ORG_ID },
          blogPost: articles.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: abs(`/blog/${a.slug}`), datePublished: a.published })),
        },
        crumbsLd(bc),
      ],
      sitemapImages: [],
      body: shell(`<h1>Blog</h1><p>Practical architecture and interior design guidance for clients in Pakistan.</p>${list(articles.map((a) => ({ href: `/blog/${a.slug}`, label: `${a.title} — ${a.description}` })))}`),
    };
  })();

  const legal = (path: string, name: string, title: string, description: string): PageMeta => {
    const bc = [crumbHome, { name, path }];
    return {
      path,
      title,
      description,
      ogImage: DEFAULT_OG,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [webPage("WebPage", { path, title, description }), crumbsLd(bc)],
      sitemapImages: [],
      body: shell(`<h1>${esc(name)}</h1><p>${esc(description)}</p>`),
    };
  };

  return [
    home,
    projectsPage,
    servicesPage,
    studio,
    blog,
    faq,
    contact,
    legal("/terms", "Terms and Conditions", "Terms and Conditions | HAMI ESTUDIO", "The terms that apply when you work with HAMI ESTUDIO: scope, payments, revisions, copyright and responsibilities."),
    legal("/privacy", "Privacy Policy", "Privacy Policy | HAMI ESTUDIO", "How HAMI ESTUDIO collects, uses and protects your information when you contact us or use this website."),
  ];
}

// ---------------------------------------------------------------------------------------------
// Dynamic pages
// ---------------------------------------------------------------------------------------------

function servicePages(): PageMeta[] {
  return services.map((s) => {
    const path = `/services/${s.slug}`;
    const title = `${s.title} Services in Pakistan | HAMI ESTUDIO`;
    const description = trim(`${s.short} Serving Lahore, Gujrat and clients across Pakistan.`);
    const bc = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.title, path }];
    const og = ogFor("service", s.slug, s.image?.alt ?? s.title);
    const related = projects.filter((p) => p.services?.includes(s.slug));
    return {
      path,
      title,
      description,
      ogImage: og,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [
        webPage("WebPage", { path, title, description, image: og.src }),
        {
          "@type": "Service",
          "@id": `${abs(path)}#service`,
          name: s.title,
          serviceType: s.title,
          description: `${s.short} ${s.intro}`,
          url: abs(path),
          provider: { "@id": ORG_ID },
          areaServed: cityNodes(),
          ...(s.image ? { image: imageObject(s.image) } : {}),
        },
        crumbsLd(bc),
      ],
      sitemapImages: s.image ? [{ loc: abs(s.image.src), caption: s.image.alt, title: s.title }] : [],
      body: shell(
        `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/services">Services</a> / ${esc(s.title)}</nav>
<h1>${esc(s.title)}</h1><p>${esc(s.intro)}</p>
<h2>Design approach</h2><ol>${s.approach.map((a) => `<li><strong>${esc(a.title)}</strong>: ${esc(a.text)}</li>`).join("")}</ol>
${related.length ? `<h2>Relevant projects</h2>${list(related.map((p) => ({ href: `/projects/${p.slug}`, label: p.name })))}` : ""}
<p><a href="/contact">Discuss your ${esc(s.title.toLowerCase())} project</a></p>`
      ),
    };
  });
}

function projectPages(): PageMeta[] {
  return projects.map((p) => {
    const path = `/projects/${p.slug}`;
    const city = p.location.split(",")[0];
    const title = `${p.name}, ${city} | HAMI ESTUDIO`;
    const description = trim(p.description + (p.demo ? " Illustrative concept project." : ""));
    const bc = [{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }, { name: p.name, path }];
    const og = ogFor("project", p.slug, p.cover?.alt ?? p.name);
    const imgs = [p.cover, ...(p.before ?? []), ...(p.renders ?? []), ...(p.final ?? [])].filter(Boolean) as ImageAsset[];
    return {
      path,
      title,
      description,
      ogImage: og,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [
        webPage("WebPage", { path, title, description, image: og.src }),
        {
          "@type": "CreativeWork",
          "@id": `${abs(path)}#project`,
          name: p.name,
          description: p.description + (p.demo ? " (Illustrative concept project, not a completed client building.)" : ""),
          genre: p.category,
          creator: { "@id": ORG_ID },
          image: imgs.map(imageObject),
          url: abs(path),
        },
        crumbsLd(bc),
      ],
      sitemapImages: imgs.map((im) => ({ loc: abs(im.src), caption: im.alt, title: p.name })),
      body: shell(
        `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/projects">Projects</a> / ${esc(p.name)}</nav>
<h1>${esc(p.name)}</h1>
<p>${esc(p.category)} · ${esc(p.location)}${p.area ? ` · ${esc(p.area)}` : ""}${p.demo ? " · Illustrative concept project" : ""}</p>
<p>${esc(p.description)}</p>${p.concept ? `<h2>Design concept</h2><p>${esc(p.concept)}</p>` : ""}
${p.cover ? `<img src="${esc(p.cover.src)}" alt="${esc(p.cover.alt)}" width="${p.cover.width}" height="${p.cover.height}" style="max-width:100%;height:auto">` : ""}
<p><a href="/contact">Start a project</a></p>`
      ),
    };
  });
}

function areaPages(): PageMeta[] {
  return areas.map((a) => {
    const path = `/${a.slug}`;
    const bc = [{ name: "Home", path: "/" }, { name: a.h1, path }];
    const og = ogFor("area", a.slug, a.image.alt);
    return {
      path,
      title: a.title,
      description: a.description,
      ogImage: og,
      ogType: "website",
      breadcrumbs: bc,
      jsonLd: [
        webPage("WebPage", { path, title: a.title, description: a.description, image: og.src }),
        {
          "@type": "Service",
          "@id": `${abs(path)}#service`,
          name: `Architecture and interior design in ${a.city}`,
          serviceType: "Architecture and interior design",
          description: a.description,
          url: abs(path),
          provider: { "@id": ORG_ID },
          areaServed: { "@type": "City", name: a.city, containedInPlace: { "@type": "Country", name: "Pakistan" } },
        },
        {
          "@type": "FAQPage",
          "@id": `${abs(path)}#faq`,
          mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
        crumbsLd(bc),
      ],
      sitemapImages: [{ loc: abs(a.image.src), caption: a.image.alt, title: a.h1 }],
      body: shell(
        `<nav aria-label="Breadcrumb"><a href="/">Home</a> / ${esc(a.h1)}</nav>
<h1>${esc(a.h1)}</h1><p><strong>${esc(a.lead)}</strong></p>
${a.sections.map((s) => `<h2>${esc(s.h)}</h2>${s.p.map((x) => `<p>${esc(x)}</p>`).join("")}`).join("")}
<h2>Areas we design in</h2><ul>${a.areas.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<h2>Frequently asked questions</h2>${a.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
<p lang="ur" dir="rtl">${esc(a.urdu)}</p>
<h2>Keep reading</h2>${list(a.related)}`
      ),
    };
  });
}

function articlePages(): PageMeta[] {
  return articles.map((a) => {
    const path = `/blog/${a.slug}`;
    const title = a.title.length + 15 > 65 ? `${a.title}` : `${a.title} | HAMI ESTUDIO`;
    const bc = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: a.title, path }];
    const og = ogFor("article", a.slug, a.image.alt);
    const text = a.sections.map((s) => [...s.p, ...(s.list ?? [])].join(" ")).join(" ");
    const jsonLd: Record<string, unknown>[] = [
      webPage("WebPage", { path, title, description: a.description, image: og.src, published: a.published, modified: a.updated }),
      {
        "@type": "BlogPosting",
        "@id": `${abs(path)}#article`,
        mainEntityOfPage: { "@id": `${abs(path)}#webpage` },
        headline: a.title,
        description: a.description,
        articleSection: a.category,
        image: [abs(og.src)],
        datePublished: a.published,
        dateModified: a.updated,
        inLanguage: "en",
        wordCount: text.split(/\s+/).length,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      crumbsLd(bc),
    ];
    if (a.faqs?.length)
      jsonLd.push({
        "@type": "FAQPage",
        "@id": `${abs(path)}#faq`,
        mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      });
    return {
      path,
      title,
      description: a.description,
      ogImage: og,
      ogType: "article",
      published: a.published,
      modified: a.updated,
      breadcrumbs: bc,
      jsonLd,
      sitemapImages: [{ loc: abs(a.image.src), caption: a.image.alt, title: a.title }],
      body: shell(
        `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / ${esc(a.title)}</nav>
<article><h1>${esc(a.title)}</h1><p><strong>${esc(a.answer)}</strong></p>
${a.sections.map((s) => `<h2>${esc(s.h)}</h2>${s.p.map((x) => `<p>${esc(x)}</p>`).join("")}${s.list ? `<ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`).join("")}
${a.faqs?.length ? `<h2>Common questions</h2>${a.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}` : ""}
<h2>Related</h2>${list(a.related)}</article>`
      ),
    };
  });
}

// ---------------------------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------------------------

let cache: PageMeta[] | null = null;

export function allPages(): PageMeta[] {
  if (!cache) cache = [...staticPages(), ...servicePages(), ...projectPages(), ...areaPages(), ...articlePages()];
  return cache;
}

export const normalizePath = (p: string) => {
  const clean = p.split("#")[0].split("?")[0].replace(/\/+$/, "");
  return clean || "/";
};

export function getPageMeta(path: string): PageMeta | undefined {
  const n = normalizePath(path);
  return allPages().find((p) => p.path === n);
}

export const NOT_FOUND_META: PageMeta = {
  path: "/404",
  title: "Page not found | HAMI ESTUDIO",
  description: "This page could not be found. Return to HAMI ESTUDIO to explore our architecture and interior design work.",
  ogImage: DEFAULT_OG,
  ogType: "website",
  noindex: true,
  breadcrumbs: [],
  jsonLd: [],
  sitemapImages: [],
  body: shell(`<h1>This page could not be found.</h1><p><a href="/">Back to home</a></p>`),
};

export const jsonLdScript = (nodes: Record<string, unknown>[]) =>
  nodes.length ? JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }) : "";

/** XML sitemap including image entries. */
export function buildSitemap(): string {
  const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const urls = allPages()
    .filter((p) => !p.noindex)
    .map((p) => {
      const imgs = p.sitemapImages.map((i) => `    <image:image><image:loc>${x(i.loc)}</image:loc><image:caption>${x(i.caption)}</image:caption><image:title>${x(i.title)}</image:title></image:image>`).join("\n");
      return `  <url>\n    <loc>${x(abs(p.path))}</loc>${p.modified ? `\n    <lastmod>${p.modified}</lastmod>` : ""}${imgs ? "\n" + imgs : ""}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
}
