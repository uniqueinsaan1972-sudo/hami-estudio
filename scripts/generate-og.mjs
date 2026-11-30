// Creates 1200x630 social-share cards (Open Graph / X / WhatsApp / Pinterest previews) in public/og/
// from each project cover, service image and article image. Run: npm run og
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { loadSeo } from "./lib/load-seo.mjs";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { ogSources } = await loadSeo(root);
const outDir = path.join(root, "public", "og");
fs.mkdirSync(outDir, { recursive: true });

for (const { out, src } of ogSources()) {
  const input = path.join(root, "public", src);
  if (!fs.existsSync(input)) { console.error(`missing source image ${src}`); process.exitCode = 1; continue; }
  await sharp(input).resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(outDir, `${out}.jpg`));
  console.log("og", out);
}
