// Switch the canonical host everywhere in one go.
//   npm run set-host -- www      -> https://www.hamiestudio.site
//   npm run set-host -- apex     -> https://hamiestudio.site
// Use the version that matches the PRIMARY domain in Vercel (Project > Settings > Domains).
// The other one should redirect to it. Then rebuild and redeploy.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mode = process.argv[2];
if (!["www", "apex"].includes(mode)) { console.error("usage: npm run set-host -- www|apex"); process.exit(1); }
const from = mode === "www" ? /https:\/\/hamiestudio\.site/g : /https:\/\/www\.hamiestudio\.site/g;
const to = mode === "www" ? "https://www.hamiestudio.site" : "https://hamiestudio.site";
for (const f of ["index.html", "src/data/site.ts", "public/robots.txt", "public/llms.txt", "public/manifest.webmanifest"]) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, "utf8");
  fs.writeFileSync(p, s.replace(from, to));
}
console.log(`Canonical host set to ${to}. Now run: npm run build`);
