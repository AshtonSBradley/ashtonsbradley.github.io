"""Check a local Jekyll build, including the scripts covered by vercel.json."""

import json
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "_site"
RULES = json.loads((ROOT / "vercel.json").read_text())["headers"]
POLICIES = {
    rule["source"]: header["value"]
    for rule in RULES for header in rule["headers"]
    if header["key"].lower() == "content-security-policy"
}
errors = []


class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.name = file.relative_to(SITE).as_posix()
        self.ids = set()
        self.links = []
        self.feed(file.read_text(encoding="utf-8"))
        self.close()

    def check(self, valid, message):
        if not valid:
            errors.append(f"{self.name}: {message}")

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.check(attrs["id"] not in self.ids, f"duplicate id {attrs['id']}")
            self.ids.add(attrs["id"])
        for key in ("src", "href"):
            if key in attrs:
                self.links.append(attrs[key] or "")
        self.check(not any(k.startswith("on") for k in attrs), "inline event handler")
        if tag == "script":
            src = attrs.get("src")
            self.check(src, "unexpected inline script")
            if src and urlsplit(src).netloc:
                if src.startswith("https://www.googletagmanager.com/gtag/js?"):
                    return
                self.check(src.startswith("https://cdn.jsdelivr.net/npm/mathjax@")
                           and attrs.get("integrity", "").startswith("sha384-")
                           and attrs.get("crossorigin") == "anonymous",
                           f"unexpected or unpinned remote script {src}")

    def check_links(self, pages):
        for link in self.links:
            self.check(link, "empty URL")
            url = urlsplit(urljoin("/" + self.name, link))
            if url.scheme or url.netloc:
                self.check(url.scheme in ("https", "mailto", "tel") or link.startswith(("data:image/", "data:,")),
                           f"unexpected URL {link[:100]}")
                continue
            target = unquote(url.path).lstrip("/")
            if (SITE / target).is_dir():
                target = (Path(target) / "index.html").as_posix()
            self.check((SITE / target).is_file(), f"missing {link}")
            if url.fragment and target in pages:
                self.check(unquote(url.fragment) in pages[target].ids, f"missing anchor {link}")


for path in ("admin", "static_cms", "python", "vercel.json", "Gemfile.lock",
             "_local", "building-walkthrough", "**/science-iii-walkthrough.png",
             "**/draft_plans.pdf", "**/current_walkthrough_plans.pdf", "**/level-3-plan.pdf",
             "**/level_[0-3]*.pdf",
             "assets/images/*/source", "js/bootstrap*.js", "**/*.blend", "**/*.py"):
    for file in SITE.glob(path):
        errors.append(f"Unexpected published file or directory: {file}")

if "frame-ancestors 'self'" not in POLICIES.get("/(.*)", ""):
    errors.append("Missing frame restriction for the main site")
for source, policy in POLICIES.items():
    script = next((rule for rule in policy.split(";") if rule.strip().startswith("script-src ")), "")
    if not script or "'unsafe-inline'" in script or "'unsafe-eval'" in script:
        errors.append(f"Check script policy for {source}")

pages = {}
for file in SITE.rglob("*.html"):
    page = Page(file)
    pages[page.name] = page

index = json.loads((SITE / "search.json").read_text())
for item in index:
    url = item["url"]
    if not url.startswith("/") or url.startswith("//"):
        errors.append(f"Non-local search URL: {url}")
    pages["index.html"].links.append(url)
for page in pages.values():
    page.check_links(pages)
if errors:
    sys.exit("\n".join(errors))
print(f"Checked {len(pages)} HTML pages and {len(index)} search entries.")
