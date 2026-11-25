// Usage: put photos in public/images/originals, then `npm run images`.
// For each photo it writes  public/images/<name>.jpg  (1600px fallback) and
// <name>-480|960|1600 in AVIF + WebP, which <Picture> picks up automatically.
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const src = "public/images/originals";
const out = "public/images";
const widths = [480, 960, 1600];
await mkdir(src, { recursive: true });
const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));
if (!files.length) console.log(`No images found in ${src}`);
for (const f of files) {
  const name = path.parse(f).name;
  const img = sharp(path.join(src, f)).rotate();
  const meta = await img.metadata();
  await img.clone().resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${out}/${name}.jpg`);
  for (const w of widths) {
    const r = img.clone().resize({ width: w, withoutEnlargement: true });
    await r.clone().avif({ quality: 55 }).toFile(`${out}/${name}-${w}.avif`);
    await r.clone().webp({ quality: 76 }).toFile(`${out}/${name}-${w}.webp`);
  }
  const w = Math.min(1600, meta.width ?? 1600);
  console.log(`${name}: ${w}x${Math.round(w * ((meta.height ?? 1) / (meta.width ?? 1)))}  → use { src: "/images/${name}.jpg", width: ${w}, height: ... }`);
}
