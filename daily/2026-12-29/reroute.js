// reroute: a street map; the dot drives up to a closed road, turns at the corner and still reaches the pin.
// spec: a, b, c (one line each).
FOCUS.design({
  dur: 7.6, mood: 'soft', stops: [1.6, 4, 7], cues: {tick: [1.5], whoosh: [2.9], ding: [5.4]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x280" data-max="132" style="display:block">${H.rich(k)}</span></p>`;
    const rd = 'M290 1960V940M-40 1290H1120M560 1290V1010H1120M800 1010V800';
    return `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <path d="${rd}" fill="none" stroke="#fff" stroke-width="104" stroke-linejoin="round"/>
      <path class="r1" d="M290 1960V1050" pathLength="1" fill="none" stroke="#2563EB" stroke-width="34" stroke-dasharray="1 2"/>
      <path class="r2" d="M290 1290H560V1010H800V850" pathLength="1" fill="none" stroke="#2563EB" stroke-width="34" stroke-linejoin="round" stroke-dasharray="1 2"/>
      <g><rect x="190" y="900" width="200" height="70" rx="12" fill="#fff" stroke="#12352A" stroke-width="10"/><path d="M215 965L255 905M285 965L325 905M345 965L380 912" stroke="#D5281E" stroke-width="24"/><path d="M215 970V1020M365 970V1020" stroke="#12352A" stroke-width="16"/></g>
      <g class="pn"><path d="M800 850C720 750 700 720 700 672A100 100 0 0 1 900 672C900 720 880 750 800 850Z" fill="#B3321B"/><circle cx="800" cy="672" r="40" fill="#fff"/></g>
      <g class="dt"><circle r="52" fill="#fff"/><circle r="36" fill="#2563EB"/></g></svg>` + l('p1', s.a) + l('p2', s.b) + l('p3', s.c);
  },
  seek(t, H) {
    const a = H.inOut(H.P(t, -.6, 2.1)), bk = H.inOut(H.P(t, 2.5, .5)), g = H.inOut(H.P(t, 3, 2.3));
    H.$('.r1').setAttribute('stroke-dashoffset', (1 - (bk ? H.lerp(1, 670 / 910, bk) : a)).toFixed(4)); H.$('.r2').setAttribute('stroke-dashoffset', (1 - g).toFixed(4)); H.$('.r2').style.opacity = g > 0 ? 1 : 0;
    let x = 290, y = H.lerp(1960, 1050, a);
    if (bk) y = H.lerp(1050, 1290, bk);
    if (g) { let d = g * 950; const seg = [[290, 1290, 1, 0, 270], [560, 1290, 0, -1, 280], [560, 1010, 1, 0, 240], [800, 1010, 0, -1, 160]]; for (const [X, Y, u, v, L] of seg) { const k = Math.min(d, L); x = X + u * k; y = Y + v * k; d -= k; if (d <= 0) break; } }
    H.$('.dt').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    H.$('.pn').setAttribute('transform', `translate(0 ${(-26 * Math.abs(Math.sin(H.P(t, 5.3, .7) * Math.PI * 2)) * (t < 6 ? 1 : 0)).toFixed(1)})`);
    const n = t < 2.5 ? 0 : t < 5 ? 1 : 2;
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 5][i], .3))}));
  }
});
