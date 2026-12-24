import { SiteShell, siteViewport } from "@/components/site-shell";
export const viewport = siteViewport;
// The legal documents stay online in French, word for word, with the English
// menu and footer around them: the rest of the site is in English and Ukrainian.
export default function FrenchLegalLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en" lang="fr">{children}</SiteShell>;
}
