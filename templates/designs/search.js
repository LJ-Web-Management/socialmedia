// search: an empty white screen and one search bar; the question people really type, then a one-line answer.
// spec: query (as someone would type it, lower case, 8 words max), answer (6 words max). Optional: src (small source line), from (share of the query already typed at 0 s, default .45).
FOCUS.design({
  dur: 6.6, mood: 'soft', stops: [2.2, 5.5], cues: {tick: [.2, .5, .8, 1.1, 1.4], pop: [3.1], ding: [3.4]},
  build(s, H) {
    this.q = s.query; this.from = s.from ?? .45;
    return `<div class="sb" style="position:absolute;left:140px;right:140px;top:700px;min-height:230px;border-radius:60px;border:6px solid var(--fg);display:flex;align-items:center;gap:36px;padding:44px 40px;background:var(--bg)">
      <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="var(--ac)" stroke-width="3.2" stroke-linecap="round" style="flex:none"><circle cx="10" cy="10" r="7"/><path d="M15.5 15.5L22 22"/></svg>
      <p class="sq" style="font:600 72px/1.2 Inter,sans-serif;letter-spacing:-.02em"></p></div>
      <p class="mid sa" style="top:${s.src ? 820 : 760}px"><span data-fit="920x${s.src ? 440 : 620}" data-max="180" style="display:block">${H.rich(s.answer)}</span>${s.src ? `<small style="display:block;margin-top:40px;font:600 40px/1.35 Inter;letter-spacing:0">${H.esc(s.src)}</small>` : ''}</p>`;
  },
  seek(t, H) {
    const n = Math.ceil(this.q.length * H.lerp(this.from, 1, H.P(t, .1, 1.4))), up = H.inOut(H.P(t, 3, .45));
    H.$('.sq').innerHTML = H.esc(this.q.slice(0, n)) + `<span style="color:var(--ac);opacity:${t < 3 && (t < 1.5 || t % .8 < .45) ? 1 : 0}">|</span>`;
    H.set(H.$('.sb'), {y: -330 * up, s: 1 - .28 * up, o: 1 - .65 * up});
    H.set(H.$('.sa'), {o: H.P(t, 3.3, .12), s: .85 + .15 * H.back(H.P(t, 3.3, .35))});
  }
});
