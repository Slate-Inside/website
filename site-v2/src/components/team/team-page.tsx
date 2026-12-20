import type { Metadata } from "next";
import { teamMessages } from "@/content/team";
import { locales, pageHref, type Locale } from "@/lib/locales";
import { siteOrigin } from "@/lib/metadata";
import { TeamLive } from "./team-live";

export function TeamPage({ locale }: { locale: Locale }) {
  const text = teamMessages[locale];
  return (
    <main id="main" className="team-page container" tabIndex={-1}>
      <header className="team-page-heading">
        <h1>{text.heading}</h1>
        <p>{text.intro}</p>
      </header>
      <TeamLive locale={locale} />
    </main>
  );
}

export function teamMetadata(locale: Locale): Metadata {
  const text = teamMessages[locale];
  return {
    metadataBase: new URL(siteOrigin),
    title: text.title,
    description: text.description,
    icons: { icon: "/assets/favicon.svg" },
    alternates: {
      canonical: pageHref("team", locale),
      languages: { fr: pageHref("team", "fr"), en: pageHref("team", "en"), "x-default": pageHref("team", "en") },
    },
    openGraph: {
      type: "website", siteName: "SlateOS", title: text.title,
      description: text.description, url: pageHref("team", locale), locale: locales[locale].og,
    },
  };
}
