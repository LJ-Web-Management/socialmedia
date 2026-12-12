#!/usr/bin/env python3
"""Original background music + sound effects for the motion reels, synthesised from scratch
(no samples, no licensing). 120 BPM so the beat lines up with reel-motion.html.

  make_track(path, brand, seed, duration=18.0, cues=None, mood="drive")

mood: "drive" (default, the full groove below), "soft" (light kick and hats, long bass notes,
8th-note arpeggio, no riser) or "calm" (no drums: pad, long bass and a slow quarter-note arpeggio).

Arrangement for an 18 s reel (bar = 2 s):
  0-4 s   hook: kick, claps, plucky arpeggio, filtered pad, riser into the drop
  4-18 s  full groove: pumping bass, open pad, 16th hats, arpeggio
  cues    whooshes + impacts on scene changes, blips when cards land, ticks, a "ding"
          on the result check; the last half second fades out so the loop is clean.

Each brand has its own key and sound; `seed` picks the chord progression and arpeggio
pattern so different days don't sound identical.
"""
import wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
BPM = 120
BEAT = 60 / BPM

BRANDS = {
    # key (MIDI root), mode, arp waveform, arp cutoff, pad brightness, drive, hat level
    "ai-skills": dict(key=60, mode="major", wave="saw", arp_cut=5200, pad_cut=3000, drive=1.2, hats=1.0),
    "lj":        dict(key=62, mode="minor", wave="square", arp_cut=4200, pad_cut=2600, drive=1.5, hats=1.0),
    "cei":       dict(key=65, mode="major", wave="tri", arp_cut=3200, pad_cut=2200, drive=1.0, hats=.7),
    "ict":       dict(key=64, mode="minor", wave="saw", arp_cut=3800, pad_cut=2400, drive=1.7, hats=.9),
}
PROGS = {
    "major": [[(9, "m"), (5, "M"), (0, "M"), (7, "M")],    # vi IV I V
              [(0, "M"), (7, "M"), (9, "m"), (5, "M")],    # I V vi IV
              [(5, "M"), (0, "M"), (7, "M"), (9, "m")]],   # IV I V vi
    "minor": [[(0, "m"), (8, "M"), (3, "M"), (10, "M")],   # i VI III VII
              [(0, "m"), (10, "M"), (8, "M"), (10, "M")],  # i VII VI VII
              [(8, "M"), (10, "M"), (0, "m"), (0, "m")]],  # VI VII i i
}
ARPS = [[0, 1, 2, 3, 2, 1, 0, 1], [0, 2, 1, 3, 0, 2, 3, 1], [0, 1, 2, 1, 3, 2, 1, 2], [3, 2, 1, 0, 1, 2, 3, 2]]


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, f, order=2):
    return sosfilt(butter(order, min(f, SR / 2 - 100) / (SR / 2), "low", output="sos"), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f / (SR / 2), "high", output="sos"), x)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo / (SR / 2), hi / (SR / 2)], "band", output="sos"), x)


def osc(kind, f, n, phase=0.0):
    t = np.arange(n) / SR
    ph = (f * t + phase) % 1.0
    if kind == "saw":
        return 2 * ph - 1
    if kind == "square":
        return np.where(ph < .5, 1.0, -1.0)
    if kind == "tri":
        return 4 * np.abs(ph - .5) - 1
    return np.sin(2 * np.pi * ph)


class Mix:
    def __init__(self, dur):
        self.n = int(dur * SR)
        self.bus = {k: np.zeros((self.n, 2)) for k in ("drums", "bass", "pad", "lead", "fx")}
        self.send = np.zeros((self.n, 2))

    def add(self, bus, x, at, gain=1.0, pan=0.0, rev=0.0):
        i = int(at * SR)
        if i >= self.n or i + len(x) <= 0:
            return
        if i < 0:
            x, i = x[-i:], 0
        x = x[: self.n - i] * gain
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        st = np.stack([x * l, x * r], axis=1) * 1.414
        self.bus[bus][i:i + len(x)] += st
        if rev:
            self.send[i:i + len(x)] += st * rev


def kick(drive):
    n = int(.42 * SR)
    t = np.arange(n) / SR
    f = 46 + 120 * np.exp(-t * 32)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    x += np.random.default_rng(1).standard_normal(n) * np.exp(-t * 400) * .25
    return np.tanh(x * drive) / np.tanh(drive)


def clap(rng):
    n = int(.3 * SR)
    t = np.arange(n) / SR
    noise = bp(rng.standard_normal(n), 900, 3800)
    env = np.exp(-t * 20)
    for d in (.0, .011, .022):
        env += (t >= d) * np.exp(-np.maximum(t - d, 0) * 160) * .8
    return noise * env * .55


def hat(rng, open_=False):
    n = int((.22 if open_ else .06) * SR)
    t = np.arange(n) / SR
    return hp(rng.standard_normal(n), 7500) * np.exp(-t * (14 if open_ else 70)) * .35


def bass_note(m, length, drive):
    n = int(length * SR)
    t = np.arange(n) / SR
    f = hz(m)
    x = osc("saw", f, n) * .6 + osc("sine", f / 2, n) * .8
    x = lp(x, 900)
    env = np.minimum(1, t / .005) * np.exp(-t * 5) * np.clip((length - t) / .02, 0, 1)
    return np.tanh(x * env * drive * 1.4) * .7


def pad_chord(notes, length, cut):
    n = int(length * SR)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for m in notes:
        for d in (-.12, -.05, 0, .06, .11):
            x += osc("saw", hz(m) * 2 ** (d / 12), n, phase=abs(d) * 7)
    x = lp(x / (len(notes) * 5), cut, 2)
    env = np.minimum(1, t / .06) * np.clip((length - t) / .25, 0, 1)
    return x * env


def pluck(m, kind, cut, length=.24):
    n = int(length * SR)
    t = np.arange(n) / SR
    x = osc(kind, hz(m), n) * .7 + osc("sine", hz(m) * 2, n) * .2
    x = lp(x, cut)
    return x * np.minimum(1, t / .003) * np.exp(-t * 13)


def whoosh(rng, length=.7):
    n = int(length * SR)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    # band-pass sweep: split into chunks with rising centre frequency
    chunks = 14
    for k in range(chunks):
        a, b = k * n // chunks, (k + 1) * n // chunks
        fc = 400 * (12 ** (k / (chunks - 1)))
        seg = bp(noise[max(0, a - 2000):b], fc * .6, min(fc * 1.6, 18000))[-(b - a):]
        out[a:b] = seg
    env = (t / length) ** 2.2
    return out * env * .5


def impact(rng):
    n = int(1.2 * SR)
    t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-t * 18)) / SR) * np.exp(-t * 3.5)
    crash = hp(rng.standard_normal(n), 4000) * np.exp(-t * 3) * .18
    return boom * .8 + crash


def blip(m):
    n = int(.18 * SR)
    t = np.arange(n) / SR
    f = hz(m) * (1 + .5 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22) * .5


def bell(m):
    n = int(1.6 * SR)
    t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * hz(m) * r * t) * np.exp(-t * d)
            for r, a, d in ((1, 1, 2.5), (2.0, .5, 4), (3.01, .3, 6), (4.2, .2, 9), (5.4, .1, 12)))
    return x * np.minimum(1, t / .002) * .35


def riser(rng, length=2.0):
    n = int(length * SR)
    t = np.arange(n) / SR
    f = 200 * (8 ** (t / length))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .25 + hp(rng.standard_normal(n), 3000) * .2
    return x * (t / length) ** 2


def reverb(x, rng, secs=1.3):
    n = int(secs * SR)
    t = np.arange(n) / SR
    out = np.zeros_like(x)
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-t / .38)
        ir = lp(ir, 6000)
        ir /= np.sqrt(np.sum(ir ** 2))
        out[:, ch] = fftconvolve(x[:, ch], ir)[: len(x)]
    return out


def make_track(path, brand, seed=0, duration=18.0, cues=None, mood="drive"):
    cfg = BRANDS.get(brand, BRANDS["ai-skills"])
    cues = cues or {}
    rng = np.random.default_rng(seed)
    prog = PROGS[cfg["mode"]][seed % 3]
    arp = ARPS[(seed // 3) % 4]
    key = cfg["key"]
    mix = Mix(duration)
    bars = int(np.ceil(duration / (4 * BEAT)))
    drop = 4.0

    k = kick(cfg["drive"])
    claps = clap(rng)
    hats_c = [hat(rng) for _ in range(4)]
    hat_o = hat(rng, True)

    for bar in range(bars):
        t0 = bar * 4 * BEAT
        root, q = prog[bar % 4]
        third = 3 if q == "m" else 4
        chord = [key + root + iv for iv in (0, third, 7)]
        chord = [m - 12 if m > key + 7 else m for m in chord]          # keep voicing compact
        full = t0 >= drop and mood == "drive"
        # drums
        for b in range(4 if mood != "calm" else 0):
            if mood == "soft":
                tb = t0 + b * BEAT
                if b in (0, 2):
                    mix.add("drums", k, tb, .32)
                mix.add("drums", hats_c[b], tb + BEAT / 2, .22 * cfg["hats"], pan=.25)
                continue
            tb = t0 + b * BEAT
            mix.add("drums", k, tb, .7)
            if b in (1, 3):
                mix.add("drums", claps, tb, .45, pan=.05, rev=.25)
            mix.add("drums", hat_o if full and b % 2 else hats_c[b], tb + BEAT / 2, .45 * cfg["hats"], pan=.25)
            if full:
                for s in (1, 3):
                    mix.add("drums", hats_c[(b + s) % 4], tb + s * BEAT / 4, .22 * cfg["hats"], pan=.3)
        # bass: offbeat 8ths in the groove, one long note in the intro
        bm = key + root - 24
        if full:
            for e in range(8):
                if e % 2:
                    mix.add("bass", bass_note(bm + (12 if e == 7 else 0), BEAT / 2 * .9, cfg["drive"]), t0 + e * BEAT / 2, .8)
                elif e == 0:
                    mix.add("bass", bass_note(bm, BEAT / 2 * .9, cfg["drive"]), t0, .55)
        else:
            mix.add("bass", bass_note(bm, 4 * BEAT * .95, cfg["drive"]), t0, .35)
        # pad
        mix.add("pad", pad_chord([m + 12 for m in chord] + [key + root], 4 * BEAT, cfg["pad_cut"] if full else 900), t0, .75, rev=.4)
        # arpeggio: 16ths over chord tones (+ octave)
        tones = chord + [chord[0] + 12]
        for s in range(16):
            if not full and s % 2:
                continue
            if mood == "calm" and s % 4:
                continue
            idx = arp[s % 8]
            m = tones[idx] + 12 + (12 if (s % 8 == 7 and full) else 0)
            mix.add("lead", pluck(m, cfg["wave"], cfg["arp_cut"] if full else cfg["arp_cut"] * .6),
                    t0 + s * BEAT / 4, .48 if full else .42, pan=(-.35 if s % 2 else .35), rev=.35)

    # build into the drop
    if mood == "drive":
        mix.add("fx", riser(rng, 2.0), drop - 2.0, .45, rev=.2)
    # cues from the animation
    for c in cues.get("whoosh", []):
        mix.add("fx", whoosh(rng), c - .62, .7, rev=.3)
        mix.add("fx", impact(rng), c, .55, rev=.35)
    for i, c in enumerate(cues.get("blip", [])):
        mix.add("fx", blip(key + 24 + [0, 4, 7, 12][i % 4]), c, .5, pan=.1, rev=.3)
    for c in cues.get("tick", []):
        mix.add("fx", blip(key + 31), c, .35, pan=-.1, rev=.2)
    for c in cues.get("pop", []):
        mix.add("fx", blip(key + 19), c, .3, rev=.2)
    for c in cues.get("ding", []):
        mix.add("fx", bell(key + 24), c, .55, rev=.5)
        mix.add("fx", bell(key + 31), c + .12, .35, rev=.5)

    # sidechain: pad, bass and lead duck on every kick
    tt = np.arange(mix.n) / SR
    ph = (tt % BEAT) / BEAT
    duck = (.35 + .65 * np.clip(ph / .45, 0, 1) ** .7)[:, None]
    if mood != "drive":
        duck = duck * 0 + 1
    out = mix.bus["drums"] + mix.bus["fx"] + (mix.bus["bass"] + mix.bus["pad"] * .8 + mix.bus["lead"]) * duck
    out += reverb(mix.send * duck, rng) * .5
    out = hp(out.T, 25).T
    # fade the last half second, gentle limiter
    fade = np.clip((duration - tt) / .5, 0, 1)[:, None]
    out *= fade
    out = np.tanh(out * 1.1)
    out /= max(1e-9, np.max(np.abs(out))) / .89

    pcm = (out * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


if __name__ == "__main__":
    import sys
    make_track(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "ai-skills", int(sys.argv[3]) if len(sys.argv) > 3 else 0,
               cues={"whoosh": [4, 10, 14], "blip": [5, 6.1, 7.2, 15.55], "tick": [6.1, 7.2, 8.3], "ding": [10.95], "pop": [.05, 4.1]})
