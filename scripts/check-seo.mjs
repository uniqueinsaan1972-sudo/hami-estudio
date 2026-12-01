// SEO sanity checks. Run: npm run check:seo   (add --dist to also verify the built HTML in dist/)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { loadSeo, loadModule } from "./lib/load-seo.mjs";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (p) => path.join(root, "public", p);
const checkDist = process.argv.includes("--dist");

const { allPages, getPageMeta, ogSources, buildSitemap, normalizePath } = await loadSeo(root);
const { projects } = await loadModule(root, "src/data/projects.ts");
const { services } = await loadModule(root, "src/data/services.ts");
const { articles } = await loadModule(root, "src/data/articles.ts");
const { FAQS } = await loadModule(root, "src/data/faq.ts");
const { areas } = await loadModule(root, "src/data/areas.ts");

const errors = [];
const warns = [];
const err = (m) => errors.push(m);

const pages = allPages();
const paths = new Set(pages.map((p) => p.path));

// 1. titles / descriptions
const titles = new Map(), descs = new Map();
for (const p of pages) {
  if (p.title.length > 65) err(`${p.path}: title ${p.title.length} chars (>65): ${p.title}`);
  if (p.description.length < 70 || p.description.length > 160) err(`${p.path}: description ${p.description.length} chars (70-160 wanted)`);
  if (titles.has(p.title)) err(`duplicate title: ${p.path} & ${titles.get(p.title)}`); else titles.set(p.title, p.path);
  if (descs.has(p.description)) err(`duplicate description: ${p.path} & ${descs.get(p.description)}`); else descs.set(p.description, p.path);
  const h1 = (p.body.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${p.path}: ${h1} <h1> in static body (want exactly 1)`);
  for (const n of p.jsonLd) if (!n["@type"]) err(`${p.path}: JSON-LD node without @type`);
  try { JSON.parse(JSON.stringify(p.jsonLd)); } catch { err(`${p.path}: JSON-LD not serialisable`); }
}

// 2. internal links
const hrefs = new Set();
for (const p of pages) for (const m of p.body.matchAll(/href="(\/[^"#?]*)"/g)) hrefs.add([m[1], p.path].join("|"));
for (const a of articles) for (const r of a.related) hrefs.add([r.href, `/blog/${a.slug}`].join("|"));
for (const f of FAQS) if (f.link) hrefs.add([f.link.href, "/faq"].join("|"));
for (const h of hrefs) {
  const [to, from] = h.split("|");
  if (!paths.has(normalizePath(to))) err(`broken internal link ${to} (from ${from})`);
}

// 3. images exist, dimensions match
const imgs = [];
for (const p of projects) imgs.push(p.cover, ...(p.before ?? []), ...(p.renders ?? []), ...(p.final ?? []));
for (const s of services) imgs.push(s.image);
for (const a of articles) imgs.push(a.image);
for (const a of areas) imgs.push(a.image);
for (const im of imgs.filter(Boolean)) {
  const f = pub(im.src);
  if (!fs.existsSync(f)) { err(`missing image ${im.src}`); continue; }
  if (!im.alt || im.alt.length < 8) err(`weak alt text on ${im.src}`);
  const meta = await sharp(f).metadata();
  if (meta.width !== im.width || meta.height !== im.height) err(`${im.src}: declared ${im.width}x${im.height}, file is ${meta.width}x${meta.height}`);
  const base = im.src.replace(/\.jpe?g$/i, "");
  for (const w of [480, 960, 1600]) for (const e of ["avif", "webp"]) if (!fs.existsSync(pub(`${base}-${w}.${e}`))) err(`missing ${base}-${w}.${e}`);
}
for (const { out } of ogSources()) if (!fs.existsSync(pub(`og/${out}.jpg`))) err(`missing social card public/og/${out}.jpg (run npm run og)`);

// 4. sitemap
const sm = buildSitemap();
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (new Set(locs).size !== locs.length) err("duplicate URLs in sitemap");
if (!getPageMeta("/")) err("no home meta");

// 5. built output
if (checkDist) {
  const dist = path.join(root, "dist");
  for (const p of pages) {
    const f = p.path === "/" ? path.join(dist, "index.html") : path.join(dist, p.path, "index.html");
    if (!fs.existsSync(f)) { err(`dist missing ${p.path}`); continue; }
    const html = fs.readFileSync(f, "utf8");
    if ((html.match(/<title>/g) || []).length !== 1) err(`${p.path}: expected one <title>`);
    if (!html.includes(`rel="canonical" href="${locs.find((l) => l.endsWith(p.path === "/" ? "/" : p.path)) ?? ""}"`)) err(`${p.path}: canonical missing/mismatched`);
    for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      try { JSON.parse(m[1]); } catch { err(`${p.path}: invalid JSON-LD in built HTML`); }
    }
  }
  for (const f of ["sitemap.xml", "404.html", "robots.txt"]) if (!fs.existsSync(path.join(dist, f))) err(`dist missing ${f}`);
}

console.log(`pages: ${pages.length}, internal links checked: ${hrefs.size}, images checked: ${imgs.filter(Boolean).length}`);
warns.forEach((w) => console.warn("warn:", w));
if (errors.length) { console.error(`\n${errors.length} problem(s):\n- ` + errors.join("\n- ")); process.exit(1); }
console.log("SEO checks passed.");
