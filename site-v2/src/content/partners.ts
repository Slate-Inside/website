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

export const partnerContact = "bonjour@slateos.invalid";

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
  fr: {
    title: "Partenaires · SlateOS",
    description: "Schedule, la communauté partenaire de SlateOS : technologie, développement, bots et cybersécurité.",
    heading: "Partenaires",
    intro: "Les communautés et les projets qui avancent avec SlateOS.",
    newTab: "(nouvel onglet)",
    partner: {
      kind: "Communauté partenaire",
      tagline: "Une communauté autour de la technologie, du développement et de la cybersécurité.",
      logoAlt: "Logo de SlateOS Security, l'équipe qui dirige Schedule",
      topicsTitle: "On y parle de",
      topics: [
        "Développement et programmation",
        "Projets et outils tech",
        "Développement de bots",
        "Projets et mises à jour GitHub",
        "Aide et collaboration",
      ],
      runBy: "Dirigée par l'équipe derrière",
      runByLink: "SlateOS Security",
      discord: "Rejoindre sur Discord",
      tiktok: "TikTok",
    },
    security: {
      badge: "Bientôt",
      tagline: "L'édition cybersécurité de SlateOS.",
      logoAlt: "Logo de SlateOS Security",
      points: [
        "Des outils de sécurité et d'audit prêts à l'emploi",
        "Des réglages plus sûrs, faciles à annuler",
        "Le même bureau Slate et Slate Update",
      ],
      madeBy: ["Faite par", ", développeur de la Slate Team, avec Slate."],
      status: "Pas encore de téléchargement.",
      github: "Suivre sur GitHub",
    },
    become: {
      title: "Devenir partenaire",
      body: "Vous animez une communauté ou un projet proche de Slate ? Écrivez-nous.",
    },
  },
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
} satisfies Record<Locale, PartnersMessages>;
