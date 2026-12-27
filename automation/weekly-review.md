# Monday review

Do this in the main run, after the metrics are in and before planning.

1. **Judge.** `python3 automation/optimize.py review <today> --apply`. It promotes, crowns and retires by the rules in the
   bank and judges the week's experiments. A single post needs about 2.4 times its account's normal to earn a place, so
   most one-day experiments retire. That is expected.
2. **Promote.** For a video experiment that moved to `testing`, copy its `.js` from `daily/DATE/` to `templates/designs/<name>.js`,
   make its text come from the spec instead of being fixed, and set `"design": "<name>"` on its bank entry. For a LinkedIn
   image that earned it, add the layout to `templates/post-image.html` as a new `kind`.
3. **Learn from topics.** Read the most-viewed list in `day.py start` and the hooks in `post-log.csv`. Write the two or three
   patterns you can actually support to `automation/lessons.md`, replacing old ones, with the evidence beside each.
   Most posts get under 20 views, so say when a pattern rests on a handful of posts.
   Then the story videos: `python3 automation/story.py report` and `python3 automation/story.py evolve <today>`. Where it says a lever has room, add one new value to
   `story-bank.json` that differs in kind, built on what the best stories share. Read the scripts in `stories.csv` too: the subject may matter more than the levers. If `T01` was
   retired by the review, story videos do worse than coded ones: they stop by themselves, so tell Hasan, with the numbers.
   Then the Bobby ad: `python3 automation/bobby.py report`. Once an angle or telling has 5 or more posts and is clearly the weakest, set it to `retired` in `bobby-bank.json` and add one
   new idea in its place. Hasan asked for this ad, so a weak score changes the script, never stops the ad.
4. **Restock facts.** `automation/facts.json` needs at least 2 unused facts per brand. Find real data with web search and open the
   page before using it. Prefer government statistics, central banks, large polls and standards bodies over vendor blogs.
   Copy digits exactly and fill in every field the existing entries have, including `checked` (today) and `used` (empty).
   Leave out figures you could not read on the page, and anything about deaths, disasters or party politics.
5. **Keep the bank lean.** Stay within `max_live_reel` and `max_live_linkedin`; over that, retire the weakest judged entry.
   Add a few untried ideas to `backlog` and delete ones that have been used.
6. **Calendar.** Search for holidays, regulation dates and events in the next 8 weeks that matter to these audiences. Add them to
   `automation/calendar.md` with a source link and delete past months.
