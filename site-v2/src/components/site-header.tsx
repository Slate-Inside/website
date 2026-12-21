import { Code2, MessageSquare } from "lucide-react";
import { messages } from "@/content/messages";
import { getSearchIndex } from "@/lib/docs";
import { externalLinks, pageHref, reviewsReturn, type Locale } from "@/lib/locales";
import { Brand, DiscordIcon } from "./ui";
import { MobileNav } from "./mobile-nav";
import { LanguageLink } from "./language-link";
import { ThemeToggle } from "./theme-toggle";
import { DocsSearch } from "./docs-search";
import { AccountButton } from "./reviews/account-button";
import { SIGN_UP, signInHref } from "@/lib/account-links";
import { COMMUNITY_OPEN, SERVER_FEATURES } from "@/lib/features";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const searchItems = getSearchIndex(locale);
  const links = [
    { href: pageHref("docs", locale), label: t.nav.docs },
    { href: pageHref("whatsNew", locale), label: t.nav.whatsNew },
    ...(SERVER_FEATURES ? [{ href: pageHref("reviews", locale), label: t.nav.reviews }] : []),
    { href: pageHref("team", locale), label: t.nav.team },
    { href: pageHref("community", locale), label: t.nav.community },
    { href: externalLinks.status, label: t.nav.status },
    { href: pageHref("download", locale), label: t.nav.download },
  ];

  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header">
        <div className="header-inner">
          <Brand locale={locale} label={t.home} />
          <nav className="desktop-nav" aria-label={t.nav.label}>
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <DocsSearch
              items={searchItems}
              labels={{
                button: t.nav.search,
                placeholder: t.nav.searchPlaceholder,
                empty: t.nav.searchEmpty,
                hint: t.nav.searchHint,
                close: t.nav.close,
              }}
            />
            <div className="header-tools">
              <a
                className="header-discord"
                href={externalLinks.discord}
                target="_blank"
                rel="noopener noreferrer"
                title={t.discord.join}
              >
                <DiscordIcon size={17} />
                <span>{t.discord.name}</span>
                <span className="visually-hidden"> {t.discord.newTab}</span>
              </a>
              {COMMUNITY_OPEN && (
                <a
                  className="icon-button"
                  href={externalLinks.community}
                  aria-label={t.community.openCommunity}
                  title={t.community.openCommunity}
                >
                  <MessageSquare size={17} aria-hidden="true" />
                </a>
              )}
              <a
                className="icon-button"
                href={externalLinks.github}
                aria-label={t.nav.github}
                title={t.nav.github}
              >
                <Code2 size={17} aria-hidden="true" />
              </a>
              <ThemeToggle lightLabel={t.nav.lightTheme} darkLabel={t.nav.darkTheme} />
              <LanguageLink locale={locale} label={t.nav.language} />
            </div>
            {SERVER_FEATURES && <AccountButton labels={{ signIn: t.nav.signIn, signUp: t.nav.signUp, signOut: t.nav.signOut }} />}
          </div>
          <MobileNav label={t.nav.menu}>
            <nav aria-label={t.nav.label}>
              {links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <a className="mobile-discord" href={externalLinks.discord} target="_blank" rel="noopener noreferrer">
                <DiscordIcon size={18} />
                {t.discord.join}
                <span className="visually-hidden"> {t.discord.newTab}</span>
              </a>
              {COMMUNITY_OPEN && <a href={externalLinks.community}>{t.community.openCommunity}</a>}
              <a href={externalLinks.github}>{t.nav.github}</a>
              {SERVER_FEATURES && <a href={signInHref(reviewsReturn[locale])}>{t.nav.signIn}</a>}
              {SERVER_FEATURES && <a href={SIGN_UP}>{t.nav.signUp}</a>}
            </nav>
          </MobileNav>
        </div>
      </header>
    </>
  );
}
