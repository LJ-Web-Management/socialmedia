#!/usr/bin/env python3
"""Score the format bank from real views and pick today's formats.

  python3 automation/optimize.py ingest ROWS.csv --measured YYYY-MM-DD
      ROWS.csv lines: platform,post_id,views   (platform = instagram | youtube | linkedin)
      Post ids not in post-log.csv are ignored. Appends to automation/metrics.csv.
  python3 automation/optimize.py review YYYY-MM-DD [--apply]
      Scores every bank entry, writes automation/format-report.md. With --apply, also changes
      statuses in format-bank.json (testing->active, ->winner, ->retired) by the rules in the bank.
  python3 automation/optimize.py pick YYYY-MM-DD
      Prints today's reel + LinkedIn format for each brand as JSON, plus "experiments": the one
      account per platform (linkedin, instagram, youtube) that tries something new today. The three
      slots go to three different brands and rotate daily so every brand gets them.

Status "experiment" = a one-day trial invented by the daily run (never picked by pick). The review
judges it once it has a scored post: score >= winner_at -> "testing" (joins the rotation), else "retired".

Score = how a post did against that brand's own normal on that platform:
(views + 1) / (median views of the brand's posts on that platform over the previous 30 days + 1).
A format's score is the geometric mean of its posts' ratios. 1.0 = average, 1.3 = 30% better.
Only posts at least min_post_age_days old count (views keep growing for a few days).
"""
import csv, json, math, random, statistics, sys
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BANK, LOG, METRICS, REPORT = ROOT / "format-bank.json", ROOT / "post-log.csv", ROOT / "metrics.csv", ROOT / "format-report.md"
BRANDS = ["ict", "cei", "ai-skills", "lj"]
LIVE = {"testing", "active", "winner", "seasonal"}

d = date.fromisoformat


def norm_id(platform, pid):
    pid = (pid or "").strip()
    if platform == "youtube" and "v=" in pid:
        pid = pid.split("v=")[1].split("&")[0]
    return pid


def load_log():
    with LOG.open(newline="") as f:
        return [r for r in csv.DictReader(f)]


def in_window(entry, day):
    w = entry.get("window")
    if not w:
        return True
    md = day.strftime("%m-%d")
    a, b = w
    return a <= md <= b if a <= b else (md >= a or md <= b)


def scores(bank, today):
    rules = bank["rules"]
    log = [r for r in load_log() if r["status"] == "posted" and r.get("format")]
    meta = {(r["platform"], norm_id(r["platform"], r["post_id_or_url"])): r for r in log}
    latest = {}
    if METRICS.exists():
        with METRICS.open(newline="") as f:
            for m in csv.DictReader(f):
                k = (m["platform"], m["post_id"])
                if k in meta and (d(m["measured_on"]) - d(m["post_date"])).days >= rules["min_post_age_days"]:
                    if k not in latest or m["measured_on"] >= latest[k][0]:
                        latest[k] = (m["measured_on"], float(m["views"]))
    posts = [(meta[k], k[0], v) for k, (_, v) in latest.items()]
    by_bp = defaultdict(list)
    for r, plat, v in posts:
        by_bp[(r["brand"], plat)].append((d(r["date"]), v))
    out = defaultdict(lambda: {"logs": [], "ch": defaultdict(list)})
    for r, plat, v in posts:
        pd_ = d(r["date"])
        ref = [x for dd, x in by_bp[(r["brand"], plat)] if pd_ - timedelta(days=rules["baseline_window_days"]) <= dd <= pd_]
        if len(ref) < 3:
            ref = [x for _, x in by_bp[(r["brand"], plat)]]
        lr = math.log((v + 1) / (statistics.median(ref) + 1))
        out[r["format"]]["logs"].append(lr)
        out[r["format"]]["ch"][plat].append(lr)
    res = {}
    for fid, o in out.items():
        g = lambda xs: round(math.exp(sum(xs) / len(xs)), 2) if xs else None
        res[fid] = {"n": len(o["logs"]), "score": g(o["logs"]), **{p: g(xs) for p, xs in o["ch"].items()}}
    uses = defaultdict(int)
    for r in load_log():
        if r["status"] == "posted" and r.get("format"):
            uses[r["format"]] += 1
    return res, uses


def review(today, apply):
    bank = json.loads(BANK.read_text())
    R = bank["rules"]
    sc, uses = scores(bank, today)
    changes = []
    for group in ("reel", "linkedin"):
        for e in bank[group]:
            s = sc.get(e["id"], {})
            n, score = s.get("n", 0), s.get("score")
            if e["status"] in ("retired",) or score is None:
                continue
            new = e["status"]
            if e["status"] == "experiment":
                new = "testing" if score >= R["winner_at"] else "retired"
            elif n >= R["retire_min_uses"] and score < R["retire_below"] and e["id"] not in ("R01", "L01"):
                new = "retired"
            elif n >= R["min_uses_to_judge"] and score >= R["winner_at"] and e["status"] != "seasonal":
                new = "winner"
            elif n >= R["min_uses_to_judge"] and e["status"] == "testing":
                new = "active"
            elif e["status"] == "winner" and score < 1.0:
                new = "active"
            if new != e["status"]:
                changes.append(f"{e['id']}: {e['status']} -> {new} (score {score}, n {n})")
                if apply:
                    e["status"] = new
                    e.setdefault("history", []).append(f"{today}: {new} (score {score}, n {n})")
    if apply:
        bank["updated"] = str(today)
        BANK.write_text(json.dumps(bank, indent=2) + "\n")
    lines = [f"# Format report ({today})", "",
             "Score = views against the brand's own normal on that platform (1.00 = average). "
             f"n = scored posts (at least {R['min_post_age_days']} days old). Uses = all posts with this format.", ""]
    for group, chans in (("reel", ("instagram", "youtube")), ("linkedin", ("linkedin",))):
        lines += [f"## {group.capitalize()} formats", "",
                  "| id | status | design | uses | n | score | " + " | ".join(chans) + " |",
                  "|---|---|---|---|---|---|" + "---|" * len(chans)]
        for e in sorted(bank[group], key=lambda e: -(sc.get(e["id"], {}).get("score") or 0)):
            s = sc.get(e["id"], {})
            design = f"{e.get('format', e.get('kind'))} / {e.get('look', e.get('style'))}"
            lines.append(f"| {e['id']} | {e['status']} | {design} | {uses.get(e['id'], 0)} | {s.get('n', 0)} | {s.get('score', '-')} | "
                         + " | ".join(str(s.get(c, '-')) for c in chans) + " |")
        lines.append("")
    lines += ["## Status changes" + (" applied" if apply else " suggested"), ""] + ([f"- {c}" for c in changes] or ["- none"])
    REPORT.write_text("\n".join(lines) + "\n")
    print("\n".join(lines))


def pick(today):
    bank = json.loads(BANK.read_text())
    R = bank["rules"]
    sc, _ = scores(bank, today)
    log = load_log()
    yday = {(r["brand"], r["platform"]): r.get("format") for r in log if r["date"] == str(today - timedelta(days=1))}
    rng = random.Random(str(today))
    plan = {b: {} for b in BRANDS}
    for group, plat in (("reel", "instagram"), ("linkedin", "linkedin")):
        pool = [e for e in bank[group] if e["status"] in LIVE and in_window(e, today)]
        taken, styles_today = set(), defaultdict(int)
        for b in BRANDS:
            def weight(e):
                s = sc.get(e["id"], {})
                w = 3.0 if s.get("n", 0) < R["min_uses_to_judge"] else max(s["score"], 0.2)
                if e["status"] == "winner":
                    w *= 1.5
                if e.get("window"):
                    w *= 1.5
                if e["id"] in ("R01", "L01"):      # the control stays in rotation as the yardstick
                    w = max(w, 1.0)
                fam = e.get("style") or e.get("kind")  # variety: a style already used today gets picked less
                return w * (.35 ** styles_today[fam])
            cands = [e for e in pool if e["id"] != yday.get((b, plat)) and e["id"] not in taken] or \
                    [e for e in pool if e["id"] != yday.get((b, plat))] or pool
            ws = [weight(e) for e in cands]
            e = rng.choices(cands, ws)[0]
            taken.add(e["id"])
            styles_today[e.get("style") or e.get("kind")] += 1
            plan[b][group] = {k: e.get(k) for k in ("id", "format", "look", "kind", "style", "idea") if e.get(k)}
    plan["experiments"] = experiment_slots(today)
    print(json.dumps(plan, indent=1))


def experiment_slots(day):
    """One brand per platform tries something new today; three different brands, rotating daily."""
    i = day.toordinal() % len(BRANDS)
    return {plat: BRANDS[(i + k) % len(BRANDS)] for k, plat in enumerate(("linkedin", "instagram", "youtube"))}


def ingest(path, measured):
    log = load_log()
    meta = {(r["platform"], norm_id(r["platform"], r["post_id_or_url"])): r for r in log if r["status"] == "posted"}
    new = not METRICS.exists()
    n = 0
    with METRICS.open("a", newline="") as f:
        w = csv.writer(f)
        if new:
            w.writerow(["measured_on", "post_date", "brand", "platform", "post_id", "format", "views"])
        for line in Path(path).read_text().splitlines():
            parts = [p.strip() for p in line.split(",")]
            if len(parts) != 3 or not parts[2].replace(".", "").isdigit():
                continue
            plat, pid, views = parts[0], norm_id(parts[0], parts[1]), parts[2]
            r = meta.get((plat, pid))
            if r:
                w.writerow([measured, r["date"], r["brand"], plat, pid, r.get("format", ""), views])
                n += 1
    print(f"ingested {n} rows")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    if a[0] == "ingest":
        ingest(a[1], a[a.index("--measured") + 1])
    elif a[0] == "review":
        review(d(a[1]), "--apply" in a)
    elif a[0] == "pick":
        pick(d(a[1]))
    else:
        sys.exit(__doc__)
