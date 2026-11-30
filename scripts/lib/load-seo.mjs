// Loads src/data/seo.ts (TypeScript, no DOM/React imports) in plain Node by bundling it with esbuild.
// esbuild ships with Vite, so no extra dependency is needed.
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);

export async function loadSeo(root) {
  const esbuild = require("esbuild");
  const out = path.join(os.tmpdir(), `hami-seo-${process.pid}-${Date.now()}.mjs`);
  await esbuild.build({
    entryPoints: [path.join(root, "src/data/seo.ts")],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: out,
    logLevel: "silent",
  });
  try {
    return await import(pathToFileURL(out).href);
  } finally {
    fs.rmSync(out, { force: true });
  }
}

export async function loadModule(root, rel) {
  const esbuild = require("esbuild");
  const out = path.join(os.tmpdir(), `hami-mod-${process.pid}-${Date.now()}.mjs`);
  await esbuild.build({ entryPoints: [path.join(root, rel)], bundle: true, format: "esm", platform: "node", outfile: out, logLevel: "silent" });
  try {
    return await import(pathToFileURL(out).href);
  } finally {
    fs.rmSync(out, { force: true });
  }
}
