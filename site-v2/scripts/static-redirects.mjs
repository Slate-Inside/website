// After `next build` (output: "export"): GitHub Pages cannot send redirects,
// so each old address gets a small page that moves the visitor on, keeping
// the #part and ?query. Search engines follow the canonical link and the
// meta refresh. Also keeps /legacy/ (the raw copies the pages are built
// from) out of search results.
import { cp, mkdir, readFile, writeFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = path.join(root, "out");
const SITE = "https://www.slateinside.com";
const routes = JSON.parse(await readFile(path.join(root, "src/content/legacy-routes.json"), "utf8"));

// French was replaced by Ukrainian on December 24, 2026: its old addresses go to
// the English page. The legal documents are still there in French.
const oldFrench = JSON.parse(await readFile(path.join(root, "src/content/old-french-routes.json"), "utf8"));

const moves = [
  ["/fr/", "/en/"],
  ["/download/", "/en/download/"],
  ["/roadmap/", "/en/whats-new/"],
  ["/uk/reviews/", "/uk/#reviews"],
  ["/en/reviews/", "/en/#reviews"],
  // slateinside.com/discord: the one Discord address the site and the system use
  ["/discord/", "https://discord.gg/adxWFNK3PQ"],
];
for (const [from, to] of Object.entries(oldFrench)) moves.push([from, to], [`/fr${from}`, to]);
// the coming-soon site had French under /fr/
for (const { source } of routes) {
  if (!/^\/(en|uk)\//.test(source)) moves.push([`/fr${source}`, source]);
}

function page(target) {
  const href = target.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return `<!doctype html>
<html><head><meta charset="utf-8">
<title>SlateOS</title>
<link rel="canonical" href="${/^https?:/.test(target) ? href : SITE + href}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${href}">
<script>location.replace(${JSON.stringify(target)}.split("#")[0] + location.search + (location.hash || (${JSON.stringify(target)}.includes("#") ? "#" + ${JSON.stringify(target)}.split("#")[1] : "")))</script>
</head><body><a href="${href}">${/^https?:/.test(target) ? href : SITE + href}</a></body></html>
`;
}

// slateinside.com/ itself picks Ukrainian or English (tools/site_uk.py, chooser())
await cp(path.join(root, "public/legacy/index.html"), path.join(out, "index.html"));

let written = 0;
for (const [from, to] of moves) {
  const file = path.join(out, from, "index.html");
  // never replace a real page
  try { await access(file); continue; } catch {}
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page(to));
  written++;
}
const robots = path.join(out, "robots.txt");
const text = await readFile(robots, "utf8");
if (!text.includes("Disallow: /legacy/")) await writeFile(robots, text.replace("Disallow: /api/\n", "Disallow: /api/\nDisallow: /legacy/\n"));
console.log(`static-redirects: ${written} redirect pages`);
