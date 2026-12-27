#!/usr/bin/env python3
"""The mechanical half of a daily run, so the run spends its effort on ideas.

  day.py start [DAY]       what still has to be posted, the plan, topics and designs already used, unused facts, calendar
  day.py render [DAY]      renders every new or changed spec in daily/DAY/ and writes one contact sheet to look at
  day.py publish [DAY]     commits, pushes, deletes videos that left the example pool, waits until every media URL answers 200, prints the URLs
  day.py log RESULTS.json  adds rows to post-log.csv, new formats to the bank, marks facts used, refreshes the report, pushes

RESULTS.json: a list of
  {"brand", "platform", "topic", "format", "status": "posted" | "error: ...", "id", "hook", "notes",
   "fact": "<facts.json id, if used>", "new": {"idea": "...", "design" or "kind"/"style": ...}}   # new = an experiment
Topic of a series post: day-<N>-<slug>; of LJ's daily Bobby ad: bobby-<slug>; of an Instagram carousel: carousel-<slug>; of a post Hasan asked for on top: extra-<slug>. DAY defaults to today in Chicago.
"""
import csv, json, os, subprocess, sys, tempfile, time, urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent))
import bobby
import optimize as o
import story

ROOT = Path(__file__).resolve().parent.parent
RAW = "https://raw.githubusercontent.com/LJ-Web-Management/socialmedia/"
MEDIA = os.environ.get("MEDIA_BRANCH", "media")
KEEP = 2   # videos kept per format still in use
FACTS, CAL = ROOT / "automation/facts.json", ROOT / "automation/calendar.md"
PLATS = ("linkedin", "instagram", "youtube")
NOW = datetime.now(ZoneInfo("America/Chicago"))
SERIES_START = "2026-12-24"   # "Day N of ..." challenge; the four Day 1 clips of 2026-12-23 were a trial and do not count
series = lambda r: next((k for k in ("day", "carousel", "extra", "bobby") if r["topic"].startswith(k + "-")), "main")   # one post of each kind per brand, platform and day


def git(*a, check=True):
    return subprocess.run(["git", *a], cwd=ROOT, check=check, capture_output=True, text=True).stdout


def push(msg, *paths):
    git("add", *paths)
    if git("diff", "--cached", "--name-only"):
        git("commit", "-qm", msg + "\n\nCo-Authored-By: Claude <noreply@anthropic.com>")
    for i in range(3):
        git("pull", "-q", "--rebase", "--autostash", check=False)
        if subprocess.run(["git", "push", "-q"], cwd=ROOT).returncode == 0:
            return
        time.sleep(3 * (i + 1))
    sys.exit("PUSH FAILED: do not post media that is not public yet")


def videos(day):
    """Videos live on the "media" branch: one commit, replaced on every push, so a deleted video really frees its space.
    Kept: the last 2 days, plus the newest KEEP videos of every format still in use (the example pool). The platforms host
    their own copy of a post's video, so posts are not affected. Specs and covers stay on main."""
    for i in range(3):
        if subprocess.run(["git", "fetch", "-q", "--depth", "1", "origin", f"+refs/heads/{MEDIA}:refs/remotes/origin/{MEDIA}"], cwd=ROOT).returncode == 0:
            break
        time.sleep(3 * (i + 1))
    else:   # never rebuild the branch from a list we could not read: that would delete every video
        sys.exit("could not read the media branch: nothing was changed, do not post videos")
    old = [x for x in git("ls-tree", "-r", "--name-only", f"origin/{MEDIA}", check=False).split("\n") if x.endswith(".mp4")]
    new = [str(f.relative_to(ROOT)) for f in (ROOT / "daily" / str(day)).glob("*.mp4")]
    bank = json.loads(o.BANK.read_text())
    live = {e["id"] for g in ("reel", "linkedin") for e in bank[g] if e["status"] != "retired"}
    keep, per = [], defaultdict(int)
    for v in sorted(set(old) | set(new), reverse=True):   # newest day first
        spec = (ROOT / v).with_suffix(".json")
        fid = json.loads(spec.read_text()).get("bank_id") if spec.exists() else None
        if v.split("/")[1] >= str(day - timedelta(days=1)):
            keep.append(v)
        elif fid in live and per[fid] < KEEP:
            keep.append(v)
        else:
            continue
        per[fid] += 1
    if set(keep) == set(old) and not new:
        return
    env = {**os.environ, "GIT_INDEX_FILE": tempfile.mktemp()}
    run = lambda *a, i=None: subprocess.run(["git", *a], cwd=ROOT, env=env, input=i, check=True, capture_output=True, text=True).stdout.strip()
    have = {x.split("\t")[1]: x.split()[2] for x in git("ls-tree", "-r", f"origin/{MEDIA}", check=False).split("\n") if x}
    run("update-index", "--add", "--index-info", i="".join(
        f"100644 {run('hash-object', '-w', v) if v in new else have[v]}\t{v}\n" for v in keep))
    commit = run("commit-tree", run("write-tree"), "-m", f"Videos in use {day}")
    if subprocess.run(["git", "push", "-q", "--force", "origin", f"{commit}:refs/heads/{MEDIA}"], cwd=ROOT).returncode:
        sys.exit("PUSH FAILED (videos): do not post")
    print(f"videos kept: {len(keep)}, deleted: {len(set(old) - set(keep))}")


url = lambda f: RAW + (MEDIA + "/" if f.suffix == ".mp4" else "main/") + str(f.relative_to(ROOT))


def start(day):
    log = o.load_log()
    done = {(r["brand"], r["platform"], series(r)) for r in log if r["date"] == str(day) and r["status"] == "posted" or r["date"] == str(day) and "quota" in r["status"]}
    main = [f"{b}/{p}" for b in o.BRANDS for p in PLATS if (b, p, "main") not in done]
    due = (["cei", "ai-skills"], ["ict", "lj"])[day.toordinal() % 2]   # carousels: two brands a day, taking turns
    car = [b for b in due if (b, "instagram", "carousel") not in done]
    ser = [f"{b}/{p}" for b in o.BRANDS for p in PLATS if (b, p, "day") not in done]
    bob = [f"lj/{p}" for p in PLATS if ("lj", p, "bobby") not in done]
    evening = NOW.hour >= 16 or day != NOW.date()
    print(f"# {day} {day:%A}\nTODO main: {', '.join(main) or 'done'}\nTODO carousel (Instagram): {', '.join(car) or 'done'}\nTODO series: "
          + ((", ".join(ser) or "done") if evening else "not now, the evening run does it")
          + "\nTODO Bobby ad: " + ((", ".join(bob) or "done") if evening else "not now, the evening run does it"))
    if not main and not car and (not (ser or bob) or not evening):
        return print("Nothing to post. Stop here.")
    if bob and evening:
        print("\n## Bobby ad today (LJ only; see The Bobby ad)\n" + json.dumps(bobby.turn(day), indent=1, ensure_ascii=False))
    if main:
        print(f"\nMeasure posts dated {day - timedelta(days=7)} to {day - timedelta(days=3)}"
              + ("\nMONDAY: also do automation/weekly-review.md" if day.weekday() == 0 else ""))
        plan = o.pick(day)
        print("\n## Plan\n" + "\n".join(f"{b}: reel {json.dumps(plan[b]['reel'])}\n   linkedin {json.dumps(plan[b]['linkedin'])}" for b in o.BRANDS)
              + f"\nexperiments: {json.dumps(plan['experiments'])}")
        st = [s for s in story.turns(day) if s["on"]]
        if st:
            print(f"\n## Story videos today: {' and '.join(s['brand'] for s in st)} (each replaces that brand's planned reel AND linkedin post above; the other brands keep their plan)\n"
                  + json.dumps(st, indent=1, ensure_ascii=False) + "\nstory hooks already used: " + json.dumps([s["hook"] for s in story.stories()][-40:], ensure_ascii=False))
    n = {b: len({r["topic"] for r in log if r["brand"] == b and series(r) == "day" and r["status"] == "posted" and SERIES_START <= r["date"] < str(day)}) + 1 for b in o.BRANDS}
    print("\n## Series day number\n" + ", ".join(f"{b}: Day {k}" for b, k in n.items()))
    print("\n## Topics used in the last 60 days (do not repeat)")
    for b in o.BRANDS:
        print(f"{b}: " + ", ".join(sorted({r["topic"] for r in log if r["brand"] == b and r["date"] >= str(day - timedelta(days=60))})))
    bank = json.loads(o.BANK.read_text())
    ex = [e for g in ("reel", "linkedin") for e in bank[g] if e["id"].startswith("X")]
    print("\n## Already tried (an experiment must differ in kind)\n" + "\n".join(f"- {e['idea'][:130]}" for e in ex[-30:]))
    print("designs in templates/designs: " + ", ".join(p.stem for p in sorted((ROOT / "templates/designs").glob("*.js"))))
    print("untried ideas: " + "; ".join(bank["backlog"]))
    if main:
        print("\n## Unused facts (automation/facts.json)")
        for f in json.loads(FACTS.read_text()):
            if not f["used"]:
                print(f"- {f['id']} ({', '.join(f['brands'])}): {f['measures']}")
    print("\n## Calendar")
    want = {day.strftime("## %B %Y"), (day + timedelta(days=14)).strftime("## %B %Y")}
    print("\n".join(s.strip() for s in ("\n" + CAL.read_text()).split("\n## ") if "## " + s.split("\n")[0].strip() in want))
    best(log)


def best(log):
    bank_ids, views = {}, {}
    for m in csv.DictReader(o.METRICS.open()):
        views[(m["platform"], m["post_id"])] = float(m["views"])
    rows = [(views[k], r) for r in log if r["status"] == "posted" and (k := (r["platform"], o.norm_id(r["platform"], r["post_id_or_url"]))) in views]
    print("\n## Most viewed posts so far (learn from the topic and hook, not only the look)")
    for p in PLATS:
        print(f"{p}: " + "; ".join(f"{int(v)} {r['brand']} {r['topic']} [{r['format']}]" for v, r in sorted((x for x in rows if x[1]["platform"] == p), key=lambda x: -x[0])[:5]))


def render(day):
    d, tmp = ROOT / "daily" / str(day), Path(tempfile.mkdtemp())
    jobs = []
    for spec in sorted(d.glob("*.json")):
        s = json.loads(spec.read_text())
        img = any(k in s for k in ("kind", "html", "pages"))
        out = spec.with_suffix(".png" if img else ".mp4")
        made = out.with_name(out.stem + "-p1.png") if s.get("pages") else out
        newest = max(f.stat().st_mtime for f in [spec] + [spec.parent / x[k] for x in [s, *s.get("pages", [])] for k in ("design", "html") if str(x.get(k, "")).endswith((".js", ".html"))])
        if made.exists() and made.stat().st_mtime > newest and not (tmp.parent / f"bad-{spec.stem}").exists():
            continue
        jobs.append((spec, out, img))

    if any(json.loads(j[0].read_text()).get("say") for j in jobs):
        sys.path.insert(0, str(ROOT / "templates"))
        import reel_sound
        reel_sound.setup()   # once, before the parallel renders

    def one(j):
        spec, out, img = j
        r = subprocess.run([sys.executable, ROOT / "templates" / ("render_image.py" if img else "render_reel.py"), spec, out], capture_output=True, text=True)
        flag = tmp.parent / f"bad-{spec.stem}"
        flag.touch() if r.returncode else flag.unlink(missing_ok=True)
        return spec.name, r.returncode, (r.stdout + r.stderr[-600:]).strip()
    with ThreadPoolExecutor(2) as ex:
        res = list(ex.map(one, jobs))
    for name, rc, text in res:
        print(("OK   " if rc == 0 else "FIX  ") + name + ("" if rc == 0 else "\n     " + text))
    from PIL import Image
    H, strips, pics = 620, [], []
    for spec, out, img in jobs:
        ims = []
        if img:
            ims = [Image.open(f) for f in (sorted(d.glob(out.stem + "-p*.png")) or [out]) if f.exists()]
        elif out.exists():
            dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out], capture_output=True, text=True).stdout)
            for i, k in enumerate((0, .22, .42, .62, .95)):
                f = tmp / f"{out.stem}{i}.png"
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{dur * k:.2f}", "-i", out, "-frames:v", "1", f])
                ims += [Image.open(f)] if f.exists() else []
        (pics.extend if img else strips.append)([i.convert("RGB").resize((int(i.width * H / i.height), H)) for i in ims])
    strips = [s for s in strips if s] + [pics[i:i + 4] for i in range(0, len(pics), 4)]
    for n in range(0, len(strips), 4):
        part = strips[n:n + 4]
        sheet = Image.new("RGB", (max(sum(i.width + 10 for i in s) for s in part), len(part) * (H + 10)), "#888")
        for y, s in enumerate(part):
            x = 0
            for i in s:
                sheet.paste(i, (x, y * (H + 10))); x += i.width + 10
        f = tmp / f"sheet{n // 4 + 1}.jpg"; sheet.save(f, quality=85)
        print("LOOK AT", f)
    sys.exit(2 if any(rc for _, rc, _ in res) else 0)


def publish(day):
    push(f"Daily media {day}", f"daily/{day}", "automation", "templates")
    videos(day)
    files = [f for f in sorted((ROOT / "daily" / str(day)).iterdir()) if f.suffix in (".mp4", ".jpg", ".png", ".pdf")]
    waiting, end = list(files), time.time() + 100
    while waiting and time.time() < end:
        still = []
        for f in waiting:
            try:
                urllib.request.urlopen(urllib.request.Request(url(f), method="HEAD"), timeout=15)
            except Exception:
                still.append(f)
        waiting = still
        time.sleep(4 if waiting else 0)
    for f in files:
        print("NOT PUBLIC" if f in waiting else "200", url(f))
    sys.exit(1 if waiting else 0)


def log_results(path):
    day = NOW.date()
    log, bank, facts = o.load_log(), json.loads(o.BANK.read_text()), json.loads(FACTS.read_text())
    have = {(r["date"], r["brand"], r["platform"], series(r)) for r in log if r["status"] == "posted"}
    ids = {e["id"] for g in ("reel", "linkedin") for e in bank[g]}
    rows = []
    for r in json.loads(Path(path).read_text()):
        assert r["brand"] in o.BRANDS and r["platform"] in PLATS and r["format"] and r["topic"], r
        if (str(day), r["brand"], r["platform"], series(r)) in have:
            print("already logged, skipped:", r["brand"], r["platform"], r["topic"]); continue
        if r.get("new") and r["format"] not in ids:
            bank["linkedin" if r["platform"] == "linkedin" else "reel"].append(
                {"id": r["format"], "status": "experiment", "platform": r["platform"], "added": str(day), "window": None, **r["new"]})
            ids.add(r["format"])
        if r["format"] not in ids:
            sys.exit(f"unknown format {r['format']}: use a bank id, or add \"new\" with its idea")
        for f in facts:
            if f["id"] == r.get("fact") and r["status"] == "posted":
                f["used"].append(str(day))
        notes = "; ".join(x for x in ("experiment" if r.get("new") else "", r.get("hook", ""), r.get("notes", "")) if x)
        rows.append([day, r["brand"], r["platform"], r["topic"], r["status"], r.get("id", ""), notes, r["format"]])
    with o.LOG.open("a", newline="") as f:
        csv.writer(f, lineterminator="\n").writerows(rows)
    o.BANK.write_text(json.dumps(bank, indent=2, ensure_ascii=False) + "\n")
    FACTS.write_text("[\n" + ",\n".join(json.dumps(f, ensure_ascii=False) for f in facts) + "\n]\n")
    import contextlib, io
    with contextlib.redirect_stdout(io.StringIO()):
        o.review(day, False)
    push(f"Post log {day}", "automation")
    print(f"logged {len(rows)} rows and pushed")


if __name__ == "__main__":
    a = sys.argv[1:] or [""]
    if a[0] == "log" and len(a) == 2:
        log_results(a[1])
    elif a[0] in ("start", "render", "publish"):
        {"start": start, "render": render, "publish": publish}[a[0]](o.d(a[1]) if len(a) > 1 else NOW.date())
    else:
        sys.exit(__doc__)
