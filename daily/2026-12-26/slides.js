// slides: one long page of notes is cut into five strips, and each strip becomes a slide.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.6, mood: 'soft', stops: [1.4, 3.6, 6.8], cues: {pop: [5, 5.15, 5.3, 5.45, 5.6]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x380" data-max="122" style="display:block">${H.rich(k)}</span></p>`;
    const W = [[92, 70, 84], [78, 95, 60], [88, 66, 90], [72, 90, 50], [94, 80, 64]];
    return W.map((w, i) => `<div class="sl" data-prop style="position:absolute;left:0;top:0;background:#fff;overflow:hidden"><div class="ln" style="position:absolute;inset:0">${w.map((q, j) => `<i style="position:absolute;left:46px;top:${28 + j * 50}px;width:${q * 4.9}px;height:18px;border-radius:9px;background:#A9B4C8"></i>`).join('')}</div>
      <div class="nm" style="position:absolute;inset:0;background:var(--ac);color:#fff;font-size:130px;display:flex;align-items:center;justify-content:center">${i + 1}</div></div>`).join('') + l('n1', s.found) + l('n2', s.ask) + l('n3', s.after);
  },
  seek(t, H) {
    const G = [[140, 720], [560, 720], [140, 970], [560, 970], [350, 1220]];
    H.$$('.sl').forEach((e, i) => { const p = H.inOut(H.P(t, 4.8 + i * .12, .55)), [x, y] = G[i];
      e.style.width = H.lerp(560, 380, p) + 'px'; e.style.height = H.lerp(162, 214, p) + 'px'; e.style.borderRadius = H.lerp(0, 24, p) + 'px';
      H.set(e, {x: H.lerp(260, x, p), y: H.lerp(720 + i * 161, y, p), r: 0}); e.querySelector('.nm').style.opacity = H.P(p, .4, .4); });
    [['.n1', 0, 2.2], ['.n2', 2.2, 5.7], ['.n3', 5.7, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
