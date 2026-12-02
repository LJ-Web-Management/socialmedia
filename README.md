# Social media hub

Public hosting for social media images and videos (raw links used by posting automations).

- `ai-skills/reels-2026-11/` — 10 AI-Skills.work Reels/Shorts (1080x1920, 18s) + captions
- `cei/instagram/` — Career Education Institute Instagram images, `YYYY-MM-DD-career-slug.png`
- `lj-web-management/instagram/` — LJ Web Management Instagram images, `YYYY-MM-DD-topic-slug.png`
- `templates/` — approved Instagram image templates (1080x1350)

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

### CEI Career Spotlight spec
`hook` (opening question or problem aimed at the reader, ≤ ~60 chars), `category` (career field as the site labels it), `career`, `summary` (one sentence, ≤ ~140 chars),
`median_pay`, `growth_label` (e.g. "Growth 2025–35"), `growth`, `time_to_train` (≤ ~32 chars),
`bullets` (exactly 3 duties, ≤ ~48 chars each), `source_note`. All figures must come from the career's page on cei.ictraining.us.

### LJ Web Management spec
`kind` (`tip` = numbered steps, `service` = check marks), `eyebrow` (e.g. "Automation idea" / "What we build"),
`hook` (the reader's problem, as a question or blunt statement, ≤ ~50 chars), `fix` (one sentence on what solves it, ≤ ~80 chars), `points` (exactly 3, ≤ ~42 chars each), `cta` (≤ ~30 chars).
All claims must come from ljwebmanagement.com.

Fonts (Inter, Sora, Source Serif 4, JetBrains Mono) are SIL Open Font License, from Fontsource.
