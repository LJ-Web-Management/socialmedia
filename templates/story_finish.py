#!/usr/bin/env python3
"""Turn a raw talking-person clip into a finished Reel: captions, logo watermark, logo ending. Runs in the Higgsfield sandbox
(ffmpeg, Playwright and faster-whisper are there, and it can download the clip; the daily run's own shell cannot).

  python3 templates/story_finish.py spec.json CLIP.mp4 out.mp4

spec: brand, script (the exact words asked for), hook (cover text, 7 words max), cta (*stars* = accent colour)
Writes out.mp4 (1080x1920), out-cover.jpg and out-check.jpg (look at it before posting).
Exit code 2 = do not post: the spoken words differ from the script, or the clip has the wrong shape or no speech.
"""
import difflib, html, json, os, re, subprocess, sys, tempfile, wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
BRAND = {"ict": ("#0E1E33", "#B36B00", "ictraining.us", 420), "cei": ("#0F2A52", "#A06A00", "cei.ictraining.us", 820),
         "ai-skills": ("#0B2545", "#0E7376", "ai-skills.work", 720), "lj": ("#081426", "#0B6FA8", "ljwebmanagement.com", 360)}
END = 2.6
run = lambda *a: subprocess.run([str(x) for x in a], check=True, capture_output=True, text=True).stdout
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())


def timed_words(clip, script):
    """The script's words with the times they are spoken, and how closely the speech matches the script."""
    from faster_whisper import WhisperModel
    segs, _ = WhisperModel("base.en", compute_type="int8").transcribe(str(clip), word_timestamps=True)
    said = [w for s in segs for w in s.words]
    words = script.split()
    if not said:
        return [], 0, ""
    m = difflib.SequenceMatcher(None, [norm(w) for w in words], [norm(w.word) for w in said], autojunk=False)
    t = [None] * len(words)
    for a, b, n in m.get_matching_blocks():
        for k in range(n):
            t[a + k] = (said[b + k].start, said[b + k].end)
    for i, x in enumerate(t):   # a word the recogniser spelled differently: squeeze it between its neighbours
        if x is None:
            lo = t[i - 1][1] if i else said[0].start
            hi = next((y[0] for y in t[i + 1:] if y), said[-1].end)
            t[i] = (lo, max(lo, min(hi, lo + .35)))
    return list(zip(words, t)), m.ratio(), "".join(w.word for w in said).strip()


def groups(tw):
    out, cur = [], []
    for i, (w, t) in enumerate(tw):
        cur.append((w, t))
        if re.search(r"[.!?,:]$", w) or len(cur) == 4 or len(" ".join(x for x, _ in cur)) > 18 or i == len(tw) - 1:
            out.append([" ".join(x for x, _ in cur), cur[0][1][0], cur[-1][1][1]]); cur = []
    i = 1
    while i < len(out):   # no word left alone on screen when it can join the line before it
        if " " not in out[i][0] and len(out[i - 1][0] + out[i][0]) < 32 and not re.search(r"[.!?]$", out[i - 1][0]):
            out[i - 1] = [out[i - 1][0] + " " + out[i][0], out[i - 1][1], out[i][2]]; out.pop(i)
        else:
            i += 1
    for i in range(len(out) - 1):
        out[i][2] = out[i + 1][1] if out[i + 1][1] - out[i][2] < .6 else out[i][2] + .3
    out[0][1] = 0
    out[-1][2] += .5
    return out


def main(spec, clip, out):
    s, out = json.loads(Path(spec).read_text()), Path(out)
    ink, ac, url, logo_w = BRAND[s["brand"]]
    logo = (HERE / f"brand/{s['brand']}-logo.png").as_uri()
    info = json.loads(run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height:format=duration", "-of", "json", clip))
    v = next(x for x in info["streams"] if x["codec_type"] == "video"); dur = float(info["format"]["duration"])
    bad = []
    if abs(v["width"] / v["height"] - 9 / 16) > .02: bad.append(f"not 9:16: {v['width']}x{v['height']}")
    if not any(x["codec_type"] == "audio" for x in info["streams"]): sys.exit("FIX no sound in the clip")
    tw, ratio, said = timed_words(clip, s["script"])
    print(f"speech match {ratio:.2f}\nheard: {said}")
    if ratio < .9: bad.append("the spoken words differ from the script")
    if not tw: sys.exit("FIX no speech found")
    if tw[-1][1][1] > dur - .1: bad.append("the last word may be cut off")
    caps, tmp = groups(tw), Path(tempfile.mkdtemp())
    css = f"""<style>@font-face{{font-family:Sora;font-weight:100 800;src:url({(HERE / 'fonts/sora.woff2').as_uri()})}}
    *{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;font:800 84px/1.12 Sora;letter-spacing:-.03em;text-align:center;color:#fff}}
    .c{{position:absolute;left:90px;right:90px;top:1190px;text-wrap:balance;-webkit-text-stroke:16px #0B0F18;paint-order:stroke fill}}
    .h{{position:absolute;left:80px;right:80px;top:1000px;font-size:112px;text-wrap:balance;-webkit-text-stroke:20px #0B0F18;paint-order:stroke fill}}
    .w{{position:absolute;left:48px;top:1440px;background:rgba(255,255,255,.86);border-radius:22px;padding:14px 20px;display:flex}}.w img{{height:{dict(ict=104, lj=120, cei=96).get(s['brand'], 58)}px}}
    .e{{position:absolute;inset:0;background:#fff;color:{ink};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:70px;padding:0 90px 160px}}
    .e img{{width:{logo_w}px}}.e p{{font-size:92px;text-wrap:balance}}.e b{{font-size:50px;letter-spacing:0;color:{ink}}}.e em{{font-style:normal;color:{ac}}}
    .e small{{position:absolute;bottom:400px;left:0;right:0;font:600 30px Sora;letter-spacing:0;color:#59616E}}</style>"""
    rich = lambda x: re.sub(r"\*([^*]+)\*", r"<em>\1</em>", html.escape(x, quote=False))
    pages = {"wm": f'<div class="w"><img src="{logo}"></div>', "hook": f'<div class="h">{html.escape(s["hook"])}</div>',
             "end": f'<div class="e"><img src="{logo}"><p>{rich(s["cta"])}</p><b>{url}</b><small>Presenter made with AI</small></div>',
             **{f"c{i}": f'<div class="c">{html.escape(g[0], quote=False)}</div>' for i, g in enumerate(caps)}}
    for n, h in pages.items():
        (tmp / f"{n}.html").write_text('<meta charset="utf-8">' + css + h)
    (tmp / "shot.js").write_text("""const {chromium} = require('playwright'); (async () => { const b = await chromium.launch(), g = await b.newPage({viewport: {width: 1080, height: 1920}});
      for (const n of process.argv.slice(3)) { await g.goto('file://' + process.argv[2] + '/' + n + '.html');
        await g.evaluate(() => Promise.all([document.fonts.load('800 84px Sora'), ...[...document.images].map(i => i.decode())]).then(() => 0));
        await g.screenshot({path: process.argv[2] + '/' + n + '.png', omitBackground: true}); } await b.close(); })();""")
    subprocess.run(["node", tmp / "shot.js", tmp, *pages], check=True, env={**os.environ, "NODE_PATH": run("npm", "root", "-g").strip()})
    import numpy as np
    sr = 48000; t = np.arange(int(END * sr)) / sr   # a soft chord under the ending
    chord = sum(np.sin(2 * np.pi * f * t) * np.exp(-1.5 * t) for f in (261.63, 329.63, 392, 523.25)) * np.minimum(1, t / .02) * np.clip((END - t) / .3, 0, 1) * .09
    with wave.open(str(tmp / "end.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((chord * 32767).astype("<i2").tobytes())
    inp, fl, last = ["-i", clip, "-i", tmp / "wm.png"], "[0:v]scale=1080:1920:flags=lanczos,setsar=1,fps=30[v];[v][1:v]overlay[o]", "o"
    for i, (_, a, z) in enumerate(caps):
        inp += ["-i", tmp / f"c{i}.png"]
        fl += f";[{last}][{i + 2}:v]overlay=enable='between(t,{a:.2f},{z - .01:.2f})'[o{i}]"; last = f"o{i}"
    n = len(caps) + 2
    inp += ["-loop", "1", "-t", END, "-i", tmp / "end.png", "-i", tmp / "end.wav"]
    fl += (f";[{last}]format=yuv420p,trim=0:{dur:.3f},setpts=PTS-STARTPTS[a0];[{n}:v]fps=30,setsar=1,format=yuv420p,fade=in:0:6:color=white[a1]"
           f";[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{dur:.3f},loudnorm=I=-14:TP=-2,aresample=48000[s0];[{n + 1}:a]aformat=channel_layouts=stereo[s1];[a0][s0][a1][s1]concat=n=2:v=1:a=1[vo][ao]")
    run("ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", fl, "-map", "[vo]", "-map", "[ao]", "-c:v", "libx264", "-crf", "20", "-preset", "veryfast",
        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", out)
    run("ffmpeg", "-v", "error", "-y", "-ss", .3, "-i", clip, "-i", tmp / "hook.png", "-i", tmp / "wm.png", "-filter_complex",
        "[0:v]scale=1080:1920[a];[a][1:v]overlay[b];[b][2:v]overlay", "-frames:v", 1, "-q:v", 3, out.with_name(out.stem + "-cover.jpg"))
    total = dur + END
    run("ffmpeg", "-v", "error", "-y", "-i", out, "-vf", f"fps={12 / total:.4f},scale=300:-1,tile=6x2", "-frames:v", 1, "-q:v", 5, out.with_name(out.stem + "-check.jpg"))
    for b in bad: print("PROBLEM:", b)
    print("FIX" if bad else "OK", out, f"{total:.1f} s")
    sys.exit(2 if bad else 0)


if __name__ == "__main__":
    main(*sys.argv[1:4]) if len(sys.argv) == 4 else sys.exit(__doc__)
