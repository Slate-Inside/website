export const locales = {
  en: { name: "English", home: "/en/", og: "en_GB" },
  uk: { name: "Українська", home: "/uk/", og: "uk_UA" },
} as const;

export type Locale = keyof typeof locales;

export const plannedLocales = { nb: "Norsk bokmål", sv: "Svenska" } as const;

/** Ukrainian pages have the English address under /uk/. The legal documents
 * (privacy, legal notice, terms…) are not translated: both menus open the
 * English ones, which link to the French ones. */
export const routes = {
  docs: { en: "/en/docs/", uk: "/uk/docs/" },
  desktop: { en: "/en/desktop/", uk: "/uk/desktop/" },
  windows: { en: "/en/windows-programs/", uk: "/uk/windows-programs/" },
  games: { en: "/en/games/", uk: "/uk/games/" },
  updates: { en: "/en/updates/", uk: "/uk/updates/" },
  security: { en: "/en/security/", uk: "/uk/security/" },
  hardware: { en: "/en/hardware/", uk: "/uk/hardware/" },
  install: { en: "/en/install/", uk: "/uk/install/" },
  download: { en: "/en/download/", uk: "/uk/download/" },
  releases: { en: "/en/releases/", uk: "/uk/releases/" },
  team: { en: "/en/team/", uk: "/uk/team/" },
  community: { en: "/en/community/", uk: "/uk/community/" },
  partners: { en: "/en/partners/", uk: "/uk/partners/" },
  join: { en: "/en/join/", uk: "/uk/join/" },
  source: { en: "/en/source/", uk: "/uk/source/" },
  about: { en: "/en/about/", uk: "/uk/about/" },
  whatsNew: { en: "/en/whats-new/", uk: "/uk/whats-new/" },
  reviews: { en: "/en/#reviews", uk: "/uk/#reviews" },
  questions: { en: "/en/questions/", uk: "/uk/questions/" },
  privacy: { en: "/en/privacy/", uk: "/en/privacy/" },
  legal: { en: "/en/legal/", uk: "/en/legal/" },
  licenses: { en: "/en/licenses/", uk: "/uk/licenses/" },
} satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof routes;
export const pageHref = (page: PageKey, locale: Locale) => routes[page][locale];

/** Id of the reviews section on each home page; the old pages redirect to it. */
export const reviewsAnchor = { en: "reviews", uk: "reviews" } satisfies Record<Locale, string>;
/** Where sign-in comes back to: the backend refuses a "#" in the path, and these old pages redirect to the section. */
export const reviewsReturn = { en: "/en/reviews/", uk: "/uk/reviews/" } satisfies Record<Locale, string>;

export const externalLinks = {
  community: "https://community.slateinside.com",
  discord: "https://www.slateinside.com/discord",
  github: "https://github.com/Slate-Inside",
  status: "https://status.slateinside.com",
  youtube: "https://www.youtube.com/@slateos",
  tiktok: "https://www.tiktok.com/@slateos",
};
