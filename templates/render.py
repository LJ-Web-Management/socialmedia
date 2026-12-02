#!/usr/bin/env python3
"""Render an Instagram image (1080x1350 PNG) from an HTML template and a JSON spec.

Usage:
  python3 templates/render.py <template> spec.json out.png
  <template> is cei-career-spotlight or lj-automation (or a path to an .html file).

Every element with data-key="name" gets spec["name"] as its text. Lists marked
data-list="name" data-count="N" need exactly N items. Elements marked data-fit
must not overflow; if any does, the script prints which keys overflowed and
exits with code 2 (the PNG is still written so you can look at it).
For lj-automation, spec["kind"] ("tip" or "service") sets the point style.

Needs Playwright: pip install playwright --break-system-packages
and, if no Chrome/Chromium is installed, python3 -m playwright install chromium.
"""
import json
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent

FILL_JS = """
(spec) => {
  const errors = [];
  document.querySelectorAll('[data-key]').forEach(el => {
    const k = el.dataset.key;
    if (!(k in spec) || String(spec[k]).trim() === '') errors.push('missing key: ' + k);
    el.textContent = spec[k] == null ? '' : String(spec[k]);
  });
  document.querySelectorAll('[data-list]').forEach(ul => {
    const k = ul.dataset.list, n = parseInt(ul.dataset.count || '0', 10);
    const items = Array.isArray(spec[k]) ? spec[k] : [];
    if (n && items.length !== n) errors.push(k + ' needs exactly ' + n + ' items, got ' + items.length);
    ul.innerHTML = '';
    items.forEach(t => { const li = document.createElement('li'); li.textContent = t; li.setAttribute('data-fit', ''); li.dataset.key = k; ul.appendChild(li); });
  });
  const page = document.querySelector('[data-kind-class]');
  if (page) page.classList.add('kind-' + (spec.kind || 'tip'));
  return errors;
}
"""

CHECK_JS = """
() => {
  const bad = [];
  document.querySelectorAll('[data-fit]').forEach(el => {
    // Width: any horizontal overflow. Height: only where the template caps it
    // (max-height), with slack for glyph descenders that poke past tight line-heights.
    const cs = getComputedStyle(el);
    const capped = cs.maxHeight !== 'none';
    const slack = parseFloat(cs.fontSize) * 0.35;
    if (el.scrollWidth > el.clientWidth + 2 || (capped && el.scrollHeight > el.clientHeight + slack))
      bad.push((el.dataset.key || el.className) + ': "' + el.textContent.slice(0, 60) + '"');
  });
  const page = document.querySelector('.page');
  if (page && page.scrollHeight > 1351) bad.push('page content taller than 1350px');
  return bad;
}
"""


def find_chrome():
    for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser"):
        p = shutil.which(name)
        if p:
            return p
    return None


def main():
    if len(sys.argv) != 4:
        print(__doc__)
        sys.exit(1)
    tpl, spec_path, out = sys.argv[1:]
    tpl_path = Path(tpl) if tpl.endswith(".html") else HERE / f"{tpl}.html"
    if not tpl_path.exists():
        sys.exit(f"template not found: {tpl_path}")
    spec = json.loads(Path(spec_path).read_text(encoding="utf-8"))

    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        chrome = find_chrome()
        browser = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
        page = browser.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
        page.goto(tpl_path.resolve().as_uri())
        errors = page.evaluate(FILL_JS, spec)
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(300)
        overflow = page.evaluate(CHECK_JS)
        Path(out).parent.mkdir(parents=True, exist_ok=True)
        page.screenshot(path=out, clip={"x": 0, "y": 0, "width": 1080, "height": 1350})
        browser.close()

    for e in errors:
        print("SPEC ERROR:", e)
    for o in overflow:
        print("OVERFLOW:", o)
    if errors or overflow:
        sys.exit(2)
    print("OK", out)


if __name__ == "__main__":
    main()
