// Post-build step: turns the single-page build into one real HTML file per URL.
// Each file gets its own <title>, description, canonical, Open Graph / Twitter tags, JSON-LD and a crawlable
// text snapshot inside #root (React replaces it on load). Also writes sitemap.xml and 404.html.
// Run automatically by `npm run build`. Fails the build loudly if anything is wrong.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadSeo } from "./lib/load-seo.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const fail = (msg) => { console.error(`\n[prerender] ERROR: ${msg}\n`); process.exit(1); };

if (!fs.existsSync(path.join(dist, "index.html"))) fail("dist/index.html not found. Run `vite build` first.");
const { allPages, NOT_FOUND_META, abs, jsonLdScript, buildSitemap } = await loadSeo(root);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const STATIC_CSS = `.seo-static{max-width:860px;margin:0 auto;padding:96px 24px 64px;color:#faf3e1;font:16px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif}.seo-static a{color:#faf3e1}.seo-static h1,.seo-static h2,.seo-static h3{font-weight:500;line-height:1.2}.seo-static ul,.seo-static ol{padding-left:1.2em}.seo-static header nav ul{display:flex;flex-wrap:wrap;gap:16px;list-style:none;padding:0}`;

function headBlock(m) {
  const url = m.path === "/404" ? null : abs(m.path);
  const robots = m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const t = [
    `<title>${attr(m.title)}</title>`,
    `<meta name="description" content="${attr(m.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    url ? `<link rel="canonical" href="${attr(url)}" />` : "",
    `<meta property="og:site_name" content="HAMI ESTUDIO" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta property="og:type" content="${m.ogType}" />`,
    `<meta property="og:title" content="${attr(m.title)}" />`,
    `<meta property="og:description" content="${attr(m.description)}" />`,
    url ? `<meta property="og:url" content="${attr(url)}" />` : "",
    `<meta property="og:image" content="${attr(abs(m.ogImage.src))}" />`,
    `<meta property="og:image:width" content="${m.ogImage.width}" />`,
    `<meta property="og:image:height" content="${m.ogImage.height}" />`,
    `<meta property="og:image:alt" content="${attr(m.ogImage.alt)}" />`,
    m.published ? `<meta property="article:published_time" content="${m.published}" />` : "",
    m.modified ? `<meta property="article:modified_time" content="${m.modified}" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${attr(m.title)}" />`,
    `<meta name="twitter:description" content="${attr(m.description)}" />`,
    `<meta name="twitter:image" content="${attr(abs(m.ogImage.src))}" />`,
    `<meta name="twitter:image:alt" content="${attr(m.ogImage.alt)}" />`,
  ].filter(Boolean);
  const ld = jsonLdScript(m.jsonLd);
  if (ld) t.push(`<script type="application/ld+json" id="page-ld">${ld.replace(/</g, "\\u003c")}</script>`);
  t.push(`<style>${STATIC_CSS}</style>`);
  return t.join("\n    ");
}

function render(m) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  html = html.replace(/<meta\s+(?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+|article:[^"]+)"[^>]*>\s*/gi, "");
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/i, "");
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>\s*/i, "");
  if (/property="og:title"|<title>|rel="canonical"/i.test(html)) fail(`could not strip default head tags for ${m.path}`);
  if (!html.includes("</head>")) fail("template has no </head>");
  html = html.replace("</head>", `    ${headBlock(m)}\n  </head>`);
  if (!html.includes('<div id="root"></div>')) fail('template has no empty <div id="root"></div>');
  html = html.replace('<div id="root"></div>', () => `<div id="root">${m.body}</div>`);
  return html;
}

const pages = allPages();
let written = 0;
for (const m of pages) {
  const file = m.path === "/" ? path.join(dist, "index.html") : path.join(dist, m.path, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(m));
  written++;
}
fs.writeFileSync(path.join(dist, "404.html"), render(NOT_FOUND_META));
fs.writeFileSync(path.join(dist, "sitemap.xml"), buildSitemap());

console.log(`[prerender] wrote ${written} pages + 404.html + sitemap.xml (${pages.filter((p) => !p.noindex).length} URLs)`);
