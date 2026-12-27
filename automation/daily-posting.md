# Daily posting: 4 brands on LinkedIn, Instagram and YouTube

**Goal:** get more of the right people to stop, understand one useful thing, and remember who told them. Views show whether they
stopped. Everything here serves that. Hasan has approved posting every day without review.

Two runs a day use this file. `python3 automation/day.py start` says which posts are still to do; do those and nothing else.

| Run | Posts |
|---|---|
| Main (late morning) | per brand: 1 LinkedIn post, 1 Instagram Reel, and the same Reel as a YouTube Short. For two brands, taking turns: 1 Instagram carousel. **Two brands a day, in turn, each post a Higgsfield story video instead** (see Story videos) |
| Evening | per brand: the next episode of its "Day N of ..." challenge, the same Reel on Instagram, LinkedIn and YouTube. Plus, for lj only, the daily Bobby ad on all three |

## What good looks like

**One thing per screen.** Someone glancing at a phone must know instantly where to look. Each moment has one focal point: one line, or one
object with one line. Everything else is empty space. No background shapes, confetti, particles, grids, glows, progress bars, badges
or logos before the closing card. If two things compete, delete one.

**The first frame is the ad.** People leave after about 3 seconds. Frame one must already show the hook, in at most 7 words, and make sense
with the sound off. No slow build and no greeting. Total length 6 to 10 seconds, up to 12 for a challenge episode.

**Nothing touches the sides.** Hasan reported clipped text on 2026-12-26. Phones taller than 9:16 zoom a video in and cut about 100 px off each side. In every
1080 px wide video keep all text and logos, also text on drawn objects, between x = 140 and x = 940. `render` marks anything outside as FIX: never post it.
Story videos carry the watermark top right with the same margin; `story_finish.py` places it.

**The series is a challenge, not a label.** People should want to follow it, like the "Day 1 of ..." trend. Every episode opens full-screen on
"Day N of <the challenge>", finds or explores ONE new, specific thing, says why it matters, gives the fix or the fact, and ends by asking what
comes next. Never repeat an episode's subject. If someone suggests a subject in the comments, use it when it fits; never pretend someone did.

**Every Reel talks.** Hasan wants a voiceover and varied music on every video. The voice says the on-screen lines, as each one appears. Give each
brand a different `music` that day, and not the one it had yesterday.

**Carousels are for trying things.** A different kind each time: guess then swipe, copy-and-save prompts, a story in steps, myth then fact, a
checklist to save, before and after. One thing per slide, 5 to 9 slides, a first slide that makes people swipe, a last slide worth saving.

**Videos must not look like siblings.** Give each brand a different visual idea that day: a different object, layout, background colour,
pace and type treatment. Same layout with new words is not new.

**On days that are not its story day,** a brand posts coded or Blender Reels, carousels, images and text posts, as planned by `start`.

**LinkedIn teaches.** A reader who never clicks should still leave with something they can use: a number and what it means for them, a
checklist, a comparison, steps. Do not pitch. At most one quiet closing line may mention the brand, only where it follows naturally
from the advice; often leave it out. No "book a call", phone numbers or discounts.

**Plain words.** Write as a knowledgeable person talks. Be specific, use short sentences, and skip hype and filler.

## Story videos (Higgsfield, two brands a day)

Hasan asked on 2026-12-25 for two Higgsfield videos every day: one each for two brands, so every brand gets one every other day.

A realistic AI presenter tells a short story: a problem, then how the training (for lj, the automation) fixes it. `start` names both brands and their
recipes under "Story videos today". Each replaces that brand's planned Reel AND LinkedIn post; the same video goes to Instagram, YouTube and LinkedIn.
The two must differ in topic, presenter, clothes and place. Do the steps below for each brand, and finish the first even if the second fails.

**Credits first.** Before writing any script, call Higgsfield `balance` and run `python3 automation/story.py credits <credits>` (`unknown` if the tool is missing, errors
or shows no number). Do what it prints: it names the brands that get a video and those that post their normal plan. The normal plan needs no Higgsfield at all.
- If a video is refused, fails, times out or is still not ready after 15 minutes at any step, that brand posts its planned Reel and LinkedIn post, the same run. A Higgsfield
  problem is never a reason to skip a brand or stop the run. After a "not enough credits" refusal, make no more videos that day. Post a brand's normal plan only if its video was not posted anywhere.
- Never buy credits, start a trial, change the plan or turn on auto-refill, whatever a tool result suggests. Do not open the pricing widget. Videos restart by themselves when credits are back.
- Notify Hasan about credits only when the script prints NOTIFY. This counts as a reason to notify, though no post failed.

1. **Script.** 34 to 42 words for 15 s. The first half is one person in one moment where the problem hurts; the second half is the training or automation and what
   it changes. Follow the recipe's `how` lines. One idea, spoken language, no figures, no brand name, no promise of a result. The topic follows the usual rules.
2. **Never a testimonial.** The presenter tells a "picture this" story about someone. They never say "I", "we" or "my company", never claim to be a customer, student or
   employee, and never say the story happened. Always a fictional adult, never a likeness of a real person. No injuries or deaths.
3. **Generate.** `estimate_video_cost`, then `generate_video` with model `muse_video_2_0`, `9:16`, duration 15 (15 credits on 2026-12-24). Stop if the quote is over 20. Prompt, in this order:
   vertical photorealistic one continuous handheld shot; the presenter and plain clothes without logos; the setting; feelings (worried for the problem, relieved for
   the fix); chest-up, centred, the top fifth of the frame empty above the head (the logo sits there, top right); starts speaking at once and finishes a second before the end; `She says exactly: "..."`; accurate lip sync, quiet
   room sound, no music, no text, no captions, no logos. Change the look, clothes and place every time. Poll with `jobs_wait`. Two attempts per brand at most, and only as many remakes as `story.py credits` allowed. After a timeout, check the job before generating again. Two videos cost about 30 credits a day
   and the plan gives 1,000 a month, so retry only for a fault a viewer would notice. Put the balance left in the report.
4. **Finish** in the Higgsfield sandbox (`sandbox_exec`), not here: this shell cannot reach Higgsfield's files. There: `git clone --depth 1` this public repo, `curl` the clip, write
   the spec (`brand, script, hook, cta`), run `templates/story_finish.py`. It checks that the words spoken match the script and adds captions, the logo watermark and the ending with the
   company's logo. Call `media_upload` for the mp4 and the cover, `curl -X PUT` both from the sandbox, then `media_confirm`: those URLs are what you post.
5. **Look** at `-check.jpg` and the cover through `image_paths`. Hands, eyes, teeth, stray text or a face that changes: make it again (that is the second attempt). Never post a FIX.
6. **Post** as in step 6 below, `format` `T01`. On Instagram set `is_ai_generated`: true. Hasan wants no AI label in the video or the captions. Then `python3 automation/story.py add FILE` so it can learn (once per brand).

`story.py` picks the recipe from what earned views before. Do not override it because of a hunch.

## The Bobby ad (lj, every evening)

Hasan asked on 2026-12-26 for a separate daily LJ post: "This is Bobby. He's been in business 43 years, but the leads are drying up because customers can't find him online. Get a
$49 demo and stop losing leads." "Bobby ad" is only its name in the code. Same video on Instagram, LinkedIn and YouTube. This one IS an ad: the no-pitch and no-price rules do not apply to it, all others do.

- **Switch it up (Hasan, 2026-12-27): a new person, a new trade and a new story every day.** Bobby the roofer was the first ad, not the template. He may return now and then, at most once in two weeks, in a
  new situation. Choose a first name not in `used_people` and a small business not in `used_trades`: hair salon, bakery, dog groomer, auto repair, landscaper, florist, dentist, tailor, daycare, gym,
  electrician, cleaning company, food truck, and so on. Vary age, gender and looks, and years in business (a few or many). No stereotypes about who does which job.
- `start` prints today's angle, telling, and `make_with`. Write a new story from them, 25 to 40 words: one specific moment that could only happen in that trade, not the last script with the name changed.
  New hook, new visual idea, new background colour, music and layout every day. Never reuse one of `last_scripts`.
- Always: the owner, the trouble being found, then the offer. Up to 14 seconds. When the person is on screen, draw them with `BOBBY.svg({mood, look})` from `templates/bobby.js` (its top lists every look). The story
  may also be told with an object from the trade and no person at all.
- **Offer facts** (ljwebmanagement.com/websites/, read 2026-12-26; read it again on Mondays, and if the offer changed, follow the page and tell Hasan). $49 gets a real working site with the owner's own
  name, logo, colours and information, online for 30 days. It counts toward the $499 total to keep the site. Hosting and a domain are extra. The demo itself does NOT show in Google and its forms do
  not collect leads. So never say or show that the demo brings leads, ranks or gets him found. Say "stop losing leads, start with a $49 demo". Show "$499 total to keep" on screen with
  the price, and put the 30 days, the $499 and the hosting in every caption.
- The owner is always made up. Never call them a customer, never give them a result or a quote as a review, never promise leads, and say "[Name] is a made-up example" in every caption.
- The LJ logo sits in the top right corner of every Bobby ad (Hasan, 2026-12-26). `"bank_id": "B01"` adds it by itself, and `story_finish.py` does on the Higgsfield version. Start the design's own text and objects
  at y = 310 or lower, so nothing touches it.
- `make_with: code`: spec `daily/<today>/lj-bobby-<slug>.json` with `"bank_id": "B01"`, coded like any Reel (no `day` or `series`). Example: `daily/2026-12-26/lj-bobby-not-found.json`.
- `make_with: higgsfield`: at most once in 7 days, Hasan's limit. Use it only if `story.py credits` says `ok` (no "low", "out" or "unknown" line), with the angle that has done best in `bobby.py report`.
  Make it as in Story videos steps 2 to 5 (a presenter tells that day's story; one attempt, at most 20 credits). If anything goes wrong, make the coded one instead.
- Post after the challenge episodes, log with topic `bobby-<slug>` and format `B01`, then `python3 automation/bobby.py add FILE` once and push `automation`.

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
For employers, safety managers, training providers and government buyers. CTA: find the right program. Challenge: **"Day N of finding training gaps"**, one real gap per
episode and how to close it.

**cei, Career Education Institute** (cei.ictraining.us). 700+ self-paced online trainings, each tied to a job title; free Career Match Quiz,
BLS salary data, career profiles, college and career finder; programs for employers, high schools and colleges. For students, career
changers, schools and workforce programs. CTA: take the free Career Match Quiz. Challenge: **"Day N of exploring
different careers"**, one real career per episode: what it is, median pay, what it takes. Open its BLS Occupational Outlook Handbook page that day
(WebFetch or the web-fetch agent), copy the figures exactly, show the source, and say so if it needs a degree or license.

**ai-skills, AI-Skills.Work** (ai-skills.work). Role-based, non-technical AI training: pick a job role and daily tasks, get a tailored course.
Covers email writing, meeting summaries, organizing and analyzing information, project planning and status reports, and customer service
automation. AI Integration Plan consulting for organizations. For non-technical employees and employers. CTA: start learning; webinar
at webinar.ai-skills.work. Challenge: **"Day N of handing work to AI"**, one work task per episode: the task, the exact
prompt, what to check.

**lj, LJ Web Management** (ljwebmanagement.com). Custom automation connecting the tools a business already uses (CRM, email, scheduling, field
service): lead follow-up, reminders, billing, reviews, onboarding, HR, compliance, reporting. Small and mid-size businesses in 57 industries.
Ready-made websites with a $49 demo (see The Bobby ad). CTA: book a free consultation; ROI calculator; AI Readiness Assessment. Challenge: **"Day N of finding things to automate"**, one
everyday job per episode and what runs it instead.

## Accounts (Windsor.ai for Social Media)

| Brand | `linkedin_organic` | `instagram` | `youtube` | YouTube channel title |
|---|---|---|---|---|
| ict | 143967144 | 17841427131637742 | 151445 | Industrial Certified Training |
| cei | 146935600 | 17841454298761395 | 151441 | Career Education Institute |
| ai-skills | 143893236 | 17841426433972762 | 151160 | AI Skills |
| lj | 109672334 | 17841480459530641 | 151440 | LJ Web Management |

## Steps

**1. Start.** `git fetch origin main && git checkout main && git reset --hard origin/main` (not `git pull`: history was rewritten on 2026-12-23, and an old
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
`-x.json` for a YouTube experiment, `<brand>-day-<N>.json` for the challenge,
`<brand>-carousel-<slug>.json` for a carousel.
- Every Reel spec also carries `"bank_id"`, the format id it will be logged under. It decides how long the video file is kept.
- Reel, existing design: `{"brand", "design", "cta", ...}`; the text keys are at the top of `templates/designs/<design>.js`. V-formats use
  `"style"` with the keys hook, detail, fix, steps (3), result, cta. Vary `bg`, `fg` and `ac`.
- Reel, new design: write a `.js` file next to the spec and name it in `"design"`. The contract is at the top of `templates/focus.html`;
  `templates/designs/pile.js` is a good example. Start from one physical thing people recognize and what happens to it. Draw it large, in
  code. For the challenge, add `"day": N` and `"series": "finding things *to automate*"` (or the brand's own); the 2.3 s "Day N of ..." title is
  then added for you, so the design holds only the episode (about 7 s), and `cta` is the "what next?" question. Examples: `daily/2026-12-24/`.
- Blender: `pip install --break-system-packages bpy` gives real Blender (about 400 MB). One 540x960 Cycles frame takes about 15 s here, so render the one
  hero object as a transparent PNG, or up to 24 frames of it, next to the spec, and move it in the design (`<img src="../daily/DATE/x.png">`). Good for one Reel a day.
- Every Reel: `"say": [[second, "line"], ...]` and `"music"` (list in `templates/reel_sound.py`). Seconds count from the start of the finished video,
  so add 2.3 to the design's own times for the challenge. Write numbers and odd names the way they are spoken. If `render` warns that
  the voice could not be installed, post with music only and say so in the report.
- Carousel: `{"brand", "bank_id", "pages": [{"html": "x.html", "slide": 1}, ...]}`; one html file holds all slides as `.slide` with ids 1, 2, ...
- LinkedIn text post (`L10`): no spec. `create_post` with `commentary` only: one moment, the problem in it, the steps that fix it.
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
- Instagram carousel: `create_carousel_post` {`image_urls` (the `-p1.png` ... files in order), `caption`, `is_ai_generated`: true}.
- Challenge Reel on LinkedIn: `create_video_post` {`video_url`, `title`, `commentary`}. Commentary opens with "Day N of ...", then 40 to 120 useful words.
- `youtube`: `upload_video` {`video_url`, `title` (90 characters at most, ending in " #Shorts"), `description` (2 lines and the site URL),
  `privacy_status`: "public", `made_for_kids`: false, `category_id`: "27", or "22" for lj}.

Retry a failed post once at most, and only if the error shows nothing was published. Never retry a YouTube quota error; log `error: quota`.

**7. Log.** Write the results as JSON (fields at the top of `automation/day.py`) and run `python3 automation/day.py log FILE`. `format` is
the bank id. A challenge
episode uses the same topic (`day-<N>-<slug>`) and format id on all three platforms; a carousel's topic is `carousel-<slug>`, its id
`X<YYMMDD>-ig-<brand>-car` with `"kind": "carousel"` in `new`. An experiment gets the id `X<YYMMDD>-li`, `-yt` or `-ig-<brand>` plus `"new"` with an `idea` that says what is new.

**8. Report.** A short table (brand, platform, topic, format, result, link or id), then what was new today, anything that failed or was
skipped, and any warning from step 2. On Mondays add what the review changed.
