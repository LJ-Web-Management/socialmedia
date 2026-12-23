# Daily posting: 4 brands on LinkedIn, Instagram and YouTube

**Goal:** get more of the right people to stop, understand one useful thing, and remember who told them. Views show whether they
stopped. Everything here serves that. Hasan has approved posting every day without review.

Two runs a day use this file. `python3 automation/day.py start` says which posts are still to do; do those and nothing else.

| Run | Posts |
|---|---|
| Main (late morning) | per brand: 1 LinkedIn post, 1 Instagram Reel, and the same Reel as a YouTube Short |
| Evening | per brand: 1 more Instagram Reel, the next "Day N" of its series, always a design never used before |

## What good looks like

**One thing per screen.** Someone glancing at a phone must know instantly where to look. Each moment has one focal point: one line, or one
object with one line. Everything else is empty space. No background shapes, confetti, particles, grids, glows, progress bars, badges
or logos before the closing card. If two things compete, delete one.

**The first frame is the ad.** People leave after about 3 seconds. Frame one must already show the hook, in at most 7 words, and make sense
with the sound off. No slow build and no greeting. Total length 6 to 10 seconds.

**Videos must not look like siblings.** Give each brand a different visual idea that day: a different object, layout, background colour,
pace and type treatment. Same layout with new words is not new.

**LinkedIn teaches.** A reader who never clicks should still leave with something they can use: a number and what it means for them, a
checklist, a comparison, steps. Do not pitch. At most one quiet closing line may mention the brand, only where it follows naturally
from the advice; often leave it out. No "book a call", phone numbers or discounts.

**Plain words.** Write as a knowledgeable person talks. Be specific, use short sentences, and skip hype and filler.

## Facts and safety

- About the brands, use only the facts below. Never invent customers, testimonials, results, prices or certifications.
- Any outside number must come from `automation/facts.json`, or from a page you opened today and add to that file. Copy it exactly and
  name the source on the image and in the post. Do not stretch it: a survey of users is not a survey of everyone.
- General know-how (checklists, steps) needs no source, but must be right. Keep safety and compliance advice general; no legal advice.
- CEI courses are career preparation, not accredited programs or licenses. If a job needs a degree or license, say so. CEI points to
  the free Career Match Quiz and never says "buy now".
- Never tie a post to a tragedy, disaster, death, election or politics. No trademarked event names. Keep greetings inclusive.
- Do not delete files by hand. `publish` removes a video once its format is retired or two newer videos use the same format; posts
  are unaffected, because each platform keeps its own copy. Specs and covers stay.

## Brands

**ict, Industrial Certified Training** (ictraining.us). Parent company of certified safety and compliance training brands: OSHA, HAZWOPER and
ELDT, plus oil & gas, construction, maritime, radiation, healthcare, general industry and hospitality. Every brand is held to the same
certification and compliance standard. Matches employers with the right brand and program; reporting and completion tracking for audits.
For employers, safety managers, training providers and government buyers. CTA: find the right program. Series: one safety-training gap a day.

**cei, Career Education Institute** (cei.ictraining.us). 700+ self-paced online trainings, each tied to a job title; free Career Match Quiz,
BLS salary data, career profiles, college and career finder; programs for employers, high schools and colleges. For students, career
changers, schools and workforce programs. CTA: take the free Career Match Quiz. Series: one career question a day.

**ai-skills, AI-Skills.Work** (ai-skills.work). Role-based, non-technical AI training: pick a job role and daily tasks, get a tailored course.
Covers email writing, meeting summaries, organizing and analyzing information, project planning and status reports, and customer service
automation. AI Integration Plan consulting for organizations. For non-technical employees and employers. CTA: start learning; webinar
at webinar.ai-skills.work. Series: one work task AI can help with a day.

**lj, LJ Web Management** (ljwebmanagement.com). Custom automation connecting the tools a business already uses (CRM, email, scheduling, field
service): lead follow-up, reminders, billing, reviews, onboarding, HR, compliance, reporting. Small and mid-size businesses in 57 industries.
CTA: book a free consultation; ROI calculator; AI Readiness Assessment. Series: one thing to stop doing by hand a day.

## Accounts (Windsor.ai for Social Media)

| Brand | `linkedin_organic` | `instagram` | `youtube` | YouTube channel title |
|---|---|---|---|---|
| ict | 143967144 | 17841427131637742 | 151445 | Industrial Certified Training |
| cei | 146935600 | 17841454298761395 | 151441 | Career Education Institute |
| ai-skills | 143893236 | 17841426433972762 | 151160 | AI Skills |
| lj | 109672334 | 17841480459530641 | 151440 | LJ Web Management |

## Steps

**1. Start.** `git fetch origin main && git reset --hard origin/main` (not `git pull`: history was rewritten on 2026-12-23, and an old
copy must not be merged back). Then `python3 automation/day.py start` prints what to post, the plan, used topics, tried designs, unused facts, the calendar
and the best posts so far. Read `automation/lessons.md`. If it says there is nothing to post, stop.

**2. Measure (main run only).** Six `get_data` calls in one turn, using the two dates `start` printed:
- `instagram`: `media_id, media_views`
- `linkedin_organic`: `post_id, share_impression_count`
- `youtube`, once per account (`accounts: ["151445"]` and so on): `video, video_view_count, channel_title`, with
  `filters: [["published_at", "gte", "<first date>"]]`. This also confirms the channel: if a title differs from the table, skip that
  brand's upload and report it.

Write the rows as `platform,post_id,views` (platform = instagram, linkedin or youtube) to a scratch file, then
`python3 automation/optimize.py ingest FILE --measured <today> --window <first> <last>`. Report any WARNING it prints. If a pull fails, carry
on and post. On Mondays, now do `automation/weekly-review.md` and run `start` again for a fresh plan.

**3. Decide.** One topic per brand: a specific problem its audience recognizes, not used in the last 60 days. Use the calendar where it
fits, for at most 2 brands a day. The LinkedIn post and the Reel share the topic but not the words. `start` gives each brand a Reel
format and a LinkedIn format; swap formats between brands if a topic suits another one better. The brands named under `experiments`
post something never tried on that platform instead of their planned format. For YouTube that is an extra `-x` video; Instagram
still gets the planned Reel. Series posts are always new designs; they may revisit a topic, but never a hook.

**4. Make.** Write one spec per file in `daily/<today>/`, named `<brand>-<slug>.json`, `-li.json` for the LinkedIn image,
`-x.json` for a YouTube experiment, `<brand>-day-<N>.json` for the series.
- Every Reel spec also carries `"bank_id"`, the format id it will be logged under. It decides how long the video file is kept.
- Reel, existing design: `{"brand", "design", "cta", ...}`; the text keys are at the top of `templates/designs/<design>.js`. V-formats use
  `"style"` with the keys hook, detail, fix, steps (3), result, cta. Vary `bg`, `fg` and `ac`.
- Reel, new design: write a `.js` file next to the spec and name it in `"design"`. The contract is at the top of `templates/focus.html`;
  `templates/designs/pile.js` is a good example. Start from one physical thing people recognize and what happens to it. Draw it large, in
  code. For the series, add `"day": N`.
- LinkedIn image: keys in `templates/render_image.py`. The title states the finding, not the topic. For something new, use `"html"`.

`python3 automation/day.py render` (allow it 10 minutes), then open the contact sheets it names and look at every frame as a stranger scrolling past. Fix
anything marked FIX, anything with two focal points, a word alone on a line, or a pair of videos that look alike. Rerunning renders
only what changed.

**5. Publish the files.** `python3 automation/day.py publish` pushes and prints the media URLs. Post only URLs marked 200.

**6. Post** with `execute_action`, the brands in parallel, one platform at a time. Log each platform as soon as it is done (step 7), so an
interrupted run never posts twice.
- `linkedin_organic`: `create_image_post` {`image_url`, `alt_text`, `commentary`}. For the mini-guide, `create_document_post`
  {`document_url` (the PDF), `title`, `commentary`}. Commentary: first line is the useful point, then 60 to 180 words that add what the
  image can't, source named, 0 to 3 hashtags. If LinkedIn is still processing a document or video, wait 2 minutes and call again with the
  returned URN.
- `instagram`: `create_video_post` {`video_url`, `cover_url` (the `-cover.jpg`), `caption`, `share_to_feed`: true, `is_ai_generated`: true}. The AI
  label can only be set at creation. Caption: 1 to 3 short lines and 3 to 5 hashtags; series captions open with "Day N of ...".
- `youtube`: `upload_video` {`video_url`, `title` (90 characters at most, ending in " #Shorts"), `description` (2 lines and the site URL),
  `privacy_status`: "public", `made_for_kids`: false, `category_id`: "27", or "22" for lj}.

Retry a failed post once at most, and only if the error shows nothing was published. Never retry a YouTube quota error; log `error: quota`.

**7. Log.** Write the results as JSON (fields at the top of `automation/day.py`) and run `python3 automation/day.py log FILE`. `format` is
the bank id. An experiment gets the id `X<YYMMDD>-li`, `-yt` or `-ig-<brand>` plus `"new"` with an `idea` that says what is new.

**8. Report.** A short table (brand, platform, topic, format, result, link or id), then what was new today, anything that failed or was
skipped, and any warning from step 2. On Mondays add what the review changed.
