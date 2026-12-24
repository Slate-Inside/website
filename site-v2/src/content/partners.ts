import type { Locale } from "@/lib/locales";

export const schedule = {
  name: "Schedule",
  discord: "https://discord.gg/sched",
  tiktok: "https://www.tiktok.com/@scheduleteams/",
  logo: "/assets/slate-security-256.webp",
};

export const securityEdition = {
  name: "SlateOS Security",
  author: "vivihi",
  github: "https://github.com/Slate-Inside/security",
  logo: "/assets/slate-security-256.webp",
};

export const partnerContact = "bonjour@slateinside.com";

type PartnersMessages = {
  title: string;
  description: string;
  heading: string;
  intro: string;
  newTab: string;
  partner: {
    kind: string;
    tagline: string;
    logoAlt: string;
    topicsTitle: string;
    topics: string[];
    runBy: string;
    runByLink: string;
    discord: string;
    tiktok: string;
  };
  security: {
    badge: string;
    tagline: string;
    logoAlt: string;
    points: string[];
    madeBy: [string, string];
    status: string;
    github: string;
  };
  become: {
    title: string;
    body: string;
  };
};

export const partnersMessages = {
  en: {
    title: "Partners · SlateOS",
    description: "Schedule, the partner community of SlateOS: technology, development, bots and cybersecurity.",
    heading: "Partners",
    intro: "The communities and projects that move forward with SlateOS.",
    newTab: "(new tab)",
    partner: {
      kind: "Partner community",
      tagline: "A community for technology, development and cybersecurity.",
      logoAlt: "SlateOS Security logo, the team that runs Schedule",
      topicsTitle: "What it talks about",
      topics: [
        "Development & programming",
        "Tech projects and tools",
        "Bot development",
        "GitHub projects & updates",
        "Support and collaboration",
      ],
      runBy: "Run by the team behind",
      runByLink: "SlateOS Security",
      discord: "Join on Discord",
      tiktok: "TikTok",
    },
    security: {
      badge: "Coming soon",
      tagline: "The cybersecurity edition of SlateOS.",
      logoAlt: "SlateOS Security logo",
      points: [
        "Security and audit tools, ready to use",
        "Safer defaults, easy to turn back",
        "The same Slate desktop and Slate Update",
      ],
      madeBy: ["Made by", ", Slate Team developer, with Slate."],
      status: "No download yet.",
      github: "Follow on GitHub",
    },
    become: {
      title: "Become a partner",
      body: "Do you run a community or a project close to Slate? Write to us.",
    },
  },
  uk: {
    title: "Партнери · SlateOS",
    description: "Schedule, партнерська спільнота SlateOS: технології, розробка, боти та кібербезпека.",
    heading: "Партнери",
    intro: "Спільноти та проєкти, які рухаються вперед разом зі SlateOS.",
    newTab: "(нова вкладка)",
    partner: {
      kind: "Партнерська спільнота",
      tagline: "Спільнота про технології, розробку та кібербезпеку.",
      logoAlt: "Логотип SlateOS Security, команди, яка веде Schedule",
      topicsTitle: "Про що там говорять",
      topics: [
        "Розробка та програмування",
        "Технічні проєкти та інструменти",
        "Розробка ботів",
        "Проєкти та оновлення на GitHub",
        "Допомога та співпраця",
      ],
      runBy: "Її веде команда, що створює",
      runByLink: "SlateOS Security",
      discord: "Приєднатися в Discord",
      tiktok: "TikTok",
    },
    security: {
      badge: "Незабаром",
      tagline: "Видання SlateOS для кібербезпеки.",
      logoAlt: "Логотип SlateOS Security",
      points: [
        "Готові до роботи інструменти безпеки й аудиту",
        "Безпечніші початкові налаштування, які легко скасувати",
        "Той самий робочий стіл Slate та Оновлення Slate",
      ],
      madeBy: ["Автор:", ", розробник зі Slate Team, разом зі Slate."],
      status: "Завантажити поки що не можна.",
      github: "Стежити на GitHub",
    },
    become: {
      title: "Стати партнером",
      body: "Ведете спільноту або проєкт, близький до Slate? Напишіть нам.",
    },
  },
} satisfies Record<Locale, PartnersMessages>;
