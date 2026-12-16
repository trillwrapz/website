#!/usr/bin/env python3
"""Builds the Trill Wrapz blog from _blog/posts.json + _blog/posts/<slug>.html.
Run from the site root:  python3 _blog/build.py
Writes blog/index.html, blog/<slug>.html, sitemap.xml, robots.txt.
Header, footer and cache version are copied from terms.html, so the blog always matches the site."""
import json, re, html, os, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://trillwrapz.com"
P = lambda *a: os.path.join(ROOT, *a)
terms = open(P("terms.html"), encoding="utf-8").read()
VER = re.search(r'styles\.css\?v=([\w-]+)', terms).group(1)
def up(s):  # make root-relative links work from /blog/
    s = re.sub(r'(href|src)="(?!https?:|tel:|mailto:|#|/|\.\./)([^"]+)"', r'\1="../\2"', s)
    return s
HDR = up(re.search(r'<!--H-->.*?<!--/H-->', terms, re.S).group(0))
FTR = up(re.search(r'<footer>.*?<!--/F-->', terms, re.S).group(0))
GA = re.search(r'<!-- Google tag.*?</script>\s*<script>.*?</script>', terms, re.S).group(0)
posts = json.load(open(P("_blog", "posts.json"), encoding="utf-8"))
from zoneinfo import ZoneInfo
TODAY = os.environ.get("BLOG_TODAY") or datetime.datetime.now(ZoneInfo("America/Chicago")).date().isoformat()
queued = [p for p in posts if p["date"] > TODAY]
posts = [p for p in posts if p["date"] <= TODAY]  # posts dated in the future stay hidden until their day
posts.sort(key=lambda p: p["date"], reverse=True)
def nice(d): return datetime.date.fromisoformat(d).strftime("%B %-d, %Y")
def head(title, desc, url, img, extra=""):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
{GA}
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:image" content="{SITE}/{img}">
<meta property="og:url" content="{url}">
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/favicon.png">
<link rel="apple-touch-icon" href="../assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:ital,wght@1,800&family=Saira:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../styles.css?v={VER}">
{extra}
</head>
<body>
'''
def tail(): return f'\n{FTR}\n<script src="../app.js?v={VER}"></script>\n</body>\n</html>\n'
CTA = '''<aside class="blog-cta"><h3>Want an exact price for <span class="pink">your</span> vehicle?</h3>
<p>Send the quote form with your year, make and model. We'll text you back with a real number, not a range.</p>
<div class="row"><a class="btn p" href="../index.html#quote">Get my free quote</a><a class="btn o" href="tel:+17373733409">Call or text 737-373-3409</a></div></aside>'''
os.makedirs(P("blog"), exist_ok=True)
for i, p in enumerate(posts):
    url = f"{SITE}/blog/{p['slug']}.html"
    body = open(P("_blog", "posts", p["slug"] + ".html"), encoding="utf-8").read()
    body = body.replace("{{CTA}}", CTA)
    faq = p.get("faq", [])
    ld = [{"@context": "https://schema.org", "@type": "BlogPosting", "headline": p["title"], "description": p["description"],
           "image": f"{SITE}/{p['image']}", "datePublished": p["date"], "dateModified": p.get("updated", p["date"]),
           "author": {"@type": "Organization", "name": "Trill Wrapz", "url": SITE},
           "publisher": {"@type": "Organization", "name": "Trill Wrapz", "logo": {"@type": "ImageObject", "url": f"{SITE}/assets/logo.webp"}},
           "mainEntityOfPage": url},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
              {"@type": "ListItem", "position": 2, "name": "Blog", "item": SITE + "/blog/"},
              {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]}]
    if faq:
        ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]})
    extra = "".join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>\n' for x in ld)
    faq_html = ""
    if faq:
        faq_html = '<h2 id="faq">Frequently asked questions</h2>\n' + "\n".join(
            f"<details><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>" for q, a in faq)
    others = [o for o in posts if o["slug"] != p["slug"]][:3]
    more = ""
    if others:
        more = '<h2>Keep reading</h2><ul class="blog-more">' + "".join(
            f'<li><a href="{o["slug"]}.html">{html.escape(o["title"])}</a></li>' for o in others) + "</ul>"
    page = head(p["title"] + " | Trill Wrapz", p["description"], url, p["image"], extra) + HDR + f'''
<main class="legal blog-post">
<p class="small crumbs"><a href="../index.html">Home</a> / <a href="index.html">Blog</a></p>
<h1>{p["h1"]}</h1>
<p class="small">By the Trill Wrapz team · {nice(p["date"])} · {p.get("read","5")} min read</p>
<img class="blog-hero" src="../{p["image"]}" alt="{html.escape(p["image_alt"])}" loading="eager">
{body}
{faq_html}
{CTA}
{more}
</main>
''' + tail()
    open(P("blog", p["slug"] + ".html"), "w", encoding="utf-8").write(page)
cards = "\n".join(f'''<a class="blog-card" href="{p["slug"]}.html"><img src="../{p["image"]}" alt="{html.escape(p["image_alt"])}" loading="lazy"><div><span class="small">{nice(p["date"])}</span><h2>{html.escape(p["title"])}</h2><p>{html.escape(p["description"])}</p><b class="pink">Read more →</b></div></a>''' for p in posts)
idx = head("Wrap, Tint, PPF and Ceramic Coating Blog | Trill Wrapz San Antonio",
           "Straight answers from a San Antonio wrap shop: wrap prices, ceramic tint, PPF, ceramic coating, Texas tint laws and how to care for your vehicle.",
           SITE + "/blog/", "assets/work/c7-storefront.webp") + HDR + f'''
<main class="legal blog-index">
<h1>The Trill Wrapz <span class="pink">blog</span></h1>
<p>Straight answers about wraps, ceramic tint, PPF and ceramic coating from our shop in Live Oak, San Antonio.</p>
<div class="blog-grid">
{cards}
</div>
{CTA}
</main>
''' + tail()
open(P("blog", "index.html"), "w", encoding="utf-8").write(idx)
today = TODAY
urls = [("", "weekly", "1.0"), ("fleet.html", "monthly", "0.8"), ("shop.html", "monthly", "0.7"), ("blog/", "weekly", "0.8"),
        ("terms.html", "yearly", "0.2"), ("privacy.html", "yearly", "0.2")] + [(f"blog/{p['slug']}.html", "monthly", "0.7") for p in posts]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(
    f"  <url><loc>{SITE}/{u}</loc><lastmod>{today}</lastmod><changefreq>{c}</changefreq><priority>{pr}</priority></url>\n" for u, c, pr in urls) + "</urlset>\n"
open(P("sitemap.xml"), "w").write(sm)
open(P("robots.txt"), "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
print("built", len(posts), "posts, version", VER, "| queued:", ", ".join(q["date"]+" "+q["slug"] for q in sorted(queued, key=lambda q: q["date"])) or "none")
