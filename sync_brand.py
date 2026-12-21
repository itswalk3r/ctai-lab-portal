"""Make every portal page self-contained.

Copies assets/srasta.css, assets/registry.js and the logo INTO each HTML page,
so pages show the Srasta branding even when opened straight from disk,
uploaded on their own to an LMS, or embedded in a frame.

Edit the files in assets/, then run:  python portal/sync_brand.py
"""
import base64
import io
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent
ASSETS = ROOT / "assets"

css = (ASSETS / "srasta.css").read_text(encoding="utf-8")
js = (ASSETS / "registry.js").read_text(encoding="utf-8")

# Logo shrunk to header size, then embedded as a data URI.
logo_png = (ASSETS / "srasta-logo.png").read_bytes()
try:
    from PIL import Image
    img = Image.open(io.BytesIO(logo_png))
    img.thumbnail((400, 400))
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    logo_png = buf.getvalue()
except ImportError:
    pass
logo_uri = "data:image/png;base64," + base64.b64encode(logo_png).decode()

STYLE = '<style id="srasta-brand">\n' + css + "\n</style>"
SCRIPT = '<script id="srasta-registry">\n' + js + "\n</script>"

style_re = re.compile(r'<link rel="stylesheet" href="[^"]*srasta\.css"\s*/?>|<style id="srasta-brand">.*?</style>', re.S)
script_re = re.compile(r'<script src="[^"]*registry\.js"></script>|<script id="srasta-registry">.*?</script>', re.S)
logo_re = re.compile(r'(<img class="logo" )src="[^"]*"')

for page in sorted(ROOT.rglob("*.html")):
    html = page.read_text(encoding="utf-8")
    new = style_re.sub(lambda m: STYLE, html, count=1)
    new = script_re.sub(lambda m: SCRIPT, new, count=1)
    new = logo_re.sub(lambda m: m.group(1) + 'src="' + logo_uri + '"', new)
    if new != html:
        page.write_text(new, encoding="utf-8")
        print("updated", page.relative_to(ROOT))
    else:
        print("unchanged", page.relative_to(ROOT))
