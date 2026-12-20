import { messages } from "@/content/messages";
import { externalLinks, pageHref, type Locale } from "@/lib/locales";
import { MessagesSquare } from "lucide-react";
import { Brand, DiscordIcon, GithubIcon } from "./ui";
import { COMMUNITY_OPEN, SERVER_FEATURES } from "@/lib/features";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = messages[locale];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand locale={locale} label={t.home} />
            <p>{t.footer.tagline}</p>
            <a href="mailto:bonjour@slateinside.com">{t.footer.contact}</a>
            <div className="footer-social">
              {[
                { href: externalLinks.github, label: "GitHub", icon: <GithubIcon size={19} /> },
                ...(COMMUNITY_OPEN ? [{ href: externalLinks.community, label: "Slate Community", icon: <MessagesSquare size={19} aria-hidden="true" />, sameTab: true }] : []),
                { href: externalLinks.discord, label: "Discord", icon: <DiscordIcon size={19} /> },
                // SlateOS has no YouTube or TikTok channel yet: add them back once it does
              ].map((link) => (
                <a
                  key={link.label}
                  className="social-icon"
                  href={link.href}
                  title={link.label}
                  {...(link.sameTab ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {link.icon}
                  <span className="visually-hidden">
                    {link.label}
                    {link.sameTab ? "" : ` ${t.discord.newTab}`}
                  </span>
                </a>
              ))}
            </div>
          </div>
          {t.footer.groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.filter((link) => SERVER_FEATURES || link.page !== "reviews").map((link) => (
                  <li key={link.page}>
                    <a href={pageHref(link.page, locale)}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2026 SlateOS</p>
          <div>
            {t.footer.legal.map((link) => (
              <a key={link.page} href={pageHref(link.page, locale)}>{link.label}</a>
            ))}
          </div>
          <p>{t.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
