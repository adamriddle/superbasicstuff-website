"""Run before every push: python3 stamp.py
Adds a content hash to each script, stylesheet and picture link, so a page never mixes old and new files,
and a build id to each page, which shared/fresh.js uses to spot an old copy."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent
sha = lambda b: hashlib.sha256(b).hexdigest()[:8]
def link(base, url):
    return f"{url}?v={sha((base / url).read_bytes())}"
for css in (root / "site.css", root / "shared/base.css"):
    s = css.read_text()
    css.write_text(re.sub(r"@import url\(([^)?]+)(?:\?v=\w+)?\)", lambda m: f"@import url({link(css.parent, m[1])})", s))
for page in root.glob("*.html"):
    s = page.read_text()
    s = re.sub(r'<meta name="build"[^>]*>\n', "", s)
    s = re.sub(r'((?:src|href)=")([\w./-]+\.(?:js|css|jpg|png|svg))(?:\?v=\w+)?"', lambda m: f'{m[1]}{link(root, m[2])}"', s)
    s = s.replace('<meta charset="utf-8">\n', f'<meta charset="utf-8">\n<meta name="build" content="{sha(s.encode())}">\n', 1)
    page.write_text(s)
    print(page.name, re.search(r'name="build" content="(\w+)"', s)[1])
