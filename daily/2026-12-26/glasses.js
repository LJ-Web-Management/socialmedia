// glasses: two empty glasses, one question. They fill to two real shares, then the fuller one pours into the other.
// spec: hook, mid, after (one line each), src, a and b = [label, percent].
FOCUS.design({
  dur: 8.7, mood: 'drive', stops: [1.5, 5.6, 8.2], cues: {blip: [3.1], ding: [4.9], whoosh: [7.1]},
  build(s, H) {
    this.v = [s.a[1], s.b[1]];
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="920x330" data-max="132" style="display:block">${H.rich(k)}</span></p>`;
    const g = (d, i) => `<div data-prop class="g" style="position:absolute;left:${i ? 580 : 150}px;top:720px;width:350px;height:600px;transform-origin:50% 60%"><div style="position:absolute;inset:0;border:16px solid var(--ink);border-top:0;border-radius:0 0 70px 70px;overflow:hidden;background:#fff"><div class="w" style="position:absolute;left:0;right:0;bottom:0;height:584px;background:${i ? '#E88AA5' : 'var(--ac)'};transform-origin:50% 100%"></div></div><b class="n" style="position:absolute;left:0;right:0;top:-120px;text-align:center;font-size:104px">${d[1]}%</b><span style="position:absolute;left:-40px;right:-40px;top:632px;text-align:center;font-size:62px">${H.esc(d[0])}</span></div>`;
    return g(s.a, 0) + g(s.b, 1) + l('n1', s.hook) + l('n2', s.mid) + l('n3', s.after) + `<p class="mid sr" style="top:1460px;font:600 40px Inter;letter-spacing:0">${H.esc(s.src)}</p>`;
  },
  seek(t, H) {
    const f = H.inOut(H.P(t, 3, 1.8)), e = H.inOut(H.P(t, 7, 1));
    H.$$('.w').forEach((el, i) => { const v = this.v[i] / 100 * f, z = i ? H.lerp(v, this.v[0] / 100 * f, e) : v; el.style.transform = `scaleY(${z.toFixed(4)})`; });
    H.$$('.n').forEach(el => { el.style.opacity = H.P(t, 4.6, .2) * (1 - H.P(t, 6.4, .1)); });
    H.set(H.$('.sr'), {o: t >= 3 && t < 6.4 ? 1 : 0});
    [['.n1', 0, 3], ['.n2', 3, 6.4], ['.n3', 6.4, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a || -1, .3))}));
  }
});
