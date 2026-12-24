"use client";

import { Globe2 } from "lucide-react";
import { usePathname } from "next/navigation";
import legacyLanguages from "@/content/legacy-languages.json";
import { getDocTwinHref } from "@/lib/docs";
import { locales, routes, type Locale } from "@/lib/locales";

export function LanguageLink({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const twin: Locale = locale === "uk" ? "en" : "uk";
  const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const docTwin = getDocTwinHref(locale, normalizedPath);
  const localizedRoute = Object.values(routes).find((route) => route[locale] === normalizedPath);
  // the page's own pair first: a legal document's other language is French
  const href = docTwin ?? (legacyLanguages as Record<string, string>)[normalizedPath] ?? localizedRoute?.[twin] ?? locales[twin].home;
  const other = href.startsWith("/en/") ? "en" : href.startsWith("/uk/") ? "uk" : "fr";
  const name = other === "fr" ? "Français" : locales[other].name;

  const rememberLanguage = () => {
    try { localStorage.setItem("slate-lang", other); } catch {}
  };

  return (
    <a
      className="language-link"
      href={href}
      hrefLang={other}
      lang={other}
      data-set-lang={other}
      aria-label={`${label} : ${name}`}
      onClick={rememberLanguage}
      onAuxClick={rememberLanguage}
    >
      <Globe2 size={16} aria-hidden="true" />{{ en: "EN", uk: "УКР", fr: "FR" }[other]}
    </a>
  );
}
