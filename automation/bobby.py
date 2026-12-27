#!/usr/bin/env python3
"""LJ Web Management's daily "Bobby" ad: a made-up business owner customers can't find online, then the $49 demo website. Hasan asked for it on
2026-12-26, and on 2026-12-27 for a new person, trade and story each day ("switch it up, keep the story new"). Bobby the roofer was only the first.

  bobby.py turn [DAY]     today's angle and telling, whether it is coded or a Higgsfield video, and the people, trades and scripts already used (do not repeat them)
  bobby.py add FILE.json  after posting: {"person","trade","angle","telling","made_with": "code"|"higgsfield","hook","script"} -> bobby.csv
  bobby.py report         what each angle and telling has earned so far

It learns like story.py: a post's views against LJ's own normal on each platform, averaged, then a random draw from what each value
could plausibly be worth, so good ones come back more often and new ones still get tried. Values of the last two posts sit out.
Higgsfield at most once in any 7 days, never on a day LJ already has a Higgsfield story video. That limit is Hasan's: do not raise it.
"""
import csv, json, math, random, statistics, sys
from collections import defaultdict
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent))
import optimize as o
import story

HERE = Path(__file__).resolve().parent
BANK, MADE = HERE / "bobby-bank.json", HERE / "bobby.csv"
FID, LEVERS = "B01", ("angle", "telling")
FIELDS = ["date", "person", "trade", *LEVERS, "made_with", "hook", "script"]
bank = lambda: json.loads(BANK.read_text())["levers"]


def made():
    return list(csv.DictReader(MADE.open(newline=""))) if MADE.exists() else []


def results(day):
    got, per = defaultdict(list), defaultdict(list)
    for r, _, lr in o.post_ratios(json.loads(o.BANK.read_text()), day):
        if r["format"] == FID:
            got[r["date"]].append(lr)
    scored = [(m, statistics.mean(got[m["date"]])) for m in made() if m["date"] in got]
    usual = statistics.mean(x for _, x in scored) if scored else 0
    for m, x in scored:
        for lv in LEVERS:
            per[(lv, m[lv])].append(x - usual)
    return per


def higgsfield(day, rows):
    """Coded ads run for a week first; after that at most one Higgsfield version in any 7 days."""
    if not rows or o.d(rows[0]["date"]) > day - timedelta(days=7) or "lj" in story.turns_of(day):
        return False
    return not any(m["made_with"] == "higgsfield" and o.d(m["date"]) > day - timedelta(days=7) for m in rows)


def turn(day):
    rows = [m for m in made() if m["date"] < str(day)]
    b, per, rng, pick = bank(), results(day), random.Random(f"bobby{day}"), {}
    for lv in LEVERS:
        live = [v for v, e in b[lv].items() if e["status"] == "live"]
        free = [v for v in live if v not in {m[lv] for m in rows[-2:]}] or live
        pick[lv] = max(free, key=lambda v: rng.gauss(*story.belief(per[(lv, v)])))
    return {**pick, "how": {lv: b[lv][v]["how"] for lv, v in pick.items()}, "make_with": "higgsfield" if higgsfield(day, rows) else "code",
            "used_people": [m["person"] for m in rows[-60:]], "used_trades": [m["trade"] for m in rows[-30:]], "last_scripts": [m["script"] for m in rows[-15:]]}


def report(day):
    per = results(day)
    print(f"Bobby posts: {len(made())}. Result 1.00 = the average Bobby post. Under 5 posts, treat a number as noise.")
    for lv in LEVERS:
        for v, e in bank()[lv].items():
            print(f"  {lv:8} {v:18} {e['status']:8} n={len(per[(lv, v)])} result={math.exp(story.belief(per[(lv, v)])[0]):.2f}")


def add(path):
    m, day = json.loads(Path(path).read_text()), datetime.now(ZoneInfo("America/Chicago")).date()
    if any(x["date"] == str(day) for x in made()):
        return print("today's Bobby post is already recorded")
    assert m["made_with"] in ("code", "higgsfield") and all(m[lv] in bank()[lv] for lv in LEVERS), m
    assert m.get("person") and m.get("trade") and m["script"] not in {x["script"] for x in made()}, "needs a person, a trade and a script not used before"
    new = not MADE.exists()
    with MADE.open("a", newline="") as f:
        w = csv.DictWriter(f, FIELDS, lineterminator="\n", extrasaction="ignore")
        if new: w.writeheader()
        w.writerow({**m, "date": day})
    print("recorded")


if __name__ == "__main__":
    a = sys.argv[1:] or [""]
    day = o.d(a[1]) if len(a) > 1 and a[0] != "add" else datetime.now(ZoneInfo("America/Chicago")).date()
    if a[0] == "turn": print(json.dumps(turn(day), indent=1, ensure_ascii=False))
    elif a[0] == "report": report(day)
    elif a[0] == "add" and len(a) == 2: add(a[1])
    else: sys.exit(__doc__)
