import type { Locale, PageKey } from "@/lib/locales";

type LinkItem = { page: PageKey; label: string };
export type Messages = {
  title: string;
  description: string;
  skip: string;
  home: string;
  nav: {
    label: string;
    download: string;
    docs: string;
    whatsNew: string;
    reviews: string;
    signIn: string;
    signUp: string;
    signOut: string;
    team: string;
    community: string;
    status: string;
    search: string;
    searchPlaceholder: string;
    searchEmpty: string;
    searchHint: string;
    close: string;
    lightTheme: string;
    darkTheme: string;
    github: string;
    menu: string;
    language: string;
  };
  download: string;
  hero: {
    title: [string, string];
    body: string;
    docsCta: string;
    whatsNewCta: string;
    note: string;
    shotAlt: string;
    shotCaption: string;
  };
  why: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string; link: string; href: string }[];
  };
  fit: {
    eyebrow: string;
    title: string;
    intro: string;
    goodTitle: string;
    good: string[];
    elsewhereTitle: string;
    elsewhere: string[];
    docsLink: string;
  };
  docsUi: {
    title: string;
    sidebarLabel: string;
    filterPlaceholder: string;
    onThisPage: string;
    previous: string;
    next: string;
    editPage: string;
    menuButton: string;
    closeMenu: string;
    needHelp: string;
    communityLink: string;
    communityHref: string;
  };
  community: {
    eyebrow: string;
    title: string;
    body: string;
    openCommunity: string;
    contribute: string;
    team: string;
    source: string;
  };
  partners: {
    title: string;
    body: string;
    link: string;
    logoAlt: string;
  };
  stats: {
    downloads: string;
    pcs: string;
    note: string;
  };
  discord: {
    name: string;
    title: string;
    body: string;
    join: string;
    members: string;
    online: string;
    newTab: string;
    videos: string;
  };
  start: {
    eyebrow: string;
    title: string;
    body: string;
    guide: string;
  };
  footer: {
    tagline: string;
    groups: { title: string; links: LinkItem[] }[];
    legal: LinkItem[];
    note: string;
    contact: string;
  };
};

const en: Messages = {
  title: "SlateOS: a Linux desktop with familiar Windows controls",
  description:
    "A free Linux operating system for your PC, with a familiar desktop, predictable updates, and complete documentation.",
  skip: "Skip to content",
  home: "SlateOS, home",
  nav: {
    label: "Main navigation",
    download: "Download",
    docs: "Docs",
    whatsNew: "What's new",
    reviews: "Reviews",
    signIn: "Sign in",
    signUp: "Create account",
    signOut: "Sign out",
    team: "Team",
    community: "Community",
    status: "Status",
    search: "Search",
    searchPlaceholder: "Search documentation…",
    searchEmpty: "No matching documentation pages.",
    searchHint: "Try searching: install, NVIDIA, Secure Boot, updates, Windows…",
    close: "Close",
    lightTheme: "Switch to light theme",
    darkTheme: "Switch to dark theme",
    github: "Source code on GitHub",
    menu: "Menu",
    language: "Choose your language",
  },
  download: "Download Slate",
  hero: {
    title: ["SlateOS brings your", "Windows habits to Linux."],
    body: "A free Linux desktop with a Start menu, taskbar, and File Explorer laid out the way you already know, without ads, forced accounts, or starting from scratch.",
    docsCta: "Documentation",
    whatsNewCta: "What's new",
    note: "SlateOS 1.0, free. Try it from a USB stick first without touching Windows.",
    shotAlt: "Real desktop screenshot of SlateOS 1.0 showing the Start menu and centered taskbar.",
    shotCaption: "Real capture of SlateOS 1.0: Start menu, centered taskbar, and native Slate applications.",
  },
  why: {
    eyebrow: "Why SlateOS",
    title: "Built for daily PC work, without the noise.",
    items: [
      {
        title: "Familiar layout",
        body: "Start menu, centered taskbar, File Explorer (Win + E), and Settings arranged where Windows users already expect them, built as native Slate apps.",
        link: "Read First Steps",
        href: "/en/docs/first-steps/",
      },
      {
        title: "Updates you control",
        body: "Routine app and security updates install quietly while you work. System restarts only happen when you pick “Update and restart”.",
        link: "How updates work",
        href: "/en/docs/updates/",
      },
      {
        title: "Windows apps & gaming",
        body: "Install apps from Slate Store, launch compatible Windows .exe programs, and play Steam games with Game Mode and graphics drivers ready out of the box.",
        link: "Windows apps & gaming docs",
        href: "/en/docs/windows-programs/",
      },
      {
        title: "Open source, no tracking",
        body: "Every Slate package is public on GitHub. No required online account during setup, no ads in the Start menu, and no personal telemetry.",
        link: "Security & privacy",
        href: "/en/docs/security/",
      },
    ],
  },
  fit: {
    eyebrow: "Honest fit check",
    title: "Is SlateOS for you?",
    intro: "Before wiping a drive, check whether Slate actually fits the programs and games you rely on.",
    goodTitle: "A good fit if…",
    good: [
      "You want to leave Windows without relearning where every menu, folder, and keyboard shortcut lives.",
      "You play single-player, co-op, or Steam-compatible games and want drivers and Game Mode ready out of the box.",
      "You have a 64-bit PC, even a 2009 laptop with a Core 2 Duo and 3 GB of RAM, and want a lighter, ad-free desktop.",
      "You value clear written documentation and an active community when you need a hand.",
    ],
    elsewhereTitle: "Look elsewhere if…",
    elsewhere: [
      "You play competitive multiplayer games whose kernel anti-cheat blocks Linux (Valorant, League of Legends). Fortnite has no official Linux support: some players get it running, with no guarantee.",
      "Your daily job depends on Adobe Creative Cloud or native desktop Office apps with no workable alternative.",
      "You manage a corporate fleet that requires Active Directory policies or paid enterprise vendor SLAs.",
      "You prefer assembling a minimal system piece by piece from a bare terminal.",
    ],
    docsLink: "See everything Slate does not do (yet)",
  },
  docsUi: {
    title: "Documentation",
    sidebarLabel: "Documentation sections",
    filterPlaceholder: "Filter pages…",
    onThisPage: "On this page",
    previous: "Previous",
    next: "Next",
    editPage: "Edit this page on GitHub",
    menuButton: "Docs menu",
    closeMenu: "Close docs menu",
    needHelp: "Still stuck on something?",
    communityLink: "Ask in Slate Community",
    communityHref: "https://community.slateinside.com",
  },
  community: {
    eyebrow: "Get involved",
    title: "Help build SlateOS.",
    body: "Ask for help in Slate Community, report bugs, inspect the source code, or apply to contribute to development, testing, translations, or design.",
    openCommunity: "Open Slate Community",
    contribute: "Join the team",
    team: "Meet the team",
    source: "Source code on GitHub",
  },
  partners: {
    title: "Partners",
    body: "Schedule, a community for technology, development and cybersecurity. And soon SlateOS Security, the cybersecurity edition of Slate.",
    link: "See our partners",
    logoAlt: "SlateOS Security logo",
  },
  stats: {
    downloads: "downloads",
    pcs: "PCs running Slate",
    note: "Downloads: full copies of the ISO served by dl.slateinside.com since November 14, 2026. PCs: different internet addresses that checked for Slate updates since November 12, 2026. Nothing is collected from your PC: we only count the requests our servers already receive.",
  },
  discord: {
    name: "Discord",
    title: "Join the community on Discord",
    body: "Chat with the team and other users, ask for help and follow what's new as it happens.",
    join: "Join the Discord server",
    members: "members",
    online: "online",
    newTab: "(opens in a new tab)",
    videos: "Slate on video:",
  },
  start: {
    eyebrow: "Ready to try it",
    title: "Download SlateOS",
    body: "Grab the 64-bit ISO, verify its SHA-256 checksum, and follow the step-by-step installation guide. Side-by-side dual-boot with Windows is supported.",
    guide: "Read the installation guide",
  },
  footer: {
    tagline: "A free Linux desktop for your PC.",
    groups: [
      {
        title: "Documentation",
        links: [
          { page: "docs", label: "Overview" },
          { page: "install", label: "Installation" },
          { page: "windows", label: "Windows applications" },
          { page: "games", label: "Games" },
          { page: "hardware", label: "Compatible hardware" },
        ],
      },
      {
        title: "SlateOS",
        links: [
          { page: "download", label: "Download" },
          { page: "desktop", label: "The desktop" },
          { page: "updates", label: "Updates" },
          { page: "security", label: "Security and privacy" },
          { page: "questions", label: "Frequently asked questions" },
        ],
      },
      {
        title: "The project",
        links: [
          { page: "about", label: "About Slate" },
          { page: "community", label: "Community" },
          { page: "partners", label: "Partners" },
          { page: "team", label: "Team" },
          { page: "reviews", label: "Reviews" },
          { page: "join", label: "Contribute" },
          { page: "whatsNew", label: "What's new" },
          { page: "releases", label: "Release history" },
        ],
      },
    ],
    legal: [
      { page: "privacy", label: "Privacy" },
      { page: "legal", label: "Legal notice" },
      { page: "licenses", label: "Licenses" },
    ],
    note: "No ads or external tracking.",
    contact: "Get in touch",
  },
};

const uk: Messages = {
  title: "SlateOS: робочий стіл Linux зі звичним керуванням Windows",
  description:
    "Безкоштовна операційна система Linux для вашого ПК: знайомий робочий стіл, передбачувані оновлення та повна документація.",
  skip: "Перейти до вмісту",
  home: "SlateOS, головна",
  nav: {
    label: "Головна навігація",
    download: "Завантажити",
    docs: "Документація",
    whatsNew: "Що нового",
    reviews: "Відгуки",
    signIn: "Увійти",
    signUp: "Створити обліковий запис",
    signOut: "Вийти",
    team: "Команда",
    community: "Спільнота",
    status: "Стан",
    search: "Пошук",
    searchPlaceholder: "Пошук у документації…",
    searchEmpty: "У документації нічого не знайдено.",
    searchHint: "Спробуйте: встановлення, NVIDIA, Secure Boot, оновлення, Windows…",
    close: "Закрити",
    lightTheme: "Увімкнути світлу тему",
    darkTheme: "Увімкнути темну тему",
    github: "Вихідний код на GitHub",
    menu: "Меню",
    language: "Вибрати мову",
  },
  download: "Завантажити Slate",
  hero: {
    title: ["SlateOS переносить ваші", "звички з Windows на Linux."],
    body: "Безкоштовний робочий стіл Linux із меню «Пуск», панеллю завдань і Файловим провідником там, де ви звикли їх бачити: без реклами, без обов'язкового облікового запису й без навчання з нуля.",
    docsCta: "Документація",
    whatsNewCta: "Що нового",
    note: "SlateOS 1.0, безкоштовно. Можна встановити поруч із Windows.",
    shotAlt: "Справжній знімок робочого столу SlateOS 1.0 з відкритим меню «Пуск» і панеллю завдань по центру.",
    shotCaption: "Справжній знімок SlateOS 1.0: меню «Пуск», панель завдань по центру та власні програми Slate.",
  },
  why: {
    eyebrow: "Чому SlateOS",
    title: "Для щоденної роботи за ПК, без зайвого шуму.",
    items: [
      {
        title: "Знайоме розташування",
        body: "Меню «Пуск», панель завдань по центру, Файловий провідник (Win + E) і Параметри там, де їх очікують користувачі Windows, і все це власні програми Slate.",
        link: "Перші кроки",
        href: "/uk/docs/first-steps/",
      },
      {
        title: "Оновлення під вашим контролем",
        body: "Звичайні оновлення програм і безпеки встановлюються непомітно, поки ви працюєте. Система перезавантажується лише тоді, коли ви вибираєте «Оновити та перезавантажити».",
        link: "Як працюють оновлення",
        href: "/uk/docs/updates/",
      },
      {
        title: "Програми Windows та ігри",
        body: "Встановлюйте програми зі Slate Store, запускайте сумісні програми Windows (.exe) і грайте в ігри Steam: Ігровий режим і графічні драйвери готові одразу.",
        link: "Документація про програми Windows та ігри",
        href: "/uk/docs/windows-programs/",
      },
      {
        title: "Відкритий код, без стеження",
        body: "Усі пакети Slate доступні на GitHub. Під час встановлення не потрібен обліковий запис, у меню «Пуск» немає реклами, а особиста телеметрія не збирається.",
        link: "Безпека та конфіденційність",
        href: "/uk/docs/security/",
      },
    ],
  },
  fit: {
    eyebrow: "Чесна перевірка",
    title: "Чи підійде вам SlateOS?",
    intro: "Перш ніж стирати диск, перевірте, чи справді Slate підходить для ваших програм та ігор.",
    goodTitle: "Підійде, якщо…",
    good: [
      "Ви хочете піти з Windows і не вчити заново, де розташовані меню, папки та комбінації клавіш.",
      "Ви граєте в одиночні, кооперативні або сумісні зі Steam ігри й хочете, щоб драйвери та Ігровий режим були готові одразу.",
      "У вас 64-розрядний ПК, навіть ноутбук 2009 року з Core 2 Duo і 3 ГБ пам'яті, і ви хочете легший робочий стіл без реклами.",
      "Ви цінуєте зрозумілу документацію та активну спільноту, коли потрібна допомога.",
    ],
    elsewhereTitle: "Краще пошукати інше, якщо…",
    elsewhere: [
      "Ви граєте в змагальні мережеві ігри, чий античит рівня ядра блокує Linux (Valorant, League of Legends). Fortnite офіційно не підтримує Linux: у деяких гравців вона запускається, але без гарантій.",
      "Ваша щоденна робота залежить від Adobe Creative Cloud або класичних програм Office, і прийнятної заміни немає.",
      "Ви керуєте корпоративним парком ПК, якому потрібні політики Active Directory або платна підтримка з гарантіями (SLA).",
      "Вам більше до вподоби самостійно збирати мінімальну систему по частинах із порожнього термінала.",
    ],
    docsLink: "Усе, чого Slate (поки що) не вміє",
  },
  docsUi: {
    title: "Документація",
    sidebarLabel: "Розділи документації",
    filterPlaceholder: "Фільтр сторінок…",
    onThisPage: "На цій сторінці",
    previous: "Назад",
    next: "Далі",
    editPage: "Редагувати цю сторінку на GitHub",
    menuButton: "Зміст документації",
    closeMenu: "Закрити зміст",
    needHelp: "Не знайшли відповіді?",
    communityLink: "Запитайте в Discord",
    communityHref: "https://www.slateinside.com/discord",
  },
  community: {
    eyebrow: "Долучайтеся",
    title: "Допоможіть створювати SlateOS.",
    body: "Просіть про допомогу в Discord, повідомляйте про помилки, переглядайте вихідний код або подайте заявку, щоб допомагати з розробкою, тестуванням, перекладом чи дизайном.",
    openCommunity: "Відкрити сервер Discord",
    contribute: "Приєднатися до команди",
    team: "Познайомитися з командою",
    source: "Вихідний код на GitHub",
  },
  partners: {
    title: "Партнери",
    body: "Schedule — спільнота про технології, розробку та кібербезпеку. А незабаром і SlateOS Security — видання Slate для кібербезпеки.",
    link: "Наші партнери",
    logoAlt: "Логотип SlateOS Security",
  },
  stats: {
    downloads: "завантажень",
    pcs: "ПК зі Slate",
    note: "Завантаження: повні копії ISO, віддані сервером dl.slateinside.com з 14 листопада 2026 року. ПК: різні інтернет-адреси, які перевіряли оновлення Slate з 12 листопада 2026 року. З вашого ПК нічого не збирається: ми рахуємо лише запити, які наші сервери й так отримують.",
  },
  discord: {
    name: "Discord",
    title: "Приєднуйтеся до спільноти в Discord",
    body: "Спілкуйтеся з командою та іншими користувачами, просіть про допомогу й стежте за новинами наживо.",
    join: "Приєднатися до сервера Discord",
    members: "учасників",
    online: "у мережі",
    newTab: "(відкривається в новій вкладці)",
    videos: "Slate на відео:",
  },
  start: {
    eyebrow: "Готові спробувати",
    title: "Завантажте SlateOS",
    body: "Завантажте 64-розрядний образ ISO, перевірте його контрольну суму SHA-256 і дотримуйтеся покрокового посібника зі встановлення. Slate можна встановити поруч із Windows і вибирати систему під час запуску.",
    guide: "Читати посібник зі встановлення",
  },
  footer: {
    tagline: "Безкоштовний робочий стіл Linux для вашого ПК.",
    groups: [
      {
        title: "Документація",
        links: [
          { page: "docs", label: "Огляд" },
          { page: "install", label: "Встановлення" },
          { page: "windows", label: "Програми Windows" },
          { page: "games", label: "Ігри" },
          { page: "hardware", label: "Сумісне обладнання" },
        ],
      },
      {
        title: "SlateOS",
        links: [
          { page: "download", label: "Завантажити" },
          { page: "desktop", label: "Робочий стіл" },
          { page: "updates", label: "Оновлення" },
          { page: "security", label: "Безпека та конфіденційність" },
          { page: "questions", label: "Поширені запитання" },
        ],
      },
      {
        title: "Проєкт",
        links: [
          { page: "about", label: "Про Slate" },
          { page: "community", label: "Спільнота" },
          { page: "partners", label: "Партнери" },
          { page: "team", label: "Команда" },
          { page: "reviews", label: "Відгуки" },
          { page: "join", label: "Долучитися" },
          { page: "whatsNew", label: "Що нового" },
          { page: "releases", label: "Історія версій" },
        ],
      },
    ],
    legal: [
      { page: "privacy", label: "Конфіденційність (англ.)" },
      { page: "legal", label: "Правова інформація (англ.)" },
      { page: "licenses", label: "Ліцензії" },
    ],
    note: "Без реклами та стороннього стеження.",
    contact: "Написати нам",
  },
};

export const messages = { en, uk } satisfies Record<Locale, Messages>;
