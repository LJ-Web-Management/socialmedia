// job-ad: a job ad pinned to the wall. Every "preferred" and "a plus" line drops off, and the two real musts are left.
// spec: hook, mid, after (one line each), lines = 6 x [thing, "required" | "preferred" | "a plus"].
FOCUS.design({
  dur: 7.3, mood: 'drive', stops: [1.5, 4.4, 6.6], cues: {tick: [2.9, 3.25, 3.6, 3.95], ding: [5.1]},
  build(s, H) {
    this.L = s.lines; const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="920x330" data-max="128" style="display:block">${H.rich(k)}</span></p>`;
    return `<div data-prop class="pp" style="position:absolute;left:100px;top:690px;width:880px;height:860px;background:#fff;border-radius:14px;box-shadow:0 26px 60px rgba(70,10,30,.22)"></div>` +
      s.lines.map(([a, b]) => `<div class="ln" data-prop style="position:absolute;left:150px;top:745px;width:780px;height:118px;display:flex;align-items:center;justify-content:space-between;padding:0 30px;border-radius:20px;font-size:58px"><span>${H.esc(a)}</span><span style="font:600 44px Inter;letter-spacing:0">${H.esc(b)}</span></div>`).join('') + l('n1', s.hook) + l('n2', s.mid) + l('n3', s.after);
  },
  seek(t, H) {
    let d = 0, k = 0; const m = H.inOut(H.P(t, 4.45, .5));
    H.$$('.ln').forEach((e, i) => {
      if (this.L[i][1] === 'required') { H.set(e, {y: H.lerp(i * 128, 190 + k++ * 230, m), s: 1 + .06 * m}); e.style.background = `rgba(138,28,59,${m})`; e.style.color = m > .5 ? '#fff' : 'var(--ink)'; }
      else { const p = H.P(t, 2.9 + d++ * .35, .55); H.set(e, {x: 60 * p, y: i * 128 + 1300 * p * p, r: (i % 2 ? 14 : -12) * p, o: p < 1 ? 1 : 0}); e.style.color = 'var(--ink)'; }
    });
    [['.n1', 0, 2.4], ['.n2', 2.4, 5], ['.n3', 5, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a || -1, .3))}));
  }
});
