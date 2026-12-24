#!/usr/bin/env python3
"""Voiceover plus original music for a Reel (no samples, nothing to license).

  make(path, brand, dur, cues, say, music=None, voice=None, seed=0) -> list of problems

say    [[start_second, "text"], ...] in seconds of the finished video. Each line must end before the next one starts.
music  a name in GROOVES below. seed shifts the key, so the same groove does not sound identical twice.
voice  a Kokoro voice (https://github.com/thewh1teagle/kokoro-onnx). Default: one steady voice per brand.
setup() installs the voice model once per container (about 350 MB). If it cannot, the Reel gets music only and a WARNING.
"""
import subprocess, sys, urllib.request
from pathlib import Path
import numpy as np
import reel_music as m

SR, DIR = m.SR, Path.home() / ".cache/kokoro"
URL = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
FILES = ("kokoro-v1.0.onnx", "voices-v1.0.bin")
VOICES = {"ict": "am_michael", "cei": "af_heart", "ai-skills": "af_bella", "lj": "am_puck"}


def setup():
    try:
        try:
            import kokoro_onnx  # noqa: F401
        except ImportError:
            subprocess.run([sys.executable, "-m", "pip", "install", "-q", "--break-system-packages", "kokoro-onnx"], check=True, capture_output=True)
        DIR.mkdir(parents=True, exist_ok=True)
        for f in FILES:
            if not (DIR / f).exists():
                urllib.request.urlretrieve(URL + f, DIR / (f + ".part")); (DIR / (f + ".part")).rename(DIR / f)
        return True
    except Exception as e:
        print("WARNING: no voiceover, the voice model could not be installed:", str(e)[:200])
        return False


def env(n,a,d): t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t*d)
def tone(note,L,parts,d,a=.004):
    n=int(L*SR); t=np.arange(n)/SR
    return sum(g*np.sin(2*np.pi*m.hz(note)*r*t)*np.exp(-t*k) for r,g,k in parts)*env(n,a,d)*np.clip((L-t)/.03,0,1)
marimba=lambda n,L=.7:tone(n,L,((1,1,3),(3.93,.35,14),(9.2,.1,30)),4,.002)
def rhodes(n,L):
    N=int(L*SR); t=np.arange(N)/SR
    return np.sin(2*np.pi*m.hz(n)*t+1.3*np.exp(-t*5)*np.sin(2*np.pi*m.hz(n)*t))*env(N,.006,1.3)*np.clip((L-t)/.08,0,1)*(1+.12*np.sin(2*np.pi*5*t))
guitar=lambda n,L=.5:m.lp(m.osc('saw',m.hz(n),int(L*SR))*env(int(L*SR),.002,9),2600)
def bass(n,L): return m.lp(np.tanh(m.osc('tri',m.hz(n),int(L*SR))*1.6),700)*env(int(L*SR),.006,3)*np.clip((L-np.arange(int(L*SR))/SR)/.02,0,1)
def industrial(x,r,D):           # heavy half-time groove with metal hits, 92 bpm, E minor
    b=60/92; k,c=m.kick(2.0),m.clap(r); riff=[0,None,0,3,None,0,-2,None]
    for i in range(int(D/b)+1):
        T=i*b; q=i%4
        if q==0: x.add('drums',k,T,.85); x.add('drums',k,T+1.5*b,.6)
        if q==2: x.add('drums',c,T,.8,rev=.3); x.add('drums',k,T+.75*b,.5)
        for h in (0,.5): x.add('drums',m.hat(r),T+h*b,.35,pan=.3)
        if q==3: x.add('lead',tone(76,.5,((1,.5,6),(2.76,.6,9),(5.4,.4,14)),5,.001),T+.5*b,.28,pan=-.4,rev=.6)
        for j in (0,1):
            n=riff[(i*2+j)%8]
            if n is not None: x.add('bass',bass(40+n,b*.48),T+j*b/2,.75); x.add('lead',guitar(52+n,b*.45),T+j*b/2,.3,pan=.2)
def marimba_waltz(x,r,D):           # bright marimba waltz, 144 bpm in three, F major
    b=60/144; ch=[(53,(65,69,72)),(58,(65,70,74)),(50,(65,69,74)),(48,(64,67,72))]
    for i in range(int(D/(3*b))+1):
        T=i*3*b; lo,c=ch[i%4]
        x.add('bass',bass(lo-12,b*1.6),T,.7)
        for j in (1,2): 
            for n in c: x.add('pad',marimba(n-12,.35),T+j*b,.16,pan=-.2)
        for j,n in enumerate((c[0]+12,c[2],c[1]+12,c[2]+12,c[1]+12,c[2])): x.add('lead',marimba(n),T+j*b/2,.4,pan=.3 if j%2 else -.1,rev=.35)
        x.add('drums',m.hat(r),T+b,.12); x.add('drums',m.hat(r),T+2*b,.18)
def lofi(x,r,D):            # swung lo-fi electric piano, 80 bpm
    b=60/80; ch=[(48,(64,67,71,74)),(45,(60,64,67,71)),(50,(60,65,69,76)),(43,(59,65,69,74))]
    k,c=m.kick(1.0),m.clap(r)
    for i in range(int(D/b)+1):
        T=i*b; lo,cc=ch[(i//2)%4]
        if i%2==0:
            for j,n in enumerate(cc): x.add('lead',rhodes(n,b*1.9),T+j*.018,.3,pan=(j-1.5)*.2,rev=.35)
            x.add('bass',bass(lo-12,b*.9),T,.8); x.add('drums',k,T,.6)
        else: x.add('drums',c,T,.38,rev=.2); x.add('bass',bass(lo-5,b*.4),T+.62*b,.5); x.add('drums',k,T+.62*b,.4)
        x.add('drums',m.hat(r),T,.25,pan=.2); x.add('drums',m.hat(r),T+.62*b,.18,pan=.2)
    x.add('pad',m.lp(r.standard_normal(int(D*SR)),1500)*.02,0,.5)
def funk(x,r,D):            # upbeat funk: octave bass and off-beat guitar chops, 116 bpm, D dorian
    b=60/116; k,c=m.kick(1.3),m.clap(r); ch=[(38,(65,69,72)),(38,(65,69,72)),(43,(65,71,74)),(43,(65,71,74))]
    for i in range(int(D/b)+1):
        T=i*b; lo,cc=ch[(i//2)%4]
        x.add('drums',k,T,.7)
        if i%2: x.add('drums',c,T,.55,rev=.15)
        x.add('drums',m.hat(r,True),T+b/2,.4,pan=.25)
        x.add('bass',bass(lo,b*.4),T,.8); x.add('bass',bass(lo+12,b*.3),T+b/2,.65)
        if i%2: x.add('bass',bass(lo+10,b*.2),T+.75*b,.5)
        for s in ((.5,.75) if i%2==0 else (.25,.5)):
            for n in cc: x.add('lead',guitar(n,.13),T+s*b,.22,pan=-.35,rev=.1)
def strings(x, r, D):     # playful plucked strings, 126 bpm, G major
    b = 60 / 126; ch = [(43, (62, 67, 71)), (40, (64, 67, 71)), (48, (64, 67, 72)), (38, (62, 66, 69))]
    pz = lambda n, L=.3: m.lp(m.osc('saw', m.hz(n), int(L * SR)) * env(int(L * SR), .003, 14), 1800)
    for i in range(int(D / b) + 1):
        T = i * b; lo, c = ch[(i // 4) % 4]
        if i % 2 == 0: x.add('bass', pz(lo, .5), T, 1, rev=.2)
        else:
            for n in c: x.add('pad', pz(n), T, .4, pan=-.25, rev=.3)
        x.add('lead', pz(c[(i * 2) % 3] + 12), T, .5, pan=.3, rev=.3)
        if i % 4 != 3: x.add('lead', pz(c[(i * 2 + 1) % 3] + 12), T + b / 2, .4, pan=.3, rev=.3)
        x.add('drums', m.hat(r), T + b / 2, .2)


def synthwave(x, r, D):   # steady retro synth, 104 bpm, A minor
    b = 60 / 104; ch = [(33, (57, 60, 64)), (29, (57, 60, 65)), (36, (55, 60, 64)), (31, (55, 59, 62))]; k, c = m.kick(1.5), m.clap(r)
    for i in range(int(D / b) + 1):
        T = i * b; lo, cc = ch[(i // 4) % 4]
        if i % 4 == 0: x.add('pad', m.pad_chord([n + 12 for n in cc], 4 * b, 1900), T, .8, rev=.4)
        x.add('drums', k, T, .6)
        if i % 2: x.add('drums', c, T, .5, rev=.5)
        for s in range(4): x.add('bass', bass(lo + 12, b * .22), T + s * b / 4, .6)
        x.add('lead', tone(cc[i % 3] + 24, b, ((1, 1, 2), (2, .3, 5)), 3), T, .28, pan=.3, rev=.6)


GROOVES = {"industrial": industrial, "marimba": marimba_waltz, "lofi": lofi, "funk": funk, "strings": strings, "synthwave": synthwave}


def make(path, brand, dur, cues, say, music=None, voice=None, seed=0):
    from scipy.signal import resample_poly
    bad, vo, r, x = [], None, np.random.default_rng(seed), m.Mix(dur)
    music = music or list(GROOVES)[seed % len(GROOVES)]
    if music not in GROOVES:
        return [f"unknown music {music}: use {', '.join(GROOVES)}"]
    hz, shift = m.hz, seed % 6 - 2
    m.hz = lambda n: hz(n + shift)
    GROOVES[music](x, r, dur)
    for c in cues.get("whoosh", []): x.add("fx", m.whoosh(r), c - .62, .35, rev=.3)
    for c in cues.get("blip", []) + cues.get("pop", []) + cues.get("tick", []): x.add("fx", m.blip(83), c, .3, rev=.2)
    for c in cues.get("ding", []): x.add("fx", m.bell(79), c, .35, rev=.4)
    m.hz = hz
    mus = m.hp((sum(x.bus.values()) + m.reverb(x.send, r) * .5).T, 30).T
    mus = np.tanh(mus / np.sqrt(np.mean(mus ** 2)) * .35) / .35
    vo = np.zeros(x.n)
    if say and setup():
        from kokoro_onnx import Kokoro
        K = Kokoro(*(str(DIR / f) for f in FILES))
        for i, (at, text) in enumerate(say):
            room = (say[i + 1][0] if i + 1 < len(say) else dur - .1) - at - .08
            for sp in (1, 1.06, 1.12, 1.18):
                a, sr = K.create(text, voice=voice or VOICES[brand], speed=sp, lang="en-us")
                on = np.where(np.abs(a) > .01)[0]; a = a[max(0, on[0] - 400):on[-1] + 1500]
                if len(a) / sr <= room: break
            else:
                bad.append(f'voice line too long: "{text}" needs {len(a) / sr:.1f} s, has {room:.1f} s')
            a = resample_poly(a, 147, 80); a /= np.sqrt(np.mean(a ** 2)); s = int(at * SR); a = a[:x.n - s]; vo[s:s + len(a)] += a
    on = np.convolve(np.abs(vo) > .02, np.ones(int(.25 * SR)) / int(.25 * SR), "same")
    duck = np.convolve(np.clip(on * 2, 0, 1), np.ones(4000) / 4000, "same")
    mus *= ((.55 - .35 * duck) * np.clip((dur - np.arange(x.n) / SR) / .5, 0, 1))[:, None]
    o = mus + vo[:, None]; o = np.tanh(o / np.abs(o).max() * 1.4) * .8
    import wave
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o * 32767).astype(np.int16).tobytes())
    return bad
