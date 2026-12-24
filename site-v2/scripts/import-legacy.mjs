import { cp, mkdir, rm, readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = path.resolve(root, "../site");
const destination = path.join(root, "public");
const pages = [];
const NATIVE = new Set(["/en/team/", "/uk/team/", "/en/partners/", "/uk/partners/"]);
const languages = {};
async function visit(relative = "") {
  for (const entry of await readdir(path.join(source, relative), { withFileTypes: true })) {
    const name = path.posix.join(relative, entry.name);
    if (entry.isDirectory()) {
      if (name !== "assets") await visit(name);
    } else if (entry.name === "index.html" && !["index.html", "en/index.html", "uk/index.html"].includes(name)) {
      const route = `/${name.slice(0, -"index.html".length)}`;
      // pages site-v2 renders itself (src/app): their old copy would shadow nothing and fail check:site
      if (NATIVE.has(route)) continue;
      const target = path.join(destination, "legacy", name);
      await mkdir(path.dirname(target), { recursive: true });
      await cp(path.join(source, name), target);
      const html = await readFile(target, "utf8");
      // English <-> Ukrainian, or English <-> French for the legal documents
      const other = route.startsWith("/en/") ? "(?:uk|fr)" : "en";
      const alternate = html.match(new RegExp(`<link rel="alternate" hreflang="${other}" href="https://www\\.slateinside\\.com([^\"]+)"`));
      if (alternate) languages[route] = alternate[1];
      pages.push({ source: route, destination: `/legacy/${name}` });
    }
  }
}
await mkdir(destination, { recursive: true });
// a page removed from site/ must not stay in the snapshot
await rm(path.join(destination, "legacy"), { recursive: true, force: true });
await cp(path.join(source, "assets"), path.join(destination, "assets"), { recursive: true });
await visit();
// the language chooser at / : static-redirects.mjs puts it in place after the build
await mkdir(path.join(destination, "legacy"), { recursive: true });
await cp(path.join(source, "index.html"), path.join(destination, "legacy/index.html"));
for (const name of ["sitemap.xml", "robots.txt", "stats.json", "761e54fd28c384f5fe38aec2ab1de2b7.txt"]) {
  await cp(path.join(source, name), path.join(destination, name));
}
await mkdir(path.join(root, "src/content"), { recursive: true });
await writeFile(path.join(root, "src/content/legacy-routes.json"), JSON.stringify(pages.sort((a, b) => a.source.localeCompare(b.source)), null, 2) + "\n");
await writeFile(path.join(root, "src/content/legacy-languages.json"), JSON.stringify(languages, null, 2) + "\n");
console.log(`Preserved ${pages.length} secondary pages and their original assets.`);
