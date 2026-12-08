"""

Génère les pages du site dans chaque langue à partir de :

  - index.html : modèle (et page française)

  - i18n.js    : toutes les traductions

 

Utilisation :  python build.py

 

Produit : index.html (fr), en/index.html, es/index.html, de/index.html, it/index.html,

          sitemap.xml et robots.txt.

Le script peut être relancé autant de fois que nécessaire.

"""

import html

import json

import re

from pathlib import Path

 

# ------------------------------------------------------------------

# À MODIFIER quand l'adresse définitive du site sera connue

# (avec le "/" final). Relancez ensuite : python build.py

SITE_URL = "https://rosewax.fr/"

# ------------------------------------------------------------------

 

DEFAULT = "fr"

LANGS = {

    # code : (nom affiché, locale Open Graph)

    "fr": ("Français", "fr_FR"),

    "en": ("English", "en_US"),

    "es": ("Español", "es_ES"),

    "de": ("Deutsch", "de_DE"),

    "it": ("Italiano", "it_IT"),

}

VERSION = "3.1.0"

REPO = "https://github.com/Yma061/Rosewax"

 

ROOT = Path(__file__).parent

 

def load_translations():

    src = (ROOT / "i18n.js").read_text(encoding="utf-8")

    body = src[src.index("{"): src.rindex("}") + 1]

    body = re.sub(r"^(\s*)(\w+): \{", r'\1"\2": {', body, flags=re.M)  # clés de langue entre guillemets

    data = json.loads(body)

    ref = set(data[DEFAULT])

    for lang in LANGS:

        missing = ref - set(data.get(lang, {}))

        if missing:

            raise SystemExit(f"Traductions manquantes en '{lang}' : {sorted(missing)}")

    return data

 

def page_url(lang):

    return SITE_URL if lang == DEFAULT else f"{SITE_URL}{lang}/"

 

def rel_href(from_lang, to_lang):

    """Lien relatif d'une page de langue vers une autre."""

    up = "" if from_lang == DEFAULT else "../"

    return up if to_lang == DEFAULT else f"{up}{to_lang}/"

 

def find_close(s, tag, pos):

    """Position de la balise fermante correspondant à <tag> ouverte avant pos."""

    depth = 1

    for m in re.compile(rf"<(/?){tag}\b[^>]*>", re.I).finditer(s, pos):

        depth += -1 if m.group(1) else 1

        if depth == 0:

            return m.start(), m.end()

    raise ValueError(f"Balise </{tag}> introuvable")

 

def set_attr(tag_html, name, value):

    value = html.escape(value, quote=True)

    pat = re.compile(rf'(\s{re.escape(name)}=")[^"]*(")')

    if pat.search(tag_html):

        return pat.sub(lambda m: m.group(1) + value + m.group(2), tag_html, count=1)

    return tag_html[:-1] + f' {name}="{value}">'

 

def translate_body(s, t):

    # Contenu des éléments marqués data-i18n

    open_re = re.compile(r'<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>')

    pos = 0

    while (m := open_re.search(s, pos)):

        tag, key = m.group(1), m.group(2)

        c_start, _ = find_close(s, tag, m.end())

        s = s[:m.end()] + t[key] + s[c_start:]

        pos = m.end() + len(t[key])

 

    # Attributs : data-i18n-aria="clé" et data-i18n-attr="attr:clé,attr:clé"

    def fix_tag(m):

        tag_html = m.group(0)

        a = re.search(r'data-i18n-aria="([^"]+)"', tag_html)

        if a:

            tag_html = set_attr(tag_html, "aria-label", t[a.group(1)])

        a = re.search(r'data-i18n-attr="([^"]+)"', tag_html)

        if a:

            for pair in a.group(1).split(","):

                attr, key = pair.split(":")

                tag_html = set_attr(tag_html, attr.strip(), t[key.strip()])

        return tag_html

    s = re.sub(r'<\w+\b[^>]*data-i18n-(?:aria|attr)="[^"]+"[^>]*>', fix_tag, s)

 

    # Mention « nouvel onglet » pour les lecteurs d'écran

    s = re.sub(r'<span class="sr-only newtab-hint">.*?</span>', "", s)

    s = re.sub(r'(<a\b[^>]*target="_blank"[^>]*>)(.*?)(</a>)',

               lambda m: f'{m.group(1)}{m.group(2)}<span class="sr-only newtab-hint"> {t["a11y.newtab"]}</span>{m.group(3)}',

               s, flags=re.S)

    return s

 

def lang_switch(s, lang):

    opts = "\n".join(

        f'            <option value="{code}" lang="{code}" data-href="{rel_href(lang, code)}"'

        f'{" selected" if code == lang else ""}>{name}</option>'

        for code, (name, _) in LANGS.items())

    s = re.sub(r'(<select id="lang-select">).*?(\s*</select>)', lambda m: f"{m.group(1)}\n{opts}{m.group(2)}", s, flags=re.S)

    s = re.sub(r'(<span class="lang-code" aria-hidden="true">)[^<]*', lambda m: m.group(1) + lang.upper(), s)

    return s

 

def seo_block(lang, t):

    e = lambda v: html.escape(v, quote=True)

    url = page_url(lang)

    lines = [

        f'<title>{e(t["meta.title"])}</title>',

        f'<meta name="description" content="{e(t["meta.desc"])}">',

        f'<link rel="canonical" href="{url}">',

    ]

    lines += [f'<link rel="alternate" hreflang="{code}" href="{page_url(code)}">' for code in LANGS]

    lines.append(f'<link rel="alternate" hreflang="x-default" href="{page_url(DEFAULT)}">')

    lines += [

        '<meta property="og:type" content="website">',

        '<meta property="og:site_name" content="Rosewax">',

        f'<meta property="og:title" content="{e(t["meta.title"])}">',

        f'<meta property="og:description" content="{e(t["meta.desc"])}">',

        f'<meta property="og:url" content="{url}">',

        f'<meta property="og:locale" content="{LANGS[lang][1]}">',

    ]

    lines += [f'<meta property="og:locale:alternate" content="{loc}">' for code, (_, loc) in LANGS.items() if code != lang]

    lines += [

        f'<meta property="og:image" content="{SITE_URL}img/apercu.png">',

        '<meta property="og:image:width" content="1200">',

        '<meta property="og:image:height" content="630">',

        '<meta property="og:image:alt" content="Rosewax">',

        '<meta name="twitter:card" content="summary_large_image">',

        f'<meta name="twitter:image" content="{SITE_URL}img/apercu.png">',

    ]

    ld = {

        "@context": "https://schema.org",

        "@type": "SoftwareApplication",

        "name": "Rosewax",

        "description": t["meta.desc"],

        "url": url,

        "inLanguage": lang,

        "applicationCategory": "MultimediaApplication",

        "operatingSystem": "Windows 10, Windows 11, Android 8.0+",

        "softwareVersion": VERSION,

        "downloadUrl": f"{REPO}/releases",

        "isAccessibleForFree": True,

        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"},

        "sameAs": REPO,

    }

    lines.append('<script type="application/ld+json">\n' + json.dumps(ld, ensure_ascii=False, indent=2) + "\n  </script>")

    if lang == DEFAULT:

        # Page française : renvoie vers la langue choisie précédemment par le visiteur (ou ?lang=xx des anciens liens).

        # Les robots n'ont ni mémoire ni ?lang, ils voient donc toujours le français.

        codes = json.dumps([c for c in LANGS if c != DEFAULT])

        lines.append(

            "<script>(function(){try{var q=new URLSearchParams(location.search).get('lang'),"

            "l=q||localStorage.getItem('lang');"

            f"if({codes}.indexOf(l)>-1)location.replace(l+'/'+(location.protocol==='file:'?'index.html':'')+location.hash);"

            "}catch(e){}})();</script>")

    return "\n  ".join(lines)

 

def build_page(template, lang, t):

    s = template

    s = re.sub(r'<html lang="[^"]*"', f'<html lang="{lang}"', s, count=1)

    s = re.sub(r"(<!-- SEO:debut[^>]*-->).*?(\s*<!-- SEO:fin -->)",

               lambda m: f"{m.group(1)}\n  {seo_block(lang, t)}{m.group(2)}", s, count=1, flags=re.S)

    s = translate_body(s, t)

    s = lang_switch(s, lang)

    if lang != DEFAULT:

        s = s.replace('href="style.css"', 'href="../style.css"')
        # Captures d'écran : les pages traduites sont un dossier plus bas.
        s = s.replace('src="captures/', 'src="../captures/')

        # Logo, favicon : même chose pour le dossier img/.

        s = s.replace('="img/', '="../img/')

        s = s.replace('="fonts/', '="../fonts/')

    return s

 

def main():

    data = load_translations()

    tpl_path = ROOT / "index.html"

    template = tpl_path.read_text(encoding="utf-8")

    newline = "\r\n" if "\r\n" in template else "\n"

    template = template.replace("\r\n", "\n")

    if "<!-- SEO:fin -->" not in template:

        raise SystemExit("Marqueurs SEO absents de index.html")

 

    for lang in LANGS:

        out = build_page(template, lang, data[lang])

        path = tpl_path if lang == DEFAULT else ROOT / lang / "index.html"

        path.parent.mkdir(exist_ok=True)

        path.write_text(out.replace("\n", newline), encoding="utf-8", newline="")

        print("écrit :", path.relative_to(ROOT))

 

    # sitemap.xml avec les variantes de langue

    urls = []

    for lang in LANGS:

        alts = "".join(f'\n    <xhtml:link rel="alternate" hreflang="{c}" href="{page_url(c)}"/>' for c in LANGS)

        alts += f'\n    <xhtml:link rel="alternate" hreflang="x-default" href="{page_url(DEFAULT)}"/>'

        urls.append(f"  <url>\n    <loc>{page_url(lang)}</loc>{alts}\n  </url>")

    (ROOT / "sitemap.xml").write_text(

        '<?xml version="1.0" encoding="UTF-8"?>\n'

        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'

        + "\n".join(urls) + "\n</urlset>\n", encoding="utf-8")

    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}sitemap.xml\n", encoding="utf-8")

    print("écrit : sitemap.xml, robots.txt")

 

    if "example.com" in SITE_URL:

        print("\n/!\\ SITE_URL est encore provisoire (example.com) : modifiez-la dans build.py avant la mise en ligne.")

 

if __name__ == "__main__":

    main()