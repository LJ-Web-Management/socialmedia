# Social media hub

Public hosting for social media images and videos (raw links used by posting automations).

- `ai-skills/reels-2026-11/` — captions of 10 AI-Skills.work Reels/Shorts (videos deleted 2026-12-23, already posted)
- `cei/instagram/` — Career Education Institute Instagram images, `YYYY-MM-DD-career-slug.png`
- `lj-web-management/instagram/` — LJ Web Management Instagram images, `YYYY-MM-DD-topic-slug.png`
- `daily/YYYY-MM-DD/` — specs, covers and images of the daily posts. The videos live on the `media` branch, only while they are in the example pool
- `automation/` — daily posting playbook (`daily-posting.md`), the script that runs it (`day.py`), sourced figures (`facts.json`), `weekly-review.md`, `lessons.md` and `post-log.csv`
- `templates/` — approved Instagram image templates (1080x1350) and the Reel templates (`focus.html` + `designs/*.js`, one idea per screen, used now; `post-image.html`, LinkedIn images; `reel-motion.html`, the retired animated one; `reel.html`, the old still version; `reel-dark.html`, older dark style)

Never delete or rename published images: scheduled posts load them by URL.

## Rendering an image

```
pip install playwright --break-system-packages
python3 -m playwright install chromium   # only if no Chrome/Chromium is installed
python3 templates/render.py cei-career-spotlight spec.json cei/instagram/2026-12-07-electrician.png
python3 templates/render.py lj-automation spec.json lj-web-management/instagram/2026-12-07-abandoned-form-recovery.png
```

Exit code 2 means text overflowed (or a key is missing): shorten and re-render.
Sample specs and renders are in `templates/samples/`.

## Rendering a Reel

```
python3 templates/render_reel.py spec.json daily/2026-12-04/lj-missed-calls.mp4
```

Brands: `ai-skills`, `cei`, `lj`, `ict`. Keys and length limits are in the script's docstring; a sample is `templates/samples/reel-lj.json`. Writes the MP4 and `<name>-cover.jpg`.

Reels are fully animated (18 s, 30 fps): kinetic word-by-word text, step cards flying in and ticking off, a self-drawing check ring with confetti, a pulsing call-to-action button, whip transitions and a constantly moving background. The animation lives in `templates/reel-motion.html` (`REEL.seek(t)` draws any moment) and the soundtrack is an original 120 BPM track synthesised by `templates/reel_music.py` (per-brand key and sound, whooshes/blips/ding synced to the animation, normalised to −14 LUFS). Rendering takes about a minute per reel. The old still-image version is `templates/render_reel_static.py`.

### CEI Career Spotlight spec
`hook` (opening question or problem aimed at the reader, ≤ ~60 chars), `category` (career field as the site labels it), `career`, `summary` (one sentence, ≤ ~140 chars),
`median_pay`, `growth_label` (e.g. "Growth 2025–35"), `growth`, `time_to_train` (≤ ~32 chars),
`bullets` (exactly 3 duties, ≤ ~48 chars each), `source_note`. All figures must come from the career's page on cei.ictraining.us.

### LJ Web Management spec
`kind` (`tip` = numbered steps, `service` = check marks), `eyebrow` (e.g. "Automation idea" / "What we build"),
`hook` (the reader's problem, as a question or blunt statement, ≤ ~50 chars), `fix` (one sentence on what solves it, ≤ ~80 chars), `points` (exactly 3, ≤ ~42 chars each), `cta` (≤ ~30 chars).
All claims must come from ljwebmanagement.com.

Fonts (Inter, Sora, Source Serif 4, JetBrains Mono) are SIL Open Font License, from Fontsource.
