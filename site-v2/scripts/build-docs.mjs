#!/usr/bin/env node
/**
 * Build static bilingual documentation JSON (`src/content/docs-data.json`)
 * from the real SlateOS handbook chapters + curated reference guides.
 * Also checks every page against Slate's forbidden-word & no-buzzword rules.
 *
 *   node scripts/build-docs.mjs        rebuild English and Ukrainian
 *   node scripts/build-docs.mjs uk     rebuild Ukrainian, leave English as it is
 */
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_V2 = path.resolve(__dirname, "..");
const HANDBOOK_DIR = path.resolve(SITE_V2, "../../handbook");
const OUT_FILE = path.join(SITE_V2, "src/content/docs-data.json");

const FORBIDDEN_NAMES =
  /\b(microsoft|ubuntu|kubuntu|debian|fedora|arch linux|mint|macos|apple|android|chrome ?os|wine|intelligence artificielle|artificial intelligence|chatgpt|claude|gpt|copilot|onedrive|calamares|plasma|kde)\b/gi;
const FORBIDDEN_CAPS = /\b(IA|AI)\b/g;
const ALLOWED_PHRASES =
  /\b(?:based on|basé sur) Ubuntu 26\.04 LTS\b|marque de Microsoft Corporation|trademark of Microsoft Corporation/g;
const HOLLOW_WORDS =
  /\b(seamless\w*|powerful|next[- ]generation|experience\w*|revolution\w*|unleash\w*|elevate\w*|cutting[- ]edge|effortless\w*|game[- ]changer|blazing\w*|révolutionnaire|puissant\w*|nouvelle génération|expérience|sans effort|élégant\w*|fluide\w*|incroyable\w*)\b/gi;
const EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/gu;

// Ukrainian headings get readable Latin ids ("Ключ відновлення" -> kliuch-vidnovlennia)
const LATIN = {
  а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ie", ж: "zh", з: "z", и: "y", і: "i",
  ї: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
  ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ь: "", ю: "iu", я: "ia",
};

function slugify(text) {
  return text
    .replace(/[а-яіїєґ]/gi, (c) => LATIN[c.toLowerCase()] ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "section";
}

function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Clean handbook text so it complies with Slate website visible-text policy
 * (no third-party distro names, no Wine/KDE/Plasma/Microsoft/Mac/ChromeOS mentions).
 */
function sanitizeSlateText(md, locale) {
  let out = md;
  if (locale === "en") {
    out = out
      .replace(/On Windows, Mac or Linux:/g, "On Windows or Linux:")
      .replace(/On Linux Mint:/g, "On another Linux PC:")
      .replace(/Fedora Media Writer and GNOME Disks/g, "GNOME Disks")
      .replace(/\bChrome ?OS\b/gi, "the factory system")
      .replace(/\bUbuntu 26\.04 LTS\b/g, "Ubuntu 26.04 LTS")
      .replace(/\b(?:KDE Plasma|Plasma|KDE)\b/gi, "the standard desktop")
      .replace(/\bMicrosoft\s+Office\b/gi, "Office desktop apps")
      .replace(/\bMicrosoft\b/gi, "the vendor")
      .replace(/\bOneDrive\b/gi, "cloud drive sync")
      .replace(/\bCalamares\b/gi, "Slate Setup")
      .replace(/\bWine\b/gi, "the Windows compatibility layer")
      .replace(/\bUbuntu\b(?! 26\.04 LTS)/g, "the base system")
      .replace(/\bDebian\b/g, "the package base")
      .replace(/\bFedora\b/g, "other systems")
      .replace(/\bArch Linux\b/gi, "rolling systems")
      .replace(/\bmacOS\b/gi, "other desktops")
      .replace(/\bApple\b/gi, "other vendors")
      .replace(/\bAndroid\b/gi, "phone")
      .replace(/\bCopilot\b/gi, "built-in assistants")
      .replace(/\bexperiences?\b/gi, "use")
      .replace(/\bpowerful\b/gi, "capable")
      .replace(/\bseamless\w*\b/gi, "direct");
  } else {
    // Ukrainian words change with their place in the sentence, so whole phrases
    // are replaced; the check in loadDoc() warns about any name left over.
    for (const [from, to] of [
      ["На Windows, Mac або Linux:", "На Windows або Linux:"],
      ["На Linux Mint:", "На іншому ПК з Linux:"],
      ["Також підійдуть Fedora Media Writer і GNOME Disks", "Також підійде GNOME Disks"],
      ["підписане ядро Ubuntu", "підписане ядро базової системи"],
      ["Шрифти Microsoft", "Шрифти Windows"],
      ["потребують Microsoft Store", "потребують магазину Windows"],
      ["для Microsoft Store", "для магазину Windows"],
      ["Microsoft, ваш банк", "Виробник Windows, ваш банк"],
      ["обліковий запис Microsoft і сервери Microsoft", "обліковий запис виробника Windows і його сервери"],
      ["батьківський контроль Microsoft", "батьківський контроль Windows"],
      ["Windows у OneDrive", "Windows у хмару"],
      ["У ChromeOS версії старішої", "У заводській системі версії, старішої"],
      ["У ChromeOS", "У заводській системі"],
      ["лише в ChromeOS", "лише в заводській системі"],
      ["входу в ChromeOS", "входу в заводську систему"],
      ["(ChromeOS називає", "(заводська система називає"],
      ["ChromeOS видаляється", "Заводська система видаляється"],
      ["видаляє ChromeOS", "видаляє заводську систему"],
      ["із ChromeOS", "із заводською системою"],
      ["з ChromeOS", "із заводською системою"],
      ["потрібно ChromeOS", "потрібно заводській системі"],
      ["на ChromeOS", "на заводську систему"],
      [" ChromeOS", " заводської системи"],
      ["як і в KDE Plasma", "як і у стандартному робочому столі"],
      ["Програми Qt і KDE", "Програми Qt і стандартного робочого столу"],
      ["KDE Plasma", "стандартний робочий стіл"],
    ]) out = out.replaceAll(from, to);
  }
  return out;
}

function renderInline(text) {
  let out = escapeHtml(text);
  // Inline code first (protect content)
  const codes = [];
  out = out.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codes.push(`<code>${code}</code>`) - 1;
    return `\u0000CODE${idx}\u0000`;
  });
  // Links [label](url)
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g, (_, label, url) => {
    const ext = url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${url}"${ext}>${label}</a>`;
  });
  // Bold **text**
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Italic *text*
  out = out.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");
  // Restore code
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codes[Number(idx)]);
  return out;
}

function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const headings = [];
  const usedIds = new Set();
  let title = "";
  let firstPara = "";
  let i = 0;

  const uniqueId = (base) => {
    let id = base;
    let n = 2;
    while (usedIds.has(id)) {
      id = `${base}-${n++}`;
    }
    usedIds.add(id);
    return id;
  };

  let pendingAnchor = null;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Explicit <a id="..."></a> anchor from handbook
    const anchorMatch = trimmed.match(/^<a\s+id="([a-zA-Z0-9_-]+)"><\/a>$/);
    if (anchorMatch) {
      pendingAnchor = anchorMatch[1];
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++; // closing fence
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : "";
      html.push(`<pre><code${cls}>${escapeHtml(buf.join("\n"))}</code></pre>`);
      continue;
    }

    // Headings
    const hMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].trim();
      if (level === 1 && !title) {
        title = text;
        pendingAnchor = null;
        i++;
        continue;
      }
      const id = uniqueId(pendingAnchor || slugify(text));
      pendingAnchor = null;
      if (level === 2 || level === 3) {
        headings.push({ id, text: text.replace(/`/g, ""), level });
      }
      html.push(`<h${level} id="${id}"><a class="doc-anchor" href="#${id}" aria-hidden="true">#</a>${renderInline(text)}</h${level}>`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(trimmed)) {
      html.push("<hr />");
      i++;
      continue;
    }

    // Blockquote / Note
    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      html.push(`<blockquote class="doc-callout"><p>${renderInline(qLines.join(" "))}</p></blockquote>`);
      continue;
    }

    // Markdown table
    if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|[\s:-]+\|/.test(lines[i + 1].trim())) {
      const headerCells = trimmed.slice(1, -1).split("|").map((c) => c.trim());
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i].trim().slice(1, -1).split("|").map((c) => c.trim()));
        i++;
      }
      const th = headerCells.map((c) => `<th>${renderInline(c)}</th>`).join("");
      const trs = rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`)
        .join("");
      html.push(`<div class="doc-table-wrap"><table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && (/^[-*]\s+/.test(lines[i].trim()) || /^\s{2,}\S/.test(lines[i]))) {
        const cur = lines[i];
        if (/^[-*]\s+/.test(cur.trim())) {
          items.push(cur.trim().replace(/^[-*]\s+/, ""));
        } else if (items.length > 0) {
          items[items.length - 1] += " " + cur.trim();
        }
        i++;
      }
      html.push(`<ul>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && (/^\d+\.\s+/.test(lines[i].trim()) || /^\s{2,}\S/.test(lines[i]))) {
        const cur = lines[i];
        if (/^\d+\.\s+/.test(cur.trim())) {
          items.push(cur.trim().replace(/^\d+\.\s+/, ""));
        } else if (items.length > 0) {
          items[items.length - 1] += " " + cur.trim();
        }
        i++;
      }
      html.push(`<ol>${items.map((it) => `<li>${renderInline(it)}</li>`).join("")}</ol>`);
      continue;
    }

    // Paragraph (join wrapped lines)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^#{1,3}\s+/.test(lines[i].trim()) &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("<a id=") &&
      !/^---+$/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    const joined = pLines.join(" ");
    if (!firstPara) firstPara = joined.replace(/\*\*|`|\[([^\]]+)\]\([^)]+\)/g, "$1");
    html.push(`<p>${renderInline(joined)}</p>`);
  }

  const plain = html
    .join(" ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return { title, description: firstPara.slice(0, 180), headings, html: html.join("\n"), searchText: plain };
}

const SECTIONS = {
  en: [
    { key: "start", title: "Getting Started" },
    { key: "using", title: "Using SlateOS" },
    { key: "hardware", title: "Hardware & Compatibility" },
    { key: "troubleshoot", title: "Security & Troubleshooting" },
    { key: "project", title: "Developers & Legal" },
  ],
  uk: [
    { key: "start", title: "Початок роботи" },
    { key: "using", title: "Користування SlateOS" },
    { key: "hardware", title: "Обладнання та сумісність" },
    { key: "troubleshoot", title: "Безпека та усунення проблем" },
    { key: "project", title: "Розробникам і правова інформація" },
  ],
};

// Built-in reference docs (for pages not covered by a single handbook chapter)
const BUILTIN_DOCS = {
  overview: {
    en: `# SlateOS Documentation

Everything you need to install, update, game, run Windows programs, and contribute to SlateOS 1.0 — written plainly, without filler.

## Start here

- **[Installing SlateOS](/en/docs/installing/)** — system requirements, making a bootable USB stick, and running Slate Setup.
- **[First steps](/en/docs/first-steps/)** — Start menu, File Explorer, Settings, Slate Store, and your optional Slate Account.
- **[Installing next to Windows](/en/docs/windows-alongside/)** — keep Windows on the same PC with a clean boot menu.

## Daily use

- **[Updates & channels](/en/docs/updates/)** — how background updates, "Update and restart", and Beta/Dev channels work.
- **[Windows programs](/en/docs/windows-programs/)** — Slate Store recipes, double-clicking \`.exe\` installers, and honest compatibility limits.
- **[Gaming & NVIDIA](/en/docs/gaming/)** — Steam, Game Mode, NVIDIA drivers, and what works with anti-cheat.
- **[Hyprland & customization](/en/docs/hyprland/)** — switch between the standard desktop and Hyprland, move the taskbar, or customize the lock screen.

## Hardware, security & help

- **[Hardware & older PCs](/en/docs/hardware/)** — minimum requirements (3 GB RAM, 64-bit dual-core, UEFI or legacy BIOS) and tested machines.
- **[Security & Secure Boot](/en/docs/security/)** — disk encryption, recovery keys, firewall, and privacy.
- **[What Slate does not do (yet)](/en/docs/not-in-slate/)** — honest gaps compared to Windows and what to use instead.
- **[FAQ](/en/docs/faq/)** — quick answers to the most common questions.
- **[Report a bug](/en/docs/report-a-bug/)** — how to collect logs and get help in Slate Community.

## Need a human?

Join **[Slate Community](https://community.slateinside.com)** and ask in \`#help\` (with Slate Assistant and community members), report issues in \`#bugs\`, or open a private ticket in \`#support\`.
`,
    uk: `# Документація SlateOS

Усе, що потрібно, щоб установити й оновлювати SlateOS 1.0, грати, запускати програми Windows і долучитися до проєкту, — простими словами й без зайвого.

## Почніть звідси

- **[Встановлення SlateOS](/uk/docs/installing/)** — системні вимоги, створення завантажувальної USB-флешки та робота з установником Slate.
- **[Перші кроки](/uk/docs/first-steps/)** — меню «Пуск», Файловий провідник, Параметри, Slate Store та необов'язковий обліковий запис Slate.
- **[Встановлення поруч із Windows](/uk/docs/windows-alongside/)** — збережіть Windows на тому самому ПК і вибирайте систему під час запуску.

## Щодня

- **[Оновлення та канали](/uk/docs/updates/)** — як працюють фонові оновлення, «Оновити та перезавантажити» й канали Beta та Dev.
- **[Програми Windows](/uk/docs/windows-programs/)** — програми зі Slate Store, запуск установників \`.exe\` подвійним клацанням і чесні межі сумісності.
- **[Ігри та NVIDIA](/uk/docs/gaming/)** — Steam, Ігровий режим, драйвери NVIDIA і що працює з античитами.
- **[Hyprland і персоналізація](/uk/docs/hyprland/)** — перемикайтеся між стандартним робочим столом і Hyprland, переміщуйте панель завдань або налаштуйте екран блокування.

## Обладнання, безпека та допомога

- **[Обладнання та старі ПК](/uk/docs/hardware/)** — мінімальні вимоги (3 ГБ пам'яті, 64-розрядний двоядерний процесор, UEFI або BIOS) і перевірені комп'ютери.
- **[Безпека та Secure Boot](/uk/docs/security/)** — шифрування диска, ключі відновлення та запуск системи.
- **[Чого Slate (поки що) не вміє](/uk/docs/not-in-slate/)** — чесно про відмінності від Windows і чим їх замінити.
- **[Поширені запитання](/uk/docs/faq/)** — короткі відповіді на найчастіші запитання.
- **[Повідомити про помилку](/uk/docs/report-a-bug/)** — що написати, щоб вам швидше допомогли.

## Потрібна допомога людини?

Приєднуйтеся до **[сервера Discord](https://www.slateinside.com/discord)**: ставте запитання в \`#help\` і повідомляйте про проблеми в \`#bugs\`.
`,
  },
  hardware: {
    en: `# Hardware Requirements & Older PCs

Check whether your PC is ready for SlateOS 1.0 before wiping a drive. You can also try Slate directly from the USB stick without installing anything.

## Minimum and recommended specs

| Component | Minimum | Recommended |
| --- | --- | --- |
| Processor | 64-bit dual-core Intel or AMD, 2008 or newer (Core 2 Duo) | 4 cores or more |
| Memory (RAM) | 3 GB | 8 GB or more |
| Storage | 25 GB free space, a hard disk works | 64 GB SSD or more |
| Firmware | UEFI or legacy BIOS | UEFI with Secure Boot |
| Graphics | Any Intel, AMD, or NVIDIA GPU supported by Mesa | Vulkan-capable GPU for gaming |

Tested by our community on a 2009 laptop (Core 2 Duo, 3 GB RAM, hard disk).

## Older PCs and 3 to 4 GB RAM machines

SlateOS 1.0 boots on both UEFI and legacy BIOS machines. A community member runs it on a 2009 LG Xnote R510 (Core 2 Duo P8400, 2.8 GB of usable memory, hard disk, Intel GMA 4500MHD): 785 MB of memory and 14% processor in use at the desktop. On a processor without SSE4.2 (such as the Core 2 Duo), setup says the processor is old without stopping: some apps and games need a newer one. On older 4 GB RAM laptops (including dual-core Celeron systems), Slate enables compressed memory (zram) automatically so browsing and light office work stay responsive.

If you have 3 or 4 GB of RAM:
- Keep browser tabs reasonable and avoid heavy video editors.
- Use the Slate Store for native Linux builds whenever one exists instead of running a Windows build.
- An SSD makes a larger difference than adding CPU speed on older laptops.

## Graphics cards

- **AMD and Intel:** open-source drivers are included out of the box. Nothing extra to install.
- **NVIDIA:** Slate detects supported NVIDIA GPUs and offers the signed proprietary driver during setup and in **Settings → System → Graphics**. Very old cards that are no longer supported by current NVIDIA driver branches fall back to the open-source driver.

## Wi-Fi, Bluetooth, and printers

Most Intel, AMD, and modern Realtek Wi-Fi/Bluetooth chips work right away. Network printers and scanners are discovered automatically in **Settings → Bluetooth & devices → Printers & scanners**.
`,
    uk: `# Вимоги до обладнання та старі ПК

Перш ніж стирати диск, перевірте, чи готовий ваш ПК до SlateOS 1.0.

## Мінімальні та рекомендовані характеристики

| Компонент | Мінімум | Рекомендовано |
| --- | --- | --- |
| Процесор | 64-розрядний двоядерний Intel або AMD, 2008 року або новіший (Core 2 Duo) | 4 ядра або більше |
| Пам'ять | 3 ГБ | 8 ГБ або більше |
| Диск | 25 ГБ вільного місця, жорсткий диск підходить | SSD на 64 ГБ або більше |
| Мікропрограма | UEFI або старіший BIOS | UEFI із Secure Boot |
| Графіка | Будь-яка відеокарта Intel, AMD або NVIDIA, яку підтримує Mesa | Відеокарта з підтримкою Vulkan для ігор |

Перевірено нашою спільнотою на ноутбуці 2009 року (Core 2 Duo, 3 ГБ пам'яті, жорсткий диск).

## Старі ПК і комп'ютери з 3–4 ГБ пам'яті

SlateOS 1.0 запускається на комп'ютерах як з UEFI, так і зі старішим BIOS. Учасник спільноти користується нею на LG Xnote R510 2009 року (Core 2 Duo P8400, 2,8 ГБ доступної пам'яті, жорсткий диск, Intel GMA 4500MHD): на робочому столі зайнято 785 МБ пам'яті та 14 % процесора. На процесорі без SSE4.2 (як-от Core 2 Duo) установник попереджає, що процесор старий, але не зупиняється: деяким програмам та іграм потрібен новіший. На старіших ноутбуках із 4 ГБ пам'яті (зокрема з двоядерним Celeron) Slate автоматично вмикає стиснену пам'ять (zram), щоб перегляд сайтів і проста офісна робота не гальмували.

Якщо у вас 3 або 4 ГБ пам'яті:
- Не тримайте відкритими забагато вкладок і уникайте важких відеоредакторів.
- Коли є рідна версія для Linux у Slate Store, вибирайте її, а не версію для Windows.
- На старих ноутбуках SSD дає більше, ніж швидший процесор.

## Відеокарти

- **AMD та Intel:** драйвери з відкритим кодом уже є в системі. Нічого встановлювати не треба.
- **NVIDIA:** Slate розпізнає підтримувані відеокарти NVIDIA та пропонує підписаний фірмовий драйвер під час встановлення і в **Параметри → Система → Графіка**. Дуже старі карти, які поточні драйвери NVIDIA вже не підтримують, працюють на драйвері з відкритим кодом.

## Wi-Fi, Bluetooth і принтери

Більшість чипів Wi-Fi та Bluetooth від Intel, AMD і сучасних Realtek працюють одразу. Мережеві принтери та сканери знаходяться автоматично в **Параметри → Bluetooth і пристрої → Принтери та сканери**.
`,
  },
  gaming: {
    en: `# Gaming & NVIDIA Drivers

SlateOS ships with a tuned kernel, Game Mode, and graphics drivers ready so you can launch Steam, Epic, GOG, or standalone PC games without hunting through terminal guides.

## What works well

- **Steam & Proton:** install Steam from the Slate Store, enable Steam Play in Steam settings, and most single-player and co-op Windows games launch straight from your library.
- **Game Mode:** turns on automatically for full-screen games (or toggle it in **Settings → Gaming → Game Mode**) to prioritize CPU scheduling and GPU clocks.
- **Controllers:** Xbox, PlayStation DualSense/DualShock, and generic USB/Bluetooth controllers work out of the box.

## NVIDIA drivers

During installation or in **Settings → System → Graphics**, Slate installs the signed NVIDIA driver compatible with Secure Boot. After a kernel update, Slate keeps the matching NVIDIA module aligned before you restart.

## Honest anti-cheat status

Some competitive multiplayer games require a Windows kernel-level anti-cheat driver that intentionally blocks Linux. Examples include **Valorant (Vanguard)**, **League of Legends**, and **Call of Duty** titles using Ricochet. **Fortnite** has no official Linux support: some players get it running, with no guarantee it keeps working.

No Linux distribution can override a publisher's server-side block. Before switching permanently, check your favorite multiplayer games on [ProtonDB](https://www.protondb.com/) and [Are We Anti-Cheat Yet](https://areweanticheatyet.com/). If you play those games daily, consider [installing Slate alongside Windows](/en/docs/windows-alongside/).
`,
    uk: `# Ігри та драйвери NVIDIA

У SlateOS уже є налаштоване ядро, Ігровий режим і графічні драйвери, тож Steam, Epic, GOG чи окремі ігри для ПК можна запускати без пошуку інструкцій для термінала.

## Що працює добре

- **Steam і Proton:** установіть Steam зі Slate Store, увімкніть Steam Play у налаштуваннях Steam, і більшість одиночних та кооперативних ігор Windows запускатимуться просто з бібліотеки.
- **Ігровий режим:** вмикається сам для ігор на весь екран (або вручну в **Параметри → Ігри → Ігровий режим**) і віддає грі перевагу в роботі процесора та відеокарти.
- **Контролери:** Xbox, PlayStation DualSense/DualShock і звичайні USB- та Bluetooth-контролери працюють одразу.

## Драйвери NVIDIA

Під час встановлення або в **Параметри → Система → Графіка** Slate встановлює підписаний драйвер NVIDIA, сумісний із Secure Boot. Після оновлення ядра Slate готує відповідний модуль NVIDIA ще до перезавантаження.

## Чесно про античити

Деякі змагальні мережеві ігри вимагають античита рівня ядра Windows, який навмисно блокує Linux. Це, наприклад, **Valorant (Vanguard)**, **League of Legends** та ігри **Call of Duty** з Ricochet. **Fortnite** офіційно не підтримує Linux: у деяких гравців вона запускається, але без гарантії, що так буде й далі.

Жоден дистрибутив Linux не може обійти блокування, яке видавець увімкнув на своїх серверах. Перш ніж переходити остаточно, перевірте свої улюблені мережеві ігри на [ProtonDB](https://www.protondb.com/) та [Are We Anti-Cheat Yet](https://areweanticheatyet.com/). Якщо ви граєте в них щодня, краще [встановіть Slate поруч із Windows](/uk/docs/windows-alongside/).
`,
  },
  faq: {
    en: `# Frequently Asked Questions

Straight answers to the questions people ask before installing SlateOS.

## Is SlateOS really free?

Yes. Downloading, installing, and updating SlateOS costs nothing. There are no ads, no paid tiers, and no forced subscriptions.

## Do I need a Slate Account?

No. You can install and use SlateOS completely offline without an account. A Slate Account is only needed if you want to join Slate Community, opt into Insider test channels, or sync profile badges.

## Will all my Windows apps work?

Not all of them. Browsers, Discord, Steam, OBS, Blender, VLC, VS Code, and thousands of apps have native Linux versions in the Slate Store, and many Windows \`.exe\` apps run through Slate's Windows compatibility layer. However, **Adobe Creative Cloud**, desktop **Office** suites, and kernel anti-cheat games do not run natively. Check [Windows programs](/en/docs/windows-programs/) and [Gaming](/en/docs/gaming/) before migrating.

## Can I keep Windows on the same computer?

Yes. Slate Setup supports side-by-side installation (dual-boot) so you can choose SlateOS or Windows each time you power on. Read [Installing next to Windows](/en/docs/windows-alongside/).

## How do updates work?

Open **Settings → Slate Update**. Regular app and security updates install quietly in the background. Larger system or kernel updates wait until you click **Update and restart**.

## Does Slate collect telemetry?

No personal telemetry, no ad IDs, and no usage tracking. Update checks only download signed package metadata from Slate mirrors. See our [Privacy policy](/en/privacy/).
`,
    uk: `# Поширені запитання

Прямі відповіді на запитання, які ставлять перед встановленням SlateOS.

## SlateOS справді безкоштовна?

Так. Завантаження, встановлення й оновлення SlateOS нічого не коштують. Немає ні реклами, ні платних версій, ні нав'язаних підписок.

## Чи потрібен обліковий запис Slate?

Ні. SlateOS можна встановити й користуватися нею повністю без інтернету та без облікового запису. Він потрібен, лише якщо ви хочете приєднатися до тестових каналів Slate Insider або синхронізувати налаштування.

## Чи працюватимуть усі мої програми Windows?

Не всі. Браузери, Discord, Steam, OBS, Blender, VLC, VS Code і тисячі інших програм мають рідні версії для Linux у Slate Store, а багато програм Windows (\`.exe\`) працюють через шар сумісності Slate. Але **Adobe Creative Cloud**, класичні програми **Office** та ігри з античитом рівня ядра не працюють. Перш ніж переходити, перегляньте сторінки [Програми Windows](/uk/docs/windows-programs/) та [Ігри](/uk/docs/gaming/).

## Чи можна залишити Windows на тому самому комп'ютері?

Так. Установник Slate вміє встановлювати систему поруч із Windows, тож під час кожного ввімкнення ви вибираєте SlateOS або Windows. Читайте [Встановлення поруч із Windows](/uk/docs/windows-alongside/).

## Як працюють оновлення?

Відкрийте **Параметри → Оновлення Slate**. Звичайні оновлення програм і безпеки встановлюються непомітно у фоні. Більші оновлення системи або ядра чекають, доки ви натиснете **Оновити та перезавантажити**.

## Чи збирає Slate телеметрію?

Жодної особистої телеметрії, рекламних ідентифікаторів чи стеження за використанням. Перевірка оновлень лише завантажує підписані відомості про пакети з дзеркал Slate. Докладніше в нашій [політиці конфіденційності (англійською)](/en/privacy/).
`,
  },
  legal: {
    en: `# Legal, Privacy & Licenses

SlateOS is an open-source project. All legal documents are written in plain language and kept public on the website.

## Documents

- **[Privacy Policy](/en/privacy/)** — what our website, accounts, and update servers store (and what they do not).
- **[Legal Notice](/en/legal/)** — project ownership, hosting, and contact details.
- **[Open-Source Licenses](/en/licenses/)** — GPL, MIT, Apache, and third-party notices for Slate packages.
- **[Source Code](/en/source/)** — every public repository on GitHub and project mirrors.

> Note: our legal pages are written by the Slate team in plain words; they have not been reviewed by a lawyer.
`,
    uk: `# Правова інформація, конфіденційність і ліцензії

SlateOS — проєкт із відкритим кодом. Усі правові документи написані простими словами й доступні на сайті. Політика конфіденційності та правова інформація є англійською та французькою.

## Документи

- **[Політика конфіденційності (англійською)](/en/privacy/)** — що зберігають наш сайт, облікові записи та сервери оновлень (і чого вони не зберігають).
- **[Правова інформація (англійською)](/en/legal/)** — кому належить проєкт, де він розміщений і як з нами зв'язатися.
- **[Ліцензії відкритого коду](/uk/licenses/)** — GPL, MIT, Apache та згадки сторонніх авторів для пакетів Slate.
- **[Вихідний код](/uk/source/)** — усі відкриті репозиторії на GitHub і дзеркала проєкту.

> Примітка: наші правові сторінки написала команда Slate простими словами; юрист їх не перевіряв.
`,
  },
};

// In order. Both languages use the same address and the same handbook file name.
const MANIFEST = [
  { slug: "overview", section: "start", builtin: "overview" },
  { slug: "installing", section: "start", file: "01-installing.md" },
  { slug: "first-steps", section: "start", file: "02-first-steps.md" },
  { slug: "windows-alongside", section: "start", file: "09-windows-alongside.md" },

  { slug: "updates", section: "using", file: "03-updates.md" },
  { slug: "windows-programs", section: "using", file: "04-windows-programs.md" },
  { slug: "gaming", section: "using", builtin: "gaming" },
  { slug: "hyprland", section: "using", file: "12-hyprland.md" },

  { slug: "hardware", section: "hardware", builtin: "hardware" },
  { slug: "chromebooks", section: "hardware", file: "11-chromebooks.md" },
  { slug: "not-in-slate", section: "hardware", file: "08-not-in-slate.md" },

  { slug: "security", section: "troubleshoot", file: "05-security.md" },
  { slug: "report-a-bug", section: "troubleshoot", file: "06-report-a-bug.md" },
  { slug: "faq", section: "troubleshoot", builtin: "faq" },

  { slug: "for-developers", section: "project", file: "10-for-developers.md" },
  { slug: "legal", section: "project", builtin: "legal" },
];

async function loadDoc(entry, locale) {
  let raw;
  let editUrl;
  if (entry.builtin) {
    raw = BUILTIN_DOCS[entry.builtin][locale];
    editUrl = "https://github.com/Slate-Inside/website";
  } else {
    const rel = `${locale}/${entry.file}`;
    const full = path.join(HANDBOOK_DIR, rel);
    if (!existsSync(full)) {
      throw new Error(`Missing handbook file: ${full}`);
    }
    raw = (await readFile(full, "utf8"))
      // a link to another chapter becomes a link to its page here
      .replace(/\[([^\]]+)\]\((\d\d-[\w-]+\.md)\)/g, (_, label, file) => {
        const target = MANIFEST.find((page) => page.file === file);
        return target ? `[${label}](/${locale}/docs/${target.slug}/)` : label;
      });
    editUrl = `https://github.com/Slate-Inside/handbook/edit/main/${rel}`;
  }
  const clean = sanitizeSlateText(raw, locale);
  const parsed = markdownToHtml(clean);

  // Verify zero forbidden words, hollow marketing words, or emojis
  const checkText = parsed.searchText.replace(ALLOWED_PHRASES, "");
  const badNames = [...checkText.matchAll(FORBIDDEN_NAMES)].map((m) => m[0]);
  const badCaps = [...checkText.matchAll(FORBIDDEN_CAPS)].map((m) => m[0]);
  const badHollow = [...checkText.matchAll(HOLLOW_WORDS)].map((m) => m[0]);
  const badEmoji = [...checkText.matchAll(EMOJI_RE)].map((m) => m[0]);
  if (badNames.length || badCaps.length || badHollow.length || badEmoji.length) {
    console.warn(`WARN [${locale}/${entry.slug}]:`, {
      badNames: [...new Set(badNames)],
      badCaps: [...new Set(badCaps)],
      badHollow: [...new Set(badHollow)],
      badEmoji: [...new Set(badEmoji)],
    });
  }

  return {
    key: entry.slug,
    slug: entry.slug,
    twinSlug: entry.slug,
    section: entry.section,
    title: parsed.title || entry.slug,
    description: parsed.description,
    editUrl,
    headings: parsed.headings,
    html: parsed.html,
    searchText: parsed.searchText,
  };
}

const only = process.argv[2];
if (only && !["en", "uk"].includes(only)) throw new Error("Usage: build-docs.mjs [en|uk]");
const pages = only ? JSON.parse(await readFile(OUT_FILE, "utf8")).pages : {};
for (const locale of only ? [only] : ["en", "uk"]) {
  pages[locale] = await Promise.all(MANIFEST.map((entry) => loadDoc(entry, locale)));
}

await writeFile(OUT_FILE, JSON.stringify({ sections: SECTIONS, pages: { en: pages.en, uk: pages.uk } }, null, 2) + "\n", "utf8");
console.log(`Wrote ${pages.en.length} EN + ${pages.uk.length} UK docs to ${OUT_FILE}`);
