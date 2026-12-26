// sheet: a total shows an error; the rows that count light up one by one and the total comes out right.
// spec: found, ask, after (one line each), rows = 5 x [amount, "Paid" | "Open"].
FOCUS.design({
  dur: 7.6, mood: 'soft', stops: [1.4, 3.4, 6.8], cues: {tick: [3.6, 4, 4.4], ding: [4.9]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="920x330" data-max="124" style="display:block">${H.rich(k)}</span></p>`;
    this.rows = s.rows; this.sum = s.rows.filter(r => r[1] === 'Paid').reduce((a, r) => a + r[0], 0);
    const cell = 'flex:1;display:flex;align-items:center;justify-content:center;border-right:5px solid #C9D6CE';
    return `<div data-prop style="position:absolute;left:90px;top:680px;width:900px;height:880px;background:#fff;border:5px solid #C9D6CE;font-size:70px;overflow:hidden">` +
      s.rows.map(r => `<div class="rw" style="display:flex;height:138px;border-bottom:5px solid #C9D6CE"><span style="${cell}">$${r[0]}</span><span style="${cell}">${H.esc(r[1])}</span></div>`).join('') +
      `<div class="tt" style="height:185px;display:flex;align-items:center;justify-content:center;font-size:104px"></div></div>` + l('n1', s.found) + l('n2', s.ask) + l('n3', s.after);
  },
  seek(t, H) {
    let k = 0; H.$$('.rw').forEach((e, i) => { const paid = this.rows[i][1] === 'Paid', on = paid && t >= 3.6 + .4 * k++; e.style.background = on ? '#8FE0AE' : '#fff'; e.style.opacity = t > 4.8 && !paid ? .35 : 1; });
    const ok = t >= 4.9, T = H.$('.tt'); T.textContent = ok ? '$' + this.sum : '#ERROR!'; T.style.color = ok ? '#fff' : '#C4271B'; T.style.background = ok ? 'var(--ac)' : '#FBE4E1';
    [['.n1', 0, 2.3], ['.n2', 2.3, 5.1], ['.n3', 5.1, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
