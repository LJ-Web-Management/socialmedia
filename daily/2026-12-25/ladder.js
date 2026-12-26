// ladder: a ladder leans far too flat, then its foot slides in until it stands at the 4 up, 1 out angle.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.6, mood: 'calm', stops: [1.4, 3.6, 6.8], cues: {whoosh: [4.9], ding: [5.6]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="920x310" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    const L = 900, rungs = [...Array(9)].map((_, i) => `<path d="M-46 ${-70 - i * 95}H46"/>`).join('');
    return `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <rect x="790" y="640" width="290" height="860" fill="#2E5C86"/><rect y="1500" width="1080" height="420" fill="#0A2036"/>
      <g class="ld" fill="none" stroke="#FFC61A" stroke-linecap="round" stroke-width="24"><path d="M-46 0V${-L}M46 0V${-L}" stroke-width="30"/>${rungs}</g>
      <g class="dm" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"><path d="M860 640V1490M835 640h50M835 1490h50"/><path d="M572 1550H790M572 1525v50M790 1525v50"/></g>
      <g class="dn" fill="#fff" font-family="Sora" font-weight="800" text-anchor="middle"><text x="955" y="1110" font-size="130">4</text><text x="681" y="1690" font-size="110">1</text></g></svg>` + l('e1', s.found) + l('e2', s.ask) + l('e3', s.after);
  },
  seek(t, H) {
    const p = H.inOut(H.P(t, 4.8, .8)), L = 900, wob = t > 2.3 && t < 3.1 ? 5 * Math.sin(t * 34) : 0;
    const d = H.lerp(610, L / Math.sqrt(17), p) + wob, a = Math.asin(d / L) * 180 / Math.PI;
    H.$('.ld').setAttribute('transform', `translate(${(742 - d).toFixed(2)} 1486) rotate(${a.toFixed(3)})`);
    const o = H.P(t, 5.6, .2); H.$('.dm').style.opacity = o; H.$('.dn').style.opacity = o;
    [['.e1', 0, 2.3], ['.e2', 2.3, 4.7], ['.e3', 4.7, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
