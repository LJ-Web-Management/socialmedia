// switch: one giant off switch. It flips, and colour floods the screen.
// spec: before (5 words max), after (5 words max).
FOCUS.design({
  dur: 6, mood: 'drive', stops: [1.5, 5], cues: {pop: [2.4], ding: [2.7]},
  build(s, H) {
    return `<div class="fd" style="position:absolute;left:540px;top:1080px;width:10px;height:10px;margin:-5px;border-radius:50%;background:var(--ac)"></div>
      <p class="mid sbf" style="top:390px"><span data-fit="920x400" data-max="140" style="display:block">${H.rich(s.before)}</span></p>
      <p class="mid saf" style="top:390px;color:#0B0F18;--ac:#0B0F18"><span data-fit="920x400" data-max="140" style="display:block">${H.rich(s.after)}</span></p>
      <div class="tr" style="position:absolute;left:240px;top:930px;width:600px;height:300px;border-radius:150px"><div class="kn" style="position:absolute;left:24px;top:24px;width:252px;height:252px;border-radius:50%;background:#fff;box-shadow:0 14px 34px rgba(0,0,0,.28)"></div></div>`;
  },
  seek(t, H) {
    const p = H.inOut(H.P(t, 2.3, .3)), f = H.inOut(H.P(t, 2.5, .5));
    H.set(H.$('.kn'), {x: 300 * p, s: 1 - .08 * H.P(t, 2, .2) * (1 - p)}); H.$('.tr').style.background = p > .5 ? 'var(--ink)' : '#B4BAC4';
    H.set(H.$('.fd'), {s: 1 + 290 * f, o: f > 0 ? 1 : 0}); H.set(H.$('.sbf'), {o: 1 - H.P(t, 2.4, .12)}); H.set(H.$('.saf'), {o: H.P(t, 2.65, .12), s: .9 + .1 * H.back(H.P(t, 2.65, .35))});
  }
});
