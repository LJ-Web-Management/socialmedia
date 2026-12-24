// sign: a warning sign fills the screen in a language the viewer probably can't read; its letters flip into one they can.
// spec: hook, feel, after (one line each), foreign, plain (sign text, [line, line], same line count).
FOCUS.design({
  dur: 7.4, mood: 'drive', stops: [1.4, 3.6, 6.4], cues: {pop: [2.5], tick: [4.7, 4.9, 5.1, 5.3], ding: [5.5]},
  build(s, H) {
    this.f = s.foreign; this.p = s.plain;
    const l = (c, k) => `<p class="mid ${c}" style="top:300px"><span data-fit="920x330" data-max="130" style="display:block">${H.rich(k)}</span></p>`;
    return `<div class="sg" data-prop style="position:absolute;left:130px;top:680px;width:820px;height:840px;border-radius:56px;background:#FFC400;border:22px solid #111;color:#111;text-align:center">
      <svg viewBox="0 0 200 176" width="380" style="margin-top:56px"><path d="M100 14L188 164H12Z" fill="none" stroke="#111" stroke-width="16" stroke-linejoin="round"/><path d="M100 62v50" stroke="#111" stroke-width="17" stroke-linecap="round"/><circle cx="100" cy="138" r="10" fill="#111"/></svg>
      <div class="tx" style="margin-top:34px;font-size:138px;line-height:1.05;letter-spacing:0"></div></div>` + l('p1', s.hook) + l('p2', s.feel) + l('p3', s.after);
  },
  seek(t, H) {
    const A = 'KRTUXAPEN', k = H.P(t, 4.6, .9);
    H.$('.tx').innerHTML = this.f.map((f, r) => { const g = this.p[r], n = Math.max(f.length, g.length); let o = '';
      for (let i = 0; i < n; i++) { const q = (r * n + i) / (n * 2), done = k >= .35 + q * .65, go = k > q * .6; const c = done ? g[i] : go ? A[(i * 5 + r * 3 + Math.floor(t * 14)) % A.length] : f[i]; o += c || ''; }
      return `<div>${H.esc(o)}</div>`; }).join('');
    const w = t < 1 ? 1.5 * Math.sin(t * 22) * (1 - t) : 0; H.set(H.$('.sg'), {r: w, s: t > 5.5 ? 1 + .04 * Math.sin(Math.PI * H.P(t, 5.5, .3)) : 1});
    [['.p1', 0, 2.5], ['.p2', 2.5, 4.9], ['.p3', 4.9, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: a ? .92 + .08 * H.out(H.P(t, a, .3)) : 1}));
  }
});
