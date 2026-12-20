import type { Metadata } from "next";
import { messages } from "@/content/messages";
import { locales, type Locale } from "./locales";

export const siteOrigin = "https://www.slateinside.com";
export function homeMetadata(locale: Locale): Metadata {
  const t = messages[locale];
  const image = { url: `/assets/shots/desktop-${locale}-1600.jpg`, width: 1600, height: 1000, alt: t.hero.shotAlt };
  return {
    metadataBase: new URL(siteOrigin), title: t.title, description: t.description,
    applicationName: "SlateOS", icons: { icon: "/assets/favicon.svg" },
    alternates: { canonical: locales[locale].home, languages: { fr: "/", en: "/en/", "x-default": "/en/" } },
    openGraph: { type: "website", siteName: "SlateOS", title: t.title, description: t.description, url: locales[locale].home, locale: locales[locale].og, alternateLocale: Object.entries(locales).filter(([key]) => key !== locale).map(([, value]) => value.og), images: [image] },
    twitter: { card: "summary_large_image", title: t.title, description: t.description, images: [image] },
  };
}
