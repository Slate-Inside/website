import type { Locale } from "@/lib/locales";

type TeamMessages = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  categories: Record<"team" | "moderators" | "developers" | "translators" | "contributors" | "testers", string>;
  states: Record<"not-configured" | "unavailable" | "empty" | "loading", { title: string; body: string }>;
};

export const teamMessages = {
  en: {
    title: "Team · SlateOS",
    description: "The people contributing to SlateOS development, translations and community.",
    heading: "The SlateOS team",
    intro: "The people developing Slate, translating it and looking after its community.",
    categories: {
      team: "Team", moderators: "Moderators", developers: "Developers",
      translators: "Translators", contributors: "Contributors", testers: "Testers",
    },
    states: {
      "not-configured": { title: "Team directory coming soon", body: "Team members and their roles will be listed here when the directory is available." },
      unavailable: { title: "The directory is temporarily unavailable", body: "We couldn’t load the team list right now. Please reload the page to try again a little later." },
      empty: { title: "No team members to display yet", body: "The directory is available, but no profiles have been published yet." },
      loading: { title: "Loading the team…", body: "Fetching the list of members and their roles." },
    },
  },
  uk: {
    title: "Команда · SlateOS",
    description: "Люди, які допомагають розробляти й перекладати SlateOS та підтримують її спільноту.",
    heading: "Команда SlateOS",
    intro: "Люди, які розробляють Slate, перекладають її та дбають про її спільноту.",
    categories: {
      team: "Команда", moderators: "Модератори", developers: "Розробники",
      translators: "Перекладачі", contributors: "Учасники", testers: "Тестувальники",
    },
    states: {
      "not-configured": { title: "Список команди з'явиться незабаром", body: "Тут будуть учасники команди та їхні ролі, коли список стане доступним." },
      unavailable: { title: "Список тимчасово недоступний", body: "Зараз не вдалося завантажити список команди. Перезавантажте сторінку трохи пізніше." },
      empty: { title: "Поки що немає кого показати", body: "Список працює, але жодного профілю ще не опубліковано." },
      loading: { title: "Завантаження команди…", body: "Отримуємо список учасників та їхні ролі." },
    },
  },
} satisfies Record<Locale, TeamMessages>;
