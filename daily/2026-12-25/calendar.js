// calendar: one visit keeps hopping from day to day, then the customer picks a time and it stays put.
// spec: found, lost, after (one line each).
FOCUS.design({
  dur: 7.2, mood: 'drive', stops: [1.4, 3.6, 6.4], cues: {pop: [2.4, 2.9, 3.4, 3.9], ding: [5.2]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:1190px"><span data-fit="920x330" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    return `<div data-prop style="position:absolute;left:80px;top:290px;width:920px;height:820px;border-radius:40px;background:#fff;overflow:hidden;box-shadow:0 0 0 8px var(--fg)">
      <div style="display:flex;height:130px;background:var(--fg);color:#fff;font-size:56px">${D.map(d => `<span style="flex:1;display:flex;align-items:center;justify-content:center">${d}</span>`).join('')}</div>
      ${[1, 2, 3, 4].map(i => `<i style="position:absolute;left:${i * 184 - 2}px;top:130px;bottom:0;width:4px;background:#DDE3EA"></i>`).join('')}${[1, 2].map(i => `<i style="position:absolute;top:${130 + i * 230}px;left:0;right:0;height:4px;background:#DDE3EA"></i>`).join('')}
      <div class="vb" style="position:absolute;left:0;top:0;width:168px;height:214px;border-radius:26px;background:var(--ac);display:flex;align-items:center;justify-content:center"><svg width="120" height="120" viewBox="0 0 120 120" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path class="qm" d="M38 42C38 12 84 12 84 42C84 62 60 60 60 80M60 104v1"/><path class="ck" d="M24 62L50 88L98 34"/></svg></div></div>` + l('p1', s.found) + l('p2', s.lost) + l('p3', s.after);
  },
  seek(t, H) {
    const C = [[1, 0], [3, 1], [0, 2], [4, 0], [2, 2], [3, 1]], T = [2.4, 2.9, 3.4, 3.9, 4.8];
    let x = C[0][0], y = C[0][1], hop = 0;
    T.forEach((a, i) => { const p = H.inOut(H.P(t, a, .35)); x = H.lerp(x, C[i + 1][0], p); y = H.lerp(y, C[i + 1][1], p); hop = Math.max(hop, Math.sin(Math.PI * p)); });
    const w = t < 2.3 ? 4 * Math.sin(t * 9) : 0, ok = t >= 5.15;
    H.set(H.$('.vb'), {x: 8 + x * 184, y: 138 + y * 230, r: w, s: 1 + .15 * hop + (ok ? .12 * (1 - H.out(H.P(t, 5.15, .4))) : 0)});
    H.$('.vb').style.background = ok ? '#0E8A4F' : 'var(--ac)'; H.$('.qm').style.opacity = ok ? 0 : 1; H.$('.ck').style.opacity = ok ? 1 : 0;
    [['.p1', 0, 2.3], ['.p2', 2.3, 4.7], ['.p3', 4.7, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
