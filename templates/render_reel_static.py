#!/usr/bin/env python3
"""Render a 1080x1920 problem/fix Reel (MP4, ~16 s) plus a JPEG cover from a JSON spec.

Usage:
  python3 templates/render_reel_static.py spec.json out.mp4  (old still-image version)

The cover is written next to the video as out-cover.jpg (scene 1).

Spec keys:
  brand    ai-skills | cei | lj | ict
  hook     the viewer's problem, <= ~60 chars. Wrap 1-3 words in *stars* to highlight.
  detail   one short line that makes the problem concrete, <= ~90 chars
  fix      what solves it, <= ~45 chars, *stars* allowed
  steps    exactly 3 short steps, <= ~40 chars each
  result   the outcome, <= ~45 chars, *stars* allowed
  cta      closing line, <= ~45 chars

Exit code 2 means text overflowed or a key is missing (files are still written so
you can look): shorten the text and render again.
Needs Playwright (pip install playwright --break-system-packages) and ffmpeg.
"""
import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent

BRANDS = {
    "ai-skills": {"brand_name": "AI-Skills", "tagline": "Role-based AI training for everyday work",
                  "url": "ai-skills.work", "small": "Tap the link in bio"},
    "cei": {"brand_name": "Career Education Institute", "tagline": "Job-title career training, online and self-paced",
            "url": "cei.ictraining.us", "small": "Free Career Match Quiz · link in bio"},
    "lj": {"brand_name": "LJ Web Management", "tagline": "Custom business automation",
           "url": "ljwebmanagement.com", "small": "Free consultation · link in bio"},
    "ict": {"brand_name": "Industrial Certified Training", "tagline": "One parent company, one standard",
            "url": "ictraining.us", "small": "OSHA · HAZWOPER · ELDT · link in bio"},
}

# seconds each scene is on screen (before crossfades)
DURATIONS = [3.6, 6.0, 3.6, 4.6]
FADE = 0.5
FPS = 30

FILL_JS = """
(spec) => {
  const errors = [];
  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  document.querySelectorAll('[data-key]').forEach(el => {
    const k = el.dataset.key;
    if (!(k in spec) || String(spec[k]).trim() === '') errors.push('missing key: ' + k);
    el.textContent = spec[k] == null ? '' : String(spec[k]);
  });
  document.querySelectorAll('[data-html]').forEach(el => {
    const k = el.dataset.html;
    if (!(k in spec) || String(spec[k]).trim() === '') errors.push('missing key: ' + k);
    el.innerHTML = esc(String(spec[k] || '')).replace(/\\*([^*]+)\\*/g, '<em>$1</em>');
  });
  document.querySelectorAll('[data-list]').forEach(ol => {
    const k = ol.dataset.list, n = parseInt(ol.dataset.count || '0', 10);
    const items = Array.isArray(spec[k]) ? spec[k] : [];
    if (n && items.length !== n) errors.push(k + ' needs exactly ' + n + ' items, got ' + items.length);
    ol.innerHTML = '';
    items.forEach(t => { const li = document.createElement('li'); li.textContent = t; li.setAttribute('data-fit',''); li.dataset.key = k; ol.appendChild(li); });
  });
  return errors;
}
"""

CHECK_JS = """
() => {
  const bad = [];
  document.querySelectorAll('.scene.on [data-fit]').forEach(el => {
    const cs = getComputedStyle(el);
    const capped = cs.maxHeight !== 'none';
    const slack = parseFloat(cs.fontSize) * 0.35;
    if (el.scrollWidth > el.clientWidth + 2 || (capped && el.scrollHeight > el.clientHeight + slack))
      bad.push((el.dataset.key || el.dataset.html || el.className) + ': "' + el.textContent.slice(0, 60) + '"');
  });
  const s = document.querySelector('.scene.on');
  const last = s.lastElementChild.getBoundingClientRect();
  if (last.bottom > 1600 || s.querySelector('h1,h2,.check,.big').getBoundingClientRect().top < 250) bad.push(s.id + ': content runs into the bottom caption zone');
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
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)
    spec_path, out = sys.argv[1:]
    spec = json.loads(Path(spec_path).read_text(encoding="utf-8"))
    brand = spec.get("brand")
    if brand not in BRANDS:
        sys.exit(f"brand must be one of {', '.join(BRANDS)}")
    spec = {**BRANDS[brand], **spec}
    out = Path(out)
    out.parent.mkdir(parents=True, exist_ok=True)
    cover = out.with_name(out.stem + "-cover.jpg")

    from playwright.sync_api import sync_playwright

    problems = []
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        stills = []
        with sync_playwright() as p:
            chrome = find_chrome()
            browser = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
            page = browser.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
            page.goto((HERE / "reel.html").resolve().as_uri())
            page.evaluate("b => document.body.dataset.brand = b", brand)
            problems += page.evaluate(FILL_JS, spec)
            page.evaluate("document.fonts.ready")
            for i in range(1, 5):
                page.evaluate("i => document.querySelectorAll('.scene').forEach((s, n) => s.classList.toggle('on', n === i - 1))", i)
                page.wait_for_timeout(250)
                problems += page.evaluate(CHECK_JS)
                still = tmp / f"s{i}.png"
                page.screenshot(path=str(still), clip={"x": 0, "y": 0, "width": 1080, "height": 1920})
                stills.append(still)
            browser.close()

        # Slow push-in on each still, crossfaded, with a silent audio track.
        inputs, filters = [], []
        for i, (still, d) in enumerate(zip(stills, DURATIONS)):
            frames = int(d * FPS)
            inputs += ["-loop", "1", "-t", f"{d}", "-i", str(still)]
            filters.append(
                f"[{i}:v]scale=2160:3840,zoompan=z='1+0.035*on/{frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
                f":d={frames}:s=1080x1920:fps={FPS},format=yuv420p,setsar=1[v{i}]")
        chain, offset = "[v0]", 0.0
        for i in range(1, len(stills)):
            offset += DURATIONS[i - 1] - FADE
            filters.append(f"{chain}[v{i}]xfade=transition=fade:duration={FADE}:offset={offset:.2f}[x{i}]")
            chain = f"[x{i}]"
        total = sum(DURATIONS) - FADE * (len(stills) - 1)
        cmd = ["ffmpeg", "-v", "error", "-y", *inputs,
               "-f", "lavfi", "-t", f"{total}", "-i", "anullsrc=r=44100:cl=stereo",
               "-filter_complex", ";".join(filters), "-map", chain, "-map", f"{len(stills)}:a",
               "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart", str(out)]
        subprocess.run(cmd, check=True)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(stills[0]), "-q:v", "3", str(cover)], check=True)

    for e in problems:
        print("PROBLEM:", e)
    if problems:
        sys.exit(2)
    print("OK", out, cover)


if __name__ == "__main__":
    main()
