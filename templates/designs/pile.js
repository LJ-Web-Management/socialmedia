// pile: the same chore keeps landing on a growing stack; then one sweep clears it.
// spec: hook (what piles up, 6 words max), items = 1 to 4 card labels (1 or 2 words), after (the line once it is gone).
FOCUS.design({
  dur: 7, mood: 'soft', stops: [2, 3.8, 6], cues: {tick: [.5, 1, 1.4, 1.8, 2.1, 2.4, 2.7], whoosh: [4.2], ding: [4.9]},
  build(s, H) {
    const N = 11, T = i => i < 3 ? -1 : .3 + (i - 3) * .36;
    this.N = N; this.T = T;
    return `<p class="mid pk" style="top:350px"><span data-fit="920x330" data-max="128" style="display:block">${H.rich(s.hook)}</span></p>
      <p class="mid pa" style="top:640px"><span data-fit="920x560" data-max="170" style="display:block">${H.rich(s.after)}</span></p>` +
      [...Array(N)].map((_, i) => `<div class="pc" data-prop style="position:absolute;left:240px;top:0;width:600px;height:150px;border-radius:22px;background:${i === N - 1 ? 'var(--ac)' : '#fff'};border:5px solid var(--fg);display:flex;align-items:center;padding:0 44px;font-size:54px;color:var(--ink)">${H.esc(s.items[i % s.items.length])}</div>`).join('');
  },
  seek(t, H) {
    const out = H.P(t, 4.2, .5);
    H.set(H.$('.pk'), {o: 1 - H.P(t, 4.2, .2)}); H.set(H.$('.pa'), {o: H.P(t, 4.6, .15), s: .9 + .1 * H.out(H.P(t, 4.6, .35))});
    H.$$('.pc').forEach((el, i) => { const p = H.P(t, this.T(i), .28), r = [-3, 2, -1.5, 3.5, -4, 1.5, -2, 4, -3, 2.5, -1][i];
      H.set(el, {x: [0, 24, -18, 30, -26, 12, -30, 20, -8, 26, -14][i] + 1300 * out * out, y: H.lerp(-200, 1400 - i * 74, p * p), r: r + 14 * out, o: p > 0 && out < 1 ? 1 : 0}); });
  }
});
