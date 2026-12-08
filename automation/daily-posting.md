# Daily problem/fix posting: 4 brands × 3 platforms

The scheduled task follows this file every day. Each brand gets one topic a day:
a real problem its audience has and how the business solves it.

- **LinkedIn**: text post with a link card
- **Instagram**: Reel (the day's video)
- **YouTube**: the same video as a Short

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
- LinkedIn: 80–180 words, hook in line 1, short paragraphs, one CTA, 2–3 hashtags at the end.
  Use `create_post` with `commentary`, `link` = the brand site, `link_title` = brand name.
- Instagram caption: 2–4 short lines (problem → fix → CTA "link in bio"), then 4–6 hashtags.
- YouTube Short: `title` ≤ 90 characters ending in ` #Shorts`; `description` = 2–3 lines plus
  the brand site URL; `privacy_status` "public"; `made_for_kids` false; `category_id` "27"
  (Education) for ict, cei and ai-skills, "22" for lj.

## Steps for each run

1. `git clone --depth 1 https://github.com/LJ-Web-Management/socialmedia` (push access needed).
   `pip install playwright --break-system-packages` if Playwright is missing.
2. Today = the current date in America/Chicago. If `post-log.csv` already has rows for today
   with status `posted` for a brand/platform, don't post that one again.
3. For each brand, write a reel spec (see `templates/render_reel.py` for keys and limits), then
   `python3 templates/render_reel.py spec.json daily/YYYY-MM-DD/<brand>-<topic-slug>.mp4`.
   This makes an animated 18 s Reel with music (about a minute per reel).
   Exit code 2 = text too long: shorten and render again. Look at the cover JPG before using it.
4. Commit the videos, covers and specs; `git push`. Then check each raw URL with
   `curl -sI` until it returns 200:
   `https://raw.githubusercontent.com/LJ-Web-Management/socialmedia/main/daily/YYYY-MM-DD/<file>`
5. Post through Windsor (`execute_action`), for each brand:
   - LinkedIn `linkedin_organic` / `create_post`
   - Instagram `instagram` / `create_video_post` with `video_url`, `caption`, `cover_url` = the cover
     JPG raw URL, `share_to_feed` true, `is_ai_generated` true (adds Instagram's AI info label;
     it can only be set when the post is created, so never leave it out)
   - YouTube `youtube` / `upload_video` with the same `video_url`
   If one post fails, log it and carry on with the rest. Retry a failed post once at most.
   YouTube quota errors: don't retry, log `error: quota`.
6. Append one row per post to `automation/post-log.csv`, commit and push.
7. Finish with a short summary: what posted where (with links/ids) and anything that failed.

Never delete or rename files under `daily/`: posts load them by URL.
