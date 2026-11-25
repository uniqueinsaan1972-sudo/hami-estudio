// Generates unique, original illustrative architectural renders (seeded). Not photographs.
import sharp from "sharp";
const rng = (s) => () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
const PAL = [
  ["#3b312b","#b8845a","#f0c58c","#d9d0c2"],["#2c3236","#8d8a7d","#d8c8a6","#e4dccf"],
  ["#4a3a33","#c08f62","#f3c98f","#e6ddcc"],["#25303a","#6f7f86","#cfc3a8","#dcd6c8"],
  ["#3d3329","#a98560","#e9c694","#e0d6c4"],["#32302c","#9a7b5e","#ecd0a3","#e8e0d2"],
];
function scene(seed, kind) {
  const r = rng(seed * 7919 + 13), p = PAL[seed % PAL.length];
  const W = 1600, H = 1000, gy = 700;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><defs>
  <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset=".6" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient>
  <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7cf92"/><stop offset="1" stop-color="#b97a3f"/></linearGradient>
  <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[2]}" stop-opacity=".5"/><stop offset="1" stop-color="#15110e"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sk)"/><circle cx="${300 + r() * 1000}" cy="${380 + r() * 80}" r="${90 + r() * 60}" fill="#fff3d6" opacity=".18"/>
  <path d="M0 ${gy - 60} Q400 ${gy - 120 - r() * 50} 800 ${gy - 70} T1600 ${gy - 80} V${gy}H0Z" fill="${p[0]}" opacity=".5"/>
  <rect y="${gy}" width="${W}" height="${H - gy}" fill="url(#gr)"/>`;
  const vols = kind === "tower" ? 1 : kind === "wide" ? 3 : 2 + Math.floor(r() * 2);
  let x = kind === "tower" ? 560 : 150 + r() * 120;
  for (let v = 0; v < vols; v++) {
    const w = kind === "tower" ? 480 : 380 + r() * 360, fl = kind === "tower" ? 7 : kind === "wide" ? 2 : 1 + Math.floor(r() * 3), fh = kind === "tower" ? 62 : 96 + r() * 20;
    const top = gy - fl * fh;
    s += `<rect x="${x}" y="${top - 18}" width="${w + 36}" height="18" fill="${p[3]}"/>`;
    for (let f = 0; f < fl; f++) {
      const y = top + f * fh, inset = (f % 2) * (20 + r() * 40);
      s += `<rect x="${x + inset}" y="${y}" width="${w - inset * 2}" height="${fh - 8}" fill="url(#gl)" opacity=".93"/>`;
      const n = Math.floor(w / 90);
      for (let k = 1; k < n; k++) s += `<rect x="${x + inset + (k * (w - inset * 2)) / n}" y="${y}" width="4" height="${fh - 8}" fill="${p[3]}" opacity=".85"/>`;
      s += `<rect x="${x - 8 + inset}" y="${y + fh - 10}" width="${w - inset * 2 + 16}" height="9" fill="${p[3]}"/>`;
    }
    s += `<rect x="${x}" y="${top}" width="${40 + r() * 40}" height="${fl * fh}" fill="#6b5846"/>`;
    s += `<rect x="${x}" y="${gy}" width="${w}" height="${60}" fill="${p[0]}" opacity=".35" transform="translate(0 ${gy * 0}) scale(1 -1) translate(0 ${-gy * 2 - 60})" />`;
    x += w + 30 + r() * 80;
  }
  for (let t = 0; t < 7; t++) { const tx = r() * W, th = 50 + r() * 70; s += `<rect x="${tx}" y="${gy - th * 0.4}" width="6" height="${th * 0.5}" fill="#2a211a"/><ellipse cx="${tx + 3}" cy="${gy - th * 0.55}" rx="${th * 0.35}" ry="${th * 0.5}" fill="#2f3a28" opacity=".85"/>`; }
  if (kind === "pool") s += `<rect x="260" y="${gy + 80}" width="1000" height="90" fill="#7fb0b5" opacity=".55"/>`;
  return s + `</svg>`;
}
const kinds = ["house", "wide", "tower", "pool", "house", "wide"];
const names = process.argv.slice(2);
for (const [i, n] of names.entries()) {
  const svg = scene(i + 3, kinds[i % kinds.length]);
  await sharp(Buffer.from(svg)).resize(1600, 1000).jpeg({ quality: 82 }).toFile(`public/images/originals/${n}.jpg`);
}
console.log("generated", names.length);
