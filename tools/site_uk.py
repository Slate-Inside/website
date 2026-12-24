#!/usr/bin/env python3
"""The Ukrainian pages: site/en/... in Ukrainian, written to site/uk/...

Ukrainian replaced French on the site on December 24, 2026. Each page is the
English page with its text looked up in tools/uk.json (English text -> Ukrainian
text), so the two languages always have the same layout, links and downloads.
Text that is not in uk.json stops the build: add it there.

    python3 tools/site_uk.py --missing    lists the text without a translation

The legal documents are not translated: they stay as they were, in English and
French, and the Ukrainian pages link to the English ones."""

import html
import json
import os
import re
import sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
CATALOG = os.path.join(TOOLS, "uk.json")
SITE = "https://www.slateinside.com"
# English address -> French address, both left as they are
LEGAL = {"/en/privacy/": "/confidentialite/", "/en/terms/": "/conditions/",
         "/en/cookies/": "/temoins/", "/en/beta-terms/": "/conditions-beta/",
         "/en/legal/": "/mentions-legales/"}
# drawn by site-v2 itself, in src/content (home, team): no copy here
NATIVE = {"/en/", "/en/team/"}
INLINE = {"a", "abbr", "b", "br", "code", "em", "i", "kbd", "small", "strong", "sub", "sup", "time", "wbr"}
ATTRS = ("aria-label", "alt", "placeholder", "title", r"data-[a-z-]+")
NOT_FOUND = {"h1": {"uk": "Сторінку не знайдено"},
             "text": {"uk": "Цієї сторінки не існує або її перенесено. Почніть звідси:"}}
NAMES = {"home": "Головна", "desktop": "Робочий стіл", "windows": "Програми Windows",
         "questions": "Запитання"}
TOKEN = re.compile(r"(<!--.*?-->|<(?:script|style|svg)\b.*?</(?:script|style|svg)>|<[^>]+>)", re.S)
WORD = re.compile(r"[A-Za-z]{2}")


def key(text):
    return re.sub(r"\s+", " ", text).strip()


def tag_name(token):
    m = re.match(r"</?([a-zA-Z0-9]+)", token)
    return m.group(1).lower() if m else ""


def bare(run):
    """The run with each tag cut down to its name and number, so that an
    address or a class never has to be copied into the translations."""
    tags = []

    def cut(m):
        token = m.group(0)
        if token.startswith("</"):
            return f"</{tag_name(token)}>"
        tags.append(token)
        return f"<{tag_name(token) if tag_name(token) != 'svg' else 'svg'}{len(tags)}>"
    return key(TOKEN.sub(cut, run)), tags


def dress(text, tags):
    return re.sub(r"<([a-z]+)(\d+)>", lambda m: tags[int(m.group(2)) - 1], text)


class Pages:
    def __init__(self, catalog):
        self.catalog, self.missing = catalog, {}

    def look(self, text, page):
        k = key(text)
        if not WORD.search(re.sub(r"<[^>]*>", "", k)):
            return text
        if k in self.catalog:
            if not self.catalog[k]:
                return text
            head, tail = re.match(r"\s*", text).group(0), re.search(r"\s*$", text).group(0)
            return head + self.catalog[k] + tail
        self.missing.setdefault(k, page)
        return text

    def attributes(self, token, page):
        def one(m):
            value = html.unescape(m.group(2))
            # data-kind="beta" is for the scripts, data-none="Not connected yet." for people
            if m.group(1).startswith("data-") and (" " not in value or value.startswith("/")):
                return m.group(0)
            return f'{m.group(1)}="{html.escape(self.look(value, page), quote=True)}"'
        return re.sub(r'(?<=\s)(%s)="([^"]*)"' % "|".join(ATTRS), one, token)

    def body(self, text, page):
        out, run = [], []

        def flush():
            if not run:
                return
            # tags at the ends that hold no text are layout, not language
            head, tail = [], []
            while run and (run[0].startswith("<") and (tag_name(run[0]) == "svg" or run[0].startswith("</")) or not run[0].strip()):
                head.append(run.pop(0))
            while run and (run[-1].startswith("<") and tag_name(run[-1]) == "svg" or not run[-1].strip()):
                tail.insert(0, run.pop())
            joined = "".join(run)
            if joined:
                short, tags = bare(joined)
                lead, trail = re.match(r"\s*", joined).group(0), re.search(r"\s*$", joined).group(0)
                if self.catalog.get(key(short)) != "":  # "": the same in Ukrainian, kept to the last space
                    joined = lead + dress(self.look(short, page), tags) + trail
            out.append("".join(head) + joined + "".join(tail))
            run.clear()
        for token in TOKEN.split(text):
            if not token:
                continue
            if token.startswith("<") and tag_name(token) not in INLINE | {"svg"}:
                flush()
                out.append(self.attributes(token, page) if not token.startswith(("<!--", "<script", "<style")) else token)
            else:
                run.append(self.attributes(token, page) if token.startswith("<") and tag_name(token) != "svg" else token)
        flush()
        return "".join(out)

    def data(self, text, page):
        """schema.org data: the same words as on the page."""
        def walk(v, k=None):
            if isinstance(v, dict):
                return {a: walk(b, a) for a, b in v.items()}
            if isinstance(v, list):
                return [walk(b, k) for b in v]
            if isinstance(v, str) and k in ("name", "headline", "description", "text", "alternateName", "caption"):
                return dress(*(lambda s, t: (self.look(s, page), t))(*bare(v)))
            if isinstance(v, str):
                return links(v)
            return v
        d = walk(json.loads(text))

        def lang(v):
            if isinstance(v, dict):
                return {a: ("uk" if a == "inLanguage" and b == "en" else lang(b)) for a, b in v.items()}
            return [lang(b) for b in v] if isinstance(v, list) else v
        return json.dumps(lang(d), ensure_ascii=False, indent=1)

    def page(self, text, path):
        uk = to_uk(path)
        text = re.sub(r"<title>(.*?)</title>", lambda m: f"<title>{self.look(m.group(1), path)}</title>", text, count=1)
        text = re.sub(r'(<meta (?:name="(?:description|twitter:title|twitter:description)"|property="og:(?:title|description|image:alt)") content=")([^"]*)(")',
                      lambda m: m.group(1) + html.escape(self.look(html.unescape(m.group(2)), path), quote=True) + m.group(3), text)
        text = re.sub(r'(<script type="application/ld\+json">)(.*?)(</script>)',
                      lambda m: m.group(1) + "\n" + self.data(m.group(2), path) + "\n" + m.group(3), text, flags=re.S)
        # the button back to English goes in last: its words and address stay English
        text = switch(text, "uk", "#")
        text = re.sub(r"<body\b.*?</body>", lambda m: links(self.body(m.group(0), path)), text, count=1, flags=re.S)
        text = switch(text, "en", path)
        text = text.replace('<html lang="en"', '<html lang="uk"', 1)
        text = text.replace('content="en_CA"', 'content="uk_UA"').replace('content="en_GB"', 'content="uk_UA"')
        text = text.replace(f'rel="canonical" href="{SITE}{path}"', f'rel="canonical" href="{SITE}{uk}"')
        text = text.replace(f'property="og:url" content="{SITE}{path}"', f'property="og:url" content="{SITE}{uk}"')
        return text


def to_uk(path):
    return "/uk/" + path[len("/en/"):]


def links(text):
    """/en/... addresses become /uk/..., except the legal documents. "return="
    is where a sign-in from a form comes back to."""
    def one(m):
        path = m.group(2)
        bare_path = re.match(r"/en/[^\"#?&\s<]*", path).group(0)
        return m.group(0) if bare_path in LEGAL else m.group(1) + to_uk(path)
    return re.sub(r'(["\s]|return=|%s)(/en/[^"\s<]*)' % re.escape(SITE), one, text)


def chooser():
    """slateinside.com/ itself: on to Ukrainian or English, by the language
    picked last time, else by the browser. Without scripts: English."""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SlateOS</title>
<meta name="description" content="SlateOS: a free Linux desktop for your PC. Безкоштовний робочий стіл Linux для вашого ПК.">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#131414">
<link rel="canonical" href="{SITE}/en/">
<link rel="alternate" hreflang="en" href="{SITE}/en/">
<link rel="alternate" hreflang="uk" href="{SITE}/uk/">
<link rel="alternate" hreflang="x-default" href="{SITE}/en/">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<script>
(function () {{
  var lang = null;
  try {{ lang = localStorage.getItem("slate-lang"); }} catch (e) {{ /* storage off */ }}
  if (lang !== "en" && lang !== "uk") {{
    lang = "en";
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {{
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (code === "en" || code === "uk") {{ lang = code; break; }}
    }}
  }}
  location.replace("/" + lang + "/" + location.search + location.hash);
}})();
</script>
<noscript><meta http-equiv="refresh" content="0; url=/en/"></noscript>
<style>body{{margin:0;min-height:100vh;display:grid;place-content:center;gap:1rem;text-align:center;background:#131414;color:#f0f1f1;font:1.1rem system-ui,sans-serif}}a{{color:inherit}}</style>
</head>
<body>
<p><a href="/en/" lang="en" hreflang="en">English</a></p>
<p><a href="/uk/" lang="uk" hreflang="uk">Українська</a></p>
</body>
</html>
"""


def switch(text, lang, target):
    """The language button of the top bar: to the other language of the page."""
    name, label = {"uk": ("Українська", "Читати цю сторінку українською"),
                   "en": ("English", "Read this page in English")}[lang]
    return re.sub(r'<a class="lang-switch" .*?</a>', lambda m: re.sub(
        r"<span>[^<]*</span></a>$", f"<span>{name}</span></a>",
        re.sub(r'^<a [^>]*>', f'<a class="lang-switch" href="{target}" hreflang="{lang}" lang="{lang}"\n'
               f'   data-set-lang="{lang}" aria-label="{label}">', m.group(0))), text, count=1, flags=re.S)


def alternates(text, path):
    """The language pairs in <head>: English and Ukrainian, or English and
    French for the legal documents, which are not touched."""
    if path in LEGAL:
        return text
    pair = (f'<link rel="alternate" hreflang="en" href="{SITE}{path}">\n'
            f'<link rel="alternate" hreflang="uk" href="{SITE}{to_uk(path)}">\n'
            f'<link rel="alternate" hreflang="x-default" href="{SITE}{path}">')
    text = switch(text, "uk", to_uk(path))
    return re.sub(r'<link rel="alternate" hreflang="[^"]*"[^>]*>(?:\n<link rel="alternate" hreflang="[^"]*"[^>]*>)*', pair, text, count=1)


def english_pages(root):
    for folder, _, names in sorted(os.walk(os.path.join(root, "en"))):
        if "index.html" in names:
            rel = os.path.relpath(folder, root).replace(os.sep, "/")
            yield f"/{rel}/", os.path.join(folder, "index.html")


def build(root):
    with open(CATALOG, encoding="utf-8") as f:
        pages = Pages(json.load(f))
    done = {}
    for path, file in english_pages(root):
        with open(file, encoding="utf-8") as f:
            text = alternates(f.read(), path)
        if path in NATIVE:
            done[path] = (file, text, None)
        elif path not in LEGAL:
            done[path] = (file, text, pages.page(text, path))
    if pages.missing:
        listed = "\n".join(f"  {p}: {k[:110]}" for k, p in list(pages.missing.items())[:20])
        raise SystemExit(f"tools/uk.json: {len(pages.missing)} texts have no Ukrainian translation:\n{listed}")
    for path, (file, english, ukrainian) in done.items():
        with open(file, "w", encoding="utf-8") as f:
            f.write(english)
        if ukrainian is None:
            continue
        target = os.path.join(root, to_uk(path).lstrip("/"), "index.html")
        os.makedirs(os.path.dirname(target), exist_ok=True)
        with open(target, "w", encoding="utf-8") as f:
            f.write(ukrainian)


def missing(root):
    catalog = json.load(open(CATALOG, encoding="utf-8")) if os.path.exists(CATALOG) else {}
    pages = Pages(catalog)
    for path, file in english_pages(root):
        if path not in LEGAL and path not in NATIVE:
            pages.page(open(file, encoding="utf-8").read(), path)
    return pages.missing


if __name__ == "__main__":
    if sys.argv[1:] == ["--missing"]:
        print(json.dumps(missing(os.path.join(TOOLS, "..", "site")), ensure_ascii=False, indent=1))
    else:
        raise SystemExit(__doc__)
