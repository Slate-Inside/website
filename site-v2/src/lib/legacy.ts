import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import legacyRoutes from "@/content/legacy-routes.json";
import type { Locale } from "./locales";
import { siteOrigin } from "./metadata";

export const getLegacyPage = cache((pathname: string) => {
  const route = legacyRoutes.find((entry) => entry.source === pathname);
  if (!route) notFound();
  const html = readFileSync(path.join(process.cwd(), "public", route.destination), "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  if (!main) throw new Error(`Missing content in ${pathname}`);
  return {
    content: main[1],
    classes: html.match(/<body class="([^"]*)"/)?.[1] ?? "v1",
    mainClass: html.match(/<main\b[^>]*class="([^"]*)"/)?.[1],
    title: decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "SlateOS"),
    description: decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ""),
    alternates: Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((match) => [match[1], match[2]])),
    scripts: [...html.matchAll(/<script src="([^"]*)"/g)]
      .map((match) => match[1])
      .filter((src) => !src.startsWith("/assets/support.js") && !src.startsWith("/assets/lang.js")),
    structuredData: html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1],
  };
});

function decode(value: string) {
  return value.replace(/&#(x[\da-f]+|\d+);|&(amp|quot|apos|lt|gt);/gi, (_, code: string, entity: string) =>
    code ? String.fromCodePoint(code[0].toLowerCase() === "x" ? parseInt(code.slice(1), 16) : Number(code))
      : ({ amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" }[entity.toLowerCase()] ?? ""));
}

/** "fr": the legal documents, the only pages still in French, at the root. */
type LegacyLocale = Locale | "fr";
const localeOf = (source: string): LegacyLocale =>
  source.startsWith("/en/") ? "en" : source.startsWith("/uk/") ? "uk" : "fr";

export function legacyParams(locale: LegacyLocale) {
  return legacyRoutes.filter((entry) => localeOf(entry.source) === locale)
    .map((entry) => ({ slug: entry.source.slice(locale === "fr" ? 1 : 4, -1).split("/") }));
}

export function legacyMetadata(pathname: string, locale: LegacyLocale): Metadata {
  const page = getLegacyPage(pathname);
  return {
    metadataBase: new URL(siteOrigin),
    title: page.title,
    description: page.description,
    icons: { icon: "/assets/favicon.svg" },
    alternates: { canonical: pathname, languages: page.alternates },
    openGraph: {
      type: "website", siteName: "SlateOS", title: page.title,
      description: page.description, url: pathname,
      locale: { en: "en_GB", uk: "uk_UA", fr: "fr_FR" }[locale],
      images: [`/assets/shots/desktop-${locale === "fr" ? "fr" : "en"}-1600.jpg`],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const legacyStyles = cache(() => {
  const css = ["site.css", "v1.css"].map((name) =>
    readFileSync(path.join(process.cwd(), "public/assets", name), "utf8")
      .replace(/(^|\n)\s*(?:html|body)\s*\{[^}]*\}/g, "")
      .replace(/:root/g, ":scope")
  ).join("\n");
  return `@scope (body) to (.site-header, .site-footer, .skip-link) {\n${css}
.legacy-content { background: none; }
}
html:not([data-theme="light"]) .legacy-content {
  --bg-base: var(--background);
  --bg-secondary: var(--surface);
  --bg-card: var(--card);
  --bg-card-hover: var(--surface-elevated);
  --fill-input-active: var(--surface);
}
html[data-theme="light"] .legacy-content {
  --bg-base: var(--background);
  --bg-secondary: var(--surface);
  --bg-card: var(--card);
  --bg-card-hover: var(--surface-elevated);
  --fill-control: var(--surface-elevated);
  --fill-control-hover: var(--line);
  --fill-input-active: var(--surface);
  --stroke-control: var(--line);
  --stroke-surface: var(--line);
  --stroke-strong: var(--subtle);
  --stroke-divider: var(--line);
  --text-primary: var(--foreground);
  --text-body: var(--foreground);
  --text-secondary: var(--muted);
  --text-tertiary: var(--subtle);
  --critical: #b91c1c;
  --success: #15803d;
  --amber: #8a5a00;
  --sec-accent: #4c5059;
}`;
});
