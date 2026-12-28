#!/usr/bin/env python3
"""Render a LinkedIn post image (1080x1350 PNG). One idea per image.

  python3 templates/render_image.py spec.json out.png

  brand      ict | cei | ai-skills | lj (sets the highlight colour; the image carries no logo)
  title      the finding or the promise, as a sentence
  subtitle   what is measured (required for charts)
  source     "Publisher, dataset, date" (required for charts)
  kind       bars       rows [{label, value}], highlight = one label, prefix / suffix ("$", "%")
             line       rows [{date, label, value}], prefix / suffix, optional max
             checklist  items ["do this", ["do this", "why"]], boxes true = tick boxes instead of numbers
             compare    left, right (headings), pairs [["left", "right"], ...]
             pictogram  value = how many of 100 dots are coloured; subtitle says who the 100 are, source required
  html       instead of kind: a one-off .html file next to the spec, drawn at 1080x1350
  slide      with html: open file.html#<slide>, so one file can hold a whole carousel (.slide:target)
  pages      a list of the above: writes out-p1.png ... and out.pdf for a document post
Exit code 2 = fix the spec and render again.
"""
import json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def main(spec_path, out):
    from playwright.sync_api import sync_playwright
    spec, out, bad = json.loads(Path(spec_path).read_text()), Path(out), []
    pages = spec.get("pages") or [spec]
    files = [out.with_name(f"{out.stem}-p{i + 1}.png") for i in range(len(pages))] if spec.get("pages") else [out]
    with sync_playwright() as p:
        b = p.chromium.launch()
        for s, f in zip(pages, files):
            pg = b.new_page(viewport={"width": 1080, "height": 1350})
            if s.get("html"):
                pg.goto((Path(spec_path).resolve().parent / s["html"]).as_uri() + (f"#{s['slide']}" if s.get("slide") else ""))
                pg.evaluate("() => document.fonts.ready.then(() => 0)")
                bad += [f"{f.name}: text cut off" for _ in range(pg.evaluate("[...document.querySelectorAll('.slide')].some(e => e.offsetHeight && (e.scrollHeight > 1351 || e.scrollWidth > 1081)) ? 1 : 0"))]
            else:
                pg.goto((HERE / "post-image.html").as_uri())
                pg.evaluate("() => Promise.all([...document.fonts].map(f => f.load())).then(() => 0)")
                bad += [f"{f.name}: {e}" for e in pg.evaluate("s => draw(s)", {"brand": spec["brand"], **s})]
            pg.wait_for_timeout(100)
            pg.screenshot(path=str(f))
        b.close()
    if spec.get("pages"):
        from PIL import Image
        ims = [Image.open(f).convert("RGB") for f in files]
        ims[0].save(out.with_suffix(".pdf"), save_all=True, append_images=ims[1:], resolution=144)
    for e in bad:
        print("PROBLEM:", e)
    print("OK" if not bad else "FIX", *files)
    sys.exit(2 if bad else 0)


if __name__ == "__main__":
    main(*sys.argv[1:3]) if len(sys.argv) == 3 else sys.exit(__doc__)
