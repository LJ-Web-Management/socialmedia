// phone: a big phone fills up with missed calls; later it answers by itself with a text.
// spec: found, lost, after (one line each), call (card label), reply (the automatic text).
FOCUS.design({
  dur: 7, mood: 'soft', stops: [1.4, 3.4, 6.2], cues: {tick: [.1, .9, 1.7, 2.2, 2.7], pop: [4.7]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:1210px"><span data-fit="920x320" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return `<div data-prop style="position:absolute;left:210px;top:250px;width:660px;height:900px;border-radius:84px;background:#fff;border:30px solid #101820;overflow:hidden">
      ${[0, 1, 2, 3].map(i => `<div class="cl" style="position:absolute;left:36px;top:${64 + i * 188}px;width:528px;height:164px;border-radius:34px;background:#FCE3E1;color:#C4271B;display:flex;align-items:center;justify-content:center;font-size:62px">${H.esc(s.call)}</div>`).join('')}
      <div class="rp" style="position:absolute;left:36px;top:250px;width:528px;padding:44px 40px;border-radius:44px 44px 44px 10px;background:#0E8A4F;color:#fff;font-size:62px;line-height:1.18;transform-origin:0 100%">${H.esc(s.reply)}</div></div>` + l('p1', s.found) + l('p2', s.lost) + l('p3', s.after);
  },
  seek(t, H) {
    const at = [-1, 1.7, 2.2, 2.7], gone = H.P(t, 4.3, .25);
    H.$$('.cl').forEach((e, i) => { const p = H.P(t, at[i], .25); H.set(e, {s: .8 + .2 * H.back(p), x: i ? 0 : t < 1.6 ? 9 * Math.sin(t * 45) * (Math.floor(t / .4) % 2 ? 0 : 1) : 0, o: Math.min(p * 3, 1) * (1 - gone)}); });
    H.set(H.$('.rp'), {o: H.P(t, 4.6, .1), s: .7 + .3 * H.back(H.P(t, 4.6, .35))});
    [['.p1', 0, 2.3], ['.p2', 2.3, 4.5], ['.p3', 4.5, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
