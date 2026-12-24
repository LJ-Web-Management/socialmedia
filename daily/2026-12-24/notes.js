// notes: words lie scattered on a page, then slide into neat rows of who, what and when.
// spec: found, ask, after (one line each), rows = 3 x [name, task, day].
FOCUS.design({
  dur: 7.4, mood: 'soft', stops: [1.4, 3.4, 6.6], cues: {whoosh: [3.6], ding: [4.9]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:290px"><span data-fit="920x340" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return `<div data-prop style="position:absolute;left:70px;top:720px;width:940px;height:830px;background:#fff;border-radius:30px;overflow:hidden">` +
      s.rows.flat().map((w, i) => `<div class="wd" style="position:absolute;left:0;top:0;width:290px;height:120px;display:flex;align-items:center;justify-content:center;border-radius:22px;font-size:60px;background:${['var(--ac)', '#E9E3FA', '#E9E3FA'][i % 3]};color:${i % 3 ? 'var(--fg)' : '#fff'}">${H.esc(w)}</div>`).join('') + '</div>' + l('n1', s.found) + l('n2', s.ask) + l('n3', s.after);
  },
  seek(t, H) {
    const A = [[330, 60, -14], [40, 480, 18], [600, 620, -9], [610, 300, 22], [300, 250, 9], [30, 120, -20], [320, 640, 12], [600, 60, 15], [310, 440, -16]];
    H.$$('.wd').forEach((e, i) => { const p = H.inOut(H.P(t, 3.4 + (i / 3 | 0) * .25, .8)), [x, y, r] = A[i], d = 6 * Math.sin(t * 2.5 + i * 2);
      H.set(e, {x: H.lerp(x + d, 20 + (i % 3) * 305, p), y: H.lerp(y - d, 130 + (i / 3 | 0) * 220, p), r: H.lerp(r, 0, p)}); });
    [['.n1', 0, 2.2], ['.n2', 2.2, 4.9], ['.n3', 4.9, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
