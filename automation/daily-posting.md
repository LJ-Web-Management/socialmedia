# Daily problem/fix posting: 4 brands × 3 platforms

The scheduled task follows this file every day. Each brand gets one topic a day:
a real problem its audience has and how the business solves it.

- **LinkedIn**: a post in the LinkedIn format picked from the bank (text + link card, native video,
  document carousel or image)
- **Instagram**: Reel (the day's video, in the reel format picked from the bank)
- **YouTube**: the same video as a Short

Formats come from a **format bank** that is scored on real views and updated every week: more of
what works, new experiments, and retirement for what doesn't. See "Format bank" below.

Everything posts through the **Windsor.ai for Social Media** connector. Media is hosted in
this public repo and passed to Windsor as `raw.githubusercontent.com` links.

## Accounts (Windsor ids)

| Brand key | Brand | Site | LinkedIn (`linkedin_organic`) | Instagram (`instagram`) | YouTube (`youtube`) |
|---|---|---|---|---|---|
| `ict` | Industrial Certified Training | https://ictraining.us | 143967144 | 17841427131637742 | 151445 |
| `cei` | Career Education Institute | https://cei.ictraining.us | 146935600 | 17841454298761395 | see note |
| `ai-skills` | AI-Skills.Work | https://ai-skills.work | 143893236 | 17841426433972762 | 151160 |
| `lj` | LJ Web Management | https://ljwebmanagement.com | 109672334 | 17841480459530641 | 151440 |

YouTube accounts are listed by login, not channel name. Before uploading, read
`channel_title` for each YouTube account (`get_fields` then `get_data` on `youtube`) and match
it to the brand. Account 151441 (hasan@hazwoperosha.org) is expected to be CEI's channel, but
only upload to it if its channel title is clearly Career Education Institute. Never upload a
brand's Short to a channel whose title doesn't match that brand: skip it and report.

## Brand facts (the only facts posts may use)

**ict: Industrial Certified Training.** Parent company of certified safety and compliance
training brands: OSHA, HAZWOPER and ELDT, plus industry training for oil & gas, construction,
maritime, radiation, healthcare, general industry and hospitality. Every brand held to the same
certification and compliance standard ("one parent company, one standard"); matches employers
with the right brand and program; reporting and completion tracking for compliance audits.
Audience: employers, safety managers, training providers, government buyers.
CTA: find the right program / brand; partnerships; call 1-866-429-6742.

**cei: Career Education Institute.** 700+ self-paced online trainings, each tied to a specific
job title (most $79–$129); free tools: Career Match Quiz, BLS salary data, career profiles,
college and career finder; employer workforce program (per seat per month); schools program for
high schools and colleges. These are career-preparation courses, NOT accredited programs or state
licenses: never imply otherwise. Audience: students, career changers, schools, workforce programs.
CTA: take the free Career Match Quiz / browse trainings. Do not say "buy now" (checkout is
currently disabled).

**ai-skills: AI-Skills.Work.** Role-based, non-technical AI training: a learner picks a job role
and daily tasks and gets a tailored course. Skills: email writing, meeting summaries, organizing
and analyzing information, project planning and status reports, customer service automation.
AI Integration Plan consulting for organizations. Audience: non-technical employees and
employers. CTA: Start Learning; webinar signups at https://webinar.ai-skills.work.

**lj: LJ Web Management.** Custom business automation connecting the tools a business already
uses (CRM, email, scheduling, field service): lead follow-up, appointment reminders, billing,
reviews, onboarding, HR, compliance, reporting. Small and mid-size businesses in 57 industries.
CTA: book a free consultation, ROI calculator, AI Readiness Assessment, call (877) 559-3268.

## Content rules

- One topic per brand per day: a specific problem the audience recognizes, why it hurts,
  and how this business solves it. Keep the LinkedIn post, Reel and Short on the same topic.
- Check `automation/post-log.csv`: never reuse a brand's topic from the last 60 days.
  Rotate angles (cost of the problem, a common mistake, a quick how-to, myth vs. fact, a question).
- Never invent statistics, customers, testimonials, reviews, results, prices or certifications.
  Only use the brand facts above. Keep safety and compliance statements general and accurate;
  no legal advice.
- LinkedIn: hook in line 1, short paragraphs, one CTA, 2–3 hashtags at the end. Length and action
  depend on the picked LinkedIn format (see the format table below). Text-link formats use
  `create_post` with `commentary`, `link` = the brand site, `link_title` = brand name.
- Instagram caption: 2–4 short lines (problem → fix → CTA "link in bio"), then 4–6 hashtags.
- YouTube Short: `title` ≤ 90 characters ending in ` #Shorts`; `description` = 2–3 lines plus
  the brand site URL; `privacy_status` "public"; `made_for_kids` false; `category_id` "27"
  (Education) for ict, cei and ai-skills, "22" for lj.

## Format bank

Files:
- `automation/format-bank.json`: every format with its status. `reel` entries have a `style`
  (the whole visual approach: `kinetic` fast animated text, or the slower `chat`, `notes`, `calm`,
  `typewriter`); kinetic entries also have a story structure (`format`) and a visual skin (`look`); `linkedin` entries are a post type (`kind`) plus a
  writing `style`. `backlog` holds untried ideas.
- `automation/metrics.csv`: view snapshots per post (appended every run).
- `automation/format-report.md`: the current scoreboard (rewritten every run).
- `automation/calendar.md`: seasons, holidays and events for the next ~4 months.
- `automation/optimize.py`: `ingest` (metrics), `review` (scores and status changes), `pick` (today's formats).
- `templates/samples/bank/*.json`: one example spec per starting reel format;
  `templates/samples/format-bank-preview.jpg` (kinetic) and `format-bank-preview-styles.jpg`
  (chat, notes, calm, typewriter) show them.

Hasan wants the posts to keep changing and improving: the bank is not tied to the fast kinetic text
style. Any part of a design can be tested: the style, story structure, look, pacing, length, music
mood, captions and LinkedIn post type.

Statuses: `testing` (new, fewer than 4 scored posts, picked often so it gets data), `active`,
`winner` (score ≥ 1.25: picked more), `seasonal` (only inside its `window`), `experiment` (a one-day
trial from the daily experiment slot, never picked), `retired` (never picked; kept for history).
R01 and L01 are the controls and are never retired.

### Daily experiments: one account per platform tries something new every day

Hasan wants something new tried every day. `optimize.py pick` prints `"experiments"`, e.g.
`{"linkedin": "ict", "instagram": "cei", "youtube": "ai-skills"}`: on each of those three accounts
(three different brands, rotating daily) the run posts a design that has **never been used before**
instead of the bank pick. Everything else that day uses the bank pick as usual.

- **New means new**: compare against every entry in `format-bank.json` (any status, retired and past
  experiments included) and `backlog`. The experiment must differ in a real way, not just a different
  topic or wording. Ideas: a style × format × look × music mood combination never used, new `tag1`/`tag2`
  framing, a backlog idea, a new kinetic format/look or a new style (follow the weekly review rules for
  adding them to the templates, with a test render and a look at all slides), a calendar-driven look.
  Instagram may also try a native post type (carousel via `instagram_create_carousel_post` from the
  `--slides` JPGs, or a Trial Reel via `trial_params`). YouTube may also try a new title/description
  style (e.g. question title, how-to title) on top of a new video design. LinkedIn may try a new post
  type or writing style (multi-image from the slides, one-liner under 40 words, a new document layout).
- Same topic as the brand's other posts that day; all brand facts and content rules still apply.
- **Instagram and YouTube use the same reel otherwise**, so the experiment brand renders a second video:
  `daily/YYYY-MM-DD/<brand>-<topic-slug>-x.mp4` for the experiment platform only, and its other
  platform gets the normal bank-pick reel. (A YouTube title/description experiment alone needs no
  second render, but pair it with a new video design whenever possible.)
- Before posting, add the entry to the bank under `reel` (Instagram/YouTube) or `linkedin` with
  `"id": "XYYMMDD-ig"` / `-yt` / `-li`, `"status": "experiment"`, `"platform"`, `"added"`, the design keys
  (`style`, `format`, `look`, `mood`, `kind`, ... whatever applies) and an `idea` saying exactly what is
  new. Log the post with that id in the `format` column and `experiment` in `notes`.
- The Monday review judges experiments that have a scored post (≥ 3 days old): score ≥ `winner_at`
  (1.25) → `testing` (joins the rotation; keep the live caps, retiring the weakest judged entry if
  needed), otherwise → `retired`. `review --apply` does this automatically.
- If an experiment can't be made safely (render fails twice, a new style won't fit the safe area),
  post the bank pick on that account instead and say so in the summary.

Score = views compared with the same brand's normal on that platform (1.00 = average). Instagram
`media_views` and YouTube `views` score reel formats; LinkedIn `share_impression_count` scores
LinkedIn formats. Posts younger than 3 days don't count yet.

### Reel styles

| style | template | feel | notes |
|---|---|---|---|
| kinetic | `reel-motion.html` | fast animated text, cards, confetti, 18 s, driving music | uses `format` and `look` below |
| chat | `reel-styles.html` | text-message thread, 20 s, soft music | hook/detail = the viewer's messages (write them in first person, like a real text); fix/steps/result = the brand's replies; optional `thanks` = the viewer's reply before the result |
| notes | `reel-styles.html` | notes-app checklist, 20 s, soft music | hook = note title in first person ("Figure out what career fits me"); fix = list heading ("My plan"); steps tick off; result = highlighted outcome; optional `look`: `dark` = dark-mode notes app |
| calm | `reel-styles.html` | cinematic serif, word-by-word fades, 20 s, calm music | `tag1`/`tag2` = small kicker labels; hook works best as a thoughtful question |
| typewriter | `reel-styles.html` | dark screen, typed monospace, 20 s, soft music | short punchy lines; `tag1`/`tag2` = the "> label" lines |
| countdown | `styles/countdown.js` | navy screen, huge 3-2-1 numerals slam in, 20 s, driving music | steps = the three tips in 3, 2, 1 order (the last is highlighted, so make it the strongest); fix = the lead-in; `tag1` = small label |
| split | `styles/split.js` | split screen: grey "before" panel over a brand-colour "after" panel, 20 s, soft music | hook = the before (top), result = the after (bottom, keep it short), detail = one line under the hook; fix + steps bridge the two; `tag1`/`tag2` = panel labels (default Before / After) |

Set `"style"` in the spec (default `kinetic`). `"mood"` (drive | soft | calm) overrides the music.

### Kinetic formats: what each spec key means

| format | tag1 / tag2 (default) | hook | detail | fix | steps (3) | result |
|---|---|---|---|---|---|---|
| problem-fix | The problem / The fix | the pain | makes it concrete | the solution | how it works | the outcome |
| myth-fact | Myth / Fact | the myth, stated as people say it (gets crossed out) | the short correction | the fact | why / how | the takeaway |
| signs | Sound familiar? / Warning signs | "3 signs ..." | why it matters | a lead-in like "Watch for these" | the 3 signs (red X) | the fix, e.g. "Fix it: ..." |
| how-to | Quick how-to / Step by step | "How to ... in 3 steps" | the promise | a lead-in like "Follow these steps" | the steps | what you end up with |
| question | Be honest / If you said yes | a yes/no question to the viewer | "If yes, keep watching..." | the solution | how it works | the outcome |
| before-after | Before / After | the frustrating "before" (shown greyed) | makes it concrete | the change | how it works | the "after" |

Looks: `light`, `dark`, `bold` (solid brand colour), `winter` (snow), `newyear` (gold sparkles).
`tag1`/`tag2` can be overridden (≤ ~18 chars), e.g. "Year-end check" for a seasonal post.

### LinkedIn formats

| kind | action | how |
|---|---|---|
| text-link | `create_post` | `commentary` + `link` + `link_title`. Style `problem-fix`: 80–180 words. `list`: hook, 3–5 short numbered/arrowed points, CTA. `question`: open and close with a real question, 60–130 words. `myth-fact`: "Myth:" line, "Fact:" line, 2–3 short lines why, how the brand solves it, CTA, 60–120 words. `poll`: hook, "Which one is you?" with two short options (A / B), one line on how the brand fixes either, CTA, 50–110 words. |
| video | `create_video_post` | `video_url` = the reel MP4 raw URL, `title` = the hook, `commentary` 40–100 words with the site URL (style `question`: the commentary opens and closes with a question). If LinkedIn is still processing, wait ~2 minutes and call again with the returned `video_urn` (that is not a retry). |
| document | `create_document_post` | render the reel with `--slides`; `document_url` = the `-slides.pdf` raw URL, `title` = the hook, `commentary` 40–100 words with the site URL. Same `document_urn` rule as video. |
| image | `create_image_post` | `image_url` = the cover JPG raw URL, `commentary` 60–140 words with the site URL. |

### Weekly bank review (every Monday, before posting)

1. Run `python3 automation/optimize.py review YYYY-MM-DD --apply` (after the day's metrics ingest).
   It promotes, crowns winners and retires losers by the rules in the bank, and judges the week's
   daily experiments (≥ 1.25 → `testing`, else `retired`). List them in the summary.
2. Add **one exploit** entry (status `testing`): a close variant of the best-scoring live format,
   changing one thing only (its style, look, story structure, pacing, music mood, or LinkedIn style). Say in `idea`
   what changed and which entry it came from.
3. Add **one explore** entry (status `testing`): something genuinely new, from `backlog` or a fresh
   idea, also using the calendar for the coming weeks (for example a spring look in March).
   Prefer trying something different from what is already live (if most live entries are one style,
   try another). A new kinetic `format` or `look` goes in `templates/reel-motion.html` (CSS under
   the LOOKS/FORMATS block and the `FORMATS`/`LOOKS` lists; canvas colours must stay plain hex/rgba).
   A new style goes in `templates/reel-styles.html` (add a `BUILD` function and CSS block, and the
   name to `STYLES`); it must keep the REEL API and the 250-1600 px safe area. Add it to
   `render_reel.py`'s docstring and to the tables above, and render a test spec
   with exit code 0 and look at all 4 slides (`--slides`) before using it. Keep the brand rules: no
   invented facts, readable text, everything inside the safe area.
4. Keep the live bank within `max_live_reel` / `max_live_linkedin`: if over, retire the weakest
   judged entry (never R01/L01). Move used backlog ideas out of `backlog`.
5. Search the web for major events, holidays and regulation dates in the next 8 weeks that matter to
   these audiences; add them to `automation/calendar.md` with a source link, and drop past months.
   Add a `seasonal` bank entry with a `window` for any big upcoming season that has none.
6. Commit as "Format bank review YYYY-MM-DD" and include the status changes and new entries in the
   run's summary.

## Steps for each run

1. `git clone --depth 1 https://github.com/LJ-Web-Management/socialmedia` (push access needed).
   `pip install playwright --break-system-packages` if Playwright is missing.
2. Today = the current date in America/Chicago. If `post-log.csv` already has rows for today
   with status `posted` for a brand/platform, don't post that one again.
3. **Measure.** Pull views for posts from the last 30 days (one call each, all accounts):
   - `instagram`: fields `media_id, date, media_views`
   - `youtube`: fields `video, views` (date_from = 30 days ago, date_to = today)
   - `linkedin_organic`: fields `post_id, share_created_time, share_impression_count`
   Write every row as `platform,post_id,views` (platform = instagram | youtube | linkedin; LinkedIn
   post_id is the full `urn:li:share:...`) to a scratch file and run
   `python3 automation/optimize.py ingest FILE --measured YYYY-MM-DD`. Then run
   `python3 automation/optimize.py review YYYY-MM-DD` (add `--apply` and do the weekly review on Mondays).
   If metrics can't be read, say so in the summary and carry on posting.
4. **Plan.** Run `python3 automation/optimize.py pick YYYY-MM-DD`: it gives each brand a reel format
   and a LinkedIn format, plus today's three experiment accounts. Use them, and design the three
   experiments (see "Daily experiments"); add them to the bank with status `experiment`. Read `automation/calendar.md` for the next 7–14 days and choose
   each brand's topic (seasonal angle where it fits, at most 2 brands per day).
5. For each brand, write a reel spec in the picked format (keys per the tables above, plus `style`,
   `format`/`look` for kinetic, and `bank_id`), then
   `python3 templates/render_reel.py spec.json daily/YYYY-MM-DD/<brand>-<topic-slug>.mp4`
   (add `--slides` when the LinkedIn format is `document` or an experiment needs slides). About a
   minute per reel. Experiment brands for Instagram or YouTube also render the `-x.mp4` experiment video.
   Exit code 2 = text too long: shorten and render again. Look at the cover JPG (and slides) before
   using them; re-render if a word or "?" sits alone on a line or anything is cut off.
6. Commit the videos, covers, slides and specs; `git push`. Then check each raw URL with
   `curl -sI` until it returns 200:
   `https://raw.githubusercontent.com/LJ-Web-Management/socialmedia/main/daily/YYYY-MM-DD/<file>`
7. Post through Windsor (`execute_action`), for each brand:
   - LinkedIn `linkedin_organic`: the action for the picked LinkedIn format (table above)
   - Instagram `instagram` / `create_video_post` with `video_url`, `caption`, `cover_url` = the cover
     JPG raw URL, `share_to_feed` true, `is_ai_generated` true (adds Instagram's AI info label;
     it can only be set when the post is created, so never leave it out)
   - YouTube `youtube` / `upload_video` with the same `video_url`
   If one post fails, log it and carry on with the rest. Retry a failed post once at most.
   YouTube quota errors: don't retry, log `error: quota`.
8. Append one row per post to `automation/post-log.csv`, with the bank id in the `format` column
   (reel id for instagram and youtube rows, LinkedIn id for linkedin rows). Commit
   `post-log.csv`, `metrics.csv`, `format-report.md` (and the bank and calendar if changed) and push.
9. Finish with a short summary: what posted where (with links/ids and format ids), anything that
   failed, today's three experiments (account and what was new), and the top 3 formats from
   `format-report.md` with their scores.

Never delete or rename files under `daily/`: posts load them by URL.
