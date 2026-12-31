// timecard: a paper time card with empty rows waits in the punch clock; then each day stamps itself and the total appears.
// spec: found, wait, after (one line each).
FOCUS.design({
  dur: 8.2, mood: 'drive', stops: [1.6, 4, 7.8], cues: {tick: [.6, 1.4, 2.2, 3, 3.8, 4.6], blip: [5.5, 5.8, 6.1, 6.4, 6.7], ding: [7.2]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:255px"><span data-fit="800x380" data-max="118" style="display:block">${H.rich(k)}</span></p>`;
    const R = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    return `<style>#end em{color:#B0182B}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0" font-family="JetBrains Mono" font-weight="700">
      <g class="cd"><path d="M270 700H730L810 780V1700H270Z" fill="#FFF3DA"/><path d="M730 700V780H810Z" fill="#E3CFA5"/><circle cx="540" cy="752" r="22" fill="#B0182B"/>
        ${R.map((d, i) => `<path d="M300 ${925 + i * 112}H780" stroke="#DCC79B" stroke-width="5"/><text x="312" y="${900 + i * 112}" font-size="62" fill="#3A1418">${d}</text><path class="bl" d="M520 ${886 + i * 112}H760" stroke="#C9A98A" stroke-width="9" stroke-dasharray="26 18"/><g class="sm"><text x="640" y="${902 + i * 112}" text-anchor="middle" font-size="66" fill="#1450B8">8.0 h</text></g>`).join('')}</g>
      <g class="tt"><rect x="300" y="1395" width="480" height="104" rx="16" fill="#1450B8"/><text x="540" y="1470" text-anchor="middle" font-size="66" fill="#fff">40.0 h</text></g>
      <path d="M150 1540Q150 1510 180 1510H900Q930 1510 930 1540V1920H150Z" fill="#2A1216"/><rect x="230" y="1532" width="620" height="22" rx="11" fill="#000"/><circle class="lt" cx="540" cy="1640" r="26"/></svg>` + l('p1', s.found) + l('p2', s.wait) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.5 ? 0 : t < 5 ? 1 : 2, S = [5.45, 5.75, 6.05, 6.35, 6.65], hit = S.reduce((a, x) => a + (t >= x ? Math.exp(-(t - x) * 14) : 0), 0);
    H.$('.cd').setAttribute('transform', `translate(${n === 1 ? (5 * Math.sin(t * 22) * Math.exp(-((t - 2.5) % 1.2) * 5)).toFixed(1) : 0} ${(14 * hit).toFixed(1)})`);
    H.$$('.sm').forEach((e, i) => { e.style.opacity = t >= S[i] ? 1 : 0; }); H.$$('.bl').forEach((e, i) => { e.style.opacity = t >= S[i] ? 0 : (n === 1 ? .55 + .45 * Math.sin(t * 7) : 1); });
    H.$('.tt').style.opacity = H.P(t, 7.1, .15); H.$('.lt').setAttribute('fill', t > 7.1 ? '#4BE08A' : n < 2 && Math.sin(t * 7) > 0 ? '#FF4D4D' : '#5E2A30');
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 5][i], .3))}));
  }
});
