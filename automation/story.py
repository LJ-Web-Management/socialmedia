#!/usr/bin/env python3
"""The two daily story videos (Higgsfield), for two different brands: a realistic person tells a problem, then how the training (or automation) fixes it. It learns from views.

  story.py turn [DAY]      the two brands whose turn it is, each with its recipe (one value per lever). Same answer all day.
  story.py credits N       before making any: N = Higgsfield balance, or "unknown". Says which brands get a video and which post their normal plan
  story.py add FILE.json   after posting: {"brand","topic","recipe":{...},"hook","script","credits","job_id","fixes"} -> stories.csv
  story.py report          what each lever value has earned so far
  story.py evolve DAY      Mondays: retires at most one proven-weak value per lever, and says which levers need a new idea

How it learns: a story's result is its views against that brand's own normal on each platform (the same measure as
optimize.py, 0 = normal), averaged over the platforms. Each lever value is
compared with the average story and holds the average of its stories, pulled toward
normal while there are few. The pick is a random draw from what each value could plausibly be worth (Thompson sampling), so
new ideas get tried, good ones come back more often and weak ones fade. Two stories a day are slow evidence: it takes weeks
before a difference means anything, and `report` says so.
"""
import csv, json, math, random, statistics, sys
from collections import defaultdict
from datetime import date, datetime
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent))
import optimize as o

HERE = Path(__file__).resolve().parent
BANK, STORIES, CREDITS = HERE / "story-bank.json", HERE / "stories.csv", HERE / "story-credits.json"
COST = 15   # credits for one 15 s video
FID, LEVERS = "T01", ("opening", "presenter", "setting", "ending")
FIELDS = ["date", "brand", "topic", *LEVERS, "hook", "script", "credits", "job_id", "fixes"]
SPREAD, PULL = .6, 2   # how much single stories bounce around (log scale), and how many "normal" stories a new value starts with
bank = lambda: json.loads(BANK.read_text())
turns_of = lambda day: [o.BRANDS[(day.toordinal() + k) % len(o.BRANDS)] for k in (3, 1)]   # the two brands without that day's LinkedIn or YouTube experiment


def stories():
    return list(csv.DictReader(STORIES.open(newline=""))) if STORIES.exists() else []


def results(today):
    got = defaultdict(list)
    for r, _, lr in o.post_ratios(json.loads(o.BANK.read_text()), today):
        if r["format"] == FID:
            got[(r["date"], r["brand"])].append(lr)
    per, scored = defaultdict(list), [(s, statistics.mean(got[(s["date"], s["brand"])])) for s in stories() if (s["date"], s["brand"]) in got]
    usual = statistics.mean([x for _, x in scored]) if scored else 0   # compare stories with stories, or a value would look good just for being used often
    for s, x in scored:
        for lv in LEVERS:
            per[(lv, s[lv])].append(x - usual)
    return per


def belief(xs):
    n = len(xs)
    return sum(xs) / (n + PULL), SPREAD / math.sqrt(n + PULL)


def turns(day):
    """Today's two stories. The second never shares a lever value with the first, so the two videos do not look alike."""
    b, per, made = bank(), results(day), stories()
    e = next(x for x in json.loads(o.BANK.read_text())["reel"] if x["id"] == FID)
    out = []
    for i, brand in enumerate(turns_of(day)):
        done = next((s for s in made if s["date"] == str(day) and s["brand"] == brand), None)
        rng, rec = random.Random(f"story{day}" + (brand if i else "")), {}
        for lv in LEVERS:
            live = [v for v, x in b["levers"][lv].items() if x["status"] == "live"]
            free = [v for v in live if all(v != t["recipe"][lv] for t in out)] or live
            rec[lv] = done[lv] if done else max(free, key=lambda x: rng.gauss(*belief(per[(lv, x)])))
        out.append({"brand": brand, "on": e["status"] != "retired", "recipe": rec, "how": {lv: b["levers"][lv][v]["how"] for lv, v in rec.items()},
                    "already_made": bool(done)})
    return out


def credits(text, day):
    """Decides from the balance alone, so an empty or unreadable account can never stop the day's posts."""
    try:
        have = max(0.0, float(str(text).replace(",", "")))
        assert math.isfinite(have)
    except (ValueError, AssertionError):
        have = None
    todo = [t["brand"] for t in turns(day) if t["on"] and not t["already_made"]]
    n = 0 if have is None else min(len(todo), int(have // COST))
    spare = 0 if have is None else int((have - n * COST) // COST)
    print("MAKE A STORY VIDEO: " + (", ".join(todo[:n]) or "none"))
    print("POST THE NORMAL PLAN (planned Reel and LinkedIn post): " + (", ".join(todo[n:]) or "none"))
    print(f"remakes affordable today, all brands together: {min(spare, n)}")
    level = "unknown" if have is None else "out" if n < len(todo) else "low" if have < 6 * COST else "ok"   # low = under 3 days of videos
    try:
        old = json.loads(CREDITS.read_text())
    except (OSError, ValueError):
        old = {}
    if not todo:
        return
    since = old["since"] if old.get("level") == level and old.get("since") else str(day)
    CREDITS.write_text(json.dumps({"level": level, "since": since, "checked": str(day), "credits": have}) + "\n")
    if level != "ok":
        print(f"credits: {level} since {since}. " + ("NOTIFY Hasan once today, after posting." if since == str(day) else "Hasan was already told: report only, no notification."))


def report(day):
    b, per = bank(), results(day)
    print(f"stories made: {len(stories())}. Result 1.00 = the average story. Under 5 stories, treat a number as noise.")
    for lv in LEVERS:
        for v, e in sorted(b["levers"][lv].items(), key=lambda x: -belief(per[(lv, x[0])])[0]):
            print(f"  {lv:9} {v:14} {e['status']:8} n={len(per[(lv, v)])} result={math.exp(belief(per[(lv, v)])[0]):.2f}")


def evolve(day):
    b, per, rng = bank(), results(day), random.Random(f"evolve{day}")
    for lv in LEVERS:
        vals = b["levers"][lv]; live = [v for v, e in vals.items() if e["status"] == "live"]
        wins = defaultdict(int)
        for _ in range(4000):
            wins[max(live, key=lambda x: rng.gauss(*belief(per[(lv, x)])))] += 1
        weak = min(live, key=lambda v: wins[v])
        if len(live) > 2 and len(per[(lv, weak)]) >= 6 and wins[weak] / 4000 < .03:
            vals[weak].update(status="retired", why=f"{day}: result {math.exp(belief(per[(lv, weak)])[0]):.2f} over {len(per[(lv, weak)])} stories")
            live.remove(weak); print(f"{lv}: retired {weak}")
        if len(live) < 4:
            print(f"{lv}: has room for a new idea ({len(live)} live). Add one to story-bank.json that differs in kind, based on what the best stories share.")
    BANK.write_text(json.dumps(b, indent=2, ensure_ascii=False) + "\n")


def add(path):
    s, day = json.loads(Path(path).read_text()), datetime.now(ZoneInfo("America/Chicago")).date()
    if any(x["date"] == str(day) and x["brand"] == s["brand"] for x in stories()):
        return print(f"today's {s['brand']} story is already recorded")
    for lv in LEVERS:
        assert s["recipe"][lv] in bank()["levers"][lv], (lv, s["recipe"][lv])
    new = not STORIES.exists()
    with STORIES.open("a", newline="") as f:
        w = csv.DictWriter(f, FIELDS, lineterminator="\n", extrasaction="ignore")
        if new: w.writeheader()
        w.writerow({**s, **s["recipe"], "date": day})
    print("recorded")


if __name__ == "__main__":
    a = sys.argv[1:] or [""]
    day = o.d(a[1]) if len(a) > 1 and a[0] not in ("add", "credits") else datetime.now(ZoneInfo("America/Chicago")).date()
    if a[0] == "turn": print(json.dumps(turns(day), indent=1, ensure_ascii=False))
    elif a[0] == "report": report(day)
    elif a[0] == "evolve": evolve(day)
    elif a[0] == "credits" and len(a) == 2: credits(a[1], day)
    elif a[0] == "add" and len(a) == 2: add(a[1])
    else: sys.exit(__doc__)
