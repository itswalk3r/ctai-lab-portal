# CTAI Lab Portal (Srasta Solutions)

A static website with no build step and no server code. Upload the whole `portal/` folder to any web host (your own domain, Netlify, GitHub Pages, Vercel).

- `index.html`: home page. Pick a grade, then an activity.
- `assets/srasta.css`: brand styles (Srasta tech tokens). Colours and fonts live in `:root` at the top.
- `assets/registry.js`: the list of every grade and session. Set `status` to `ready` and add `href` when a new tool is built.
- `tools/<grade>-<name>/index.html`: one folder per tool, self-contained.

**Every page is self-contained.** `sync_brand.py` copies the brand styles, the registry and the logo into each page. That way a page looks right when opened from disk, uploaded on its own, or embedded. After editing anything in `assets/`, run `python portal/sync_brand.py`.

**Embedding in the LMS:** add `?embed=1` to a tool's URL to hide the header bar, e.g. `tools/g5-fake-coin/index.html?embed=1`.

**Try it locally:** run `python -m http.server 8765 --directory portal` from the CTAI folder, then open http://localhost:8765. Opening `index.html` directly from disk also works.

Fonts load from Google Fonts (labs are online). If they are blocked, the pages fall back to system fonts.
