// roll: a paper roll unwinds until only the bare tube is left; then it is full again before anyone had to notice.
// spec: found, lost, after (one line each).
FOCUS.design({
  dur: 7.2, mood: 'drive', stops: [1.2, 4, 6.4], cues: {whoosh: [4.9], ding: [5.4]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x340" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <path d="M0 1010H900" stroke="#4A4F57" stroke-width="34" stroke-linecap="round"/>
      <g class="ro"></g></svg>` + l('p1', s.found) + l('p2', s.lost) + l('p3', s.after);
  },
  seek(t, H) {
    const TU = 84, FULL = 300, use = H.P(t, .2, 3.1), back = H.back(H.P(t, 4.8, .55));
    const R = t < 4.8 ? Math.sqrt(H.lerp(FULL * FULL, TU * TU, use)) : H.lerp(TU, FULL, back), cy = 1010, a = 270, b = 730;
    const cyl = (r, f, e, st) => `<path d="M${a} ${cy - r}H${b}A${r * .34} ${r} 0 0 1 ${b} ${cy + r}H${a}A${r * .34} ${r} 0 0 1 ${a} ${cy - r}Z" fill="${f}"/><ellipse cx="${b}" cy="${cy}" rx="${r * .34}" ry="${r}" fill="${e}" stroke="${st}" stroke-width="6"/>`;
    let g = '';
    const paper = t < 3.3 || t > 4.8;
    if (paper) {
      g += cyl(R, '#FFFFFF', '#F1F3F6', '#C9D0DA');
      for (let r = TU + 34; r < R - 12; r += 34) g += `<ellipse cx="${b}" cy="${cy}" rx="${r * .34}" ry="${r}" fill="none" stroke="#D8DEE6" stroke-width="5"/>`;
      const x0 = a - R * .34, y1 = 1560, off = t < 3.3 ? (t * 520) % 230 : 60;
      g += `<path d="M${x0} ${cy}V${y1}H${b - R * .34}V${cy}Z" fill="#FFFFFF"/><path d="M${b - R * .34} ${cy + R * .3}V${y1}" stroke="#C9D0DA" stroke-width="6"/>`;
      for (let y = cy + off; y < y1; y += 230) if (y > cy + 60) g += `<path d="M${x0} ${y}H${b - R * .34}" stroke="#C3CBD6" stroke-width="6" stroke-dasharray="20 16"/>`;
      g += `<ellipse cx="${b}" cy="${cy}" rx="${TU * .34}" ry="${TU}" fill="#A8743C"/>`;
    } else g += cyl(TU, '#C58F52', '#7A4F22', '#8F6231');
    H.$('.ro').innerHTML = g;
    [['.p1', 0, 2.2], ['.p2', 2.2, 4.8], ['.p3', 4.8, 99]].forEach(([q, x, y]) => H.set(H.$(q), {o: t >= x && t < y ? 1 : 0, s: .92 + .08 * H.out(H.P(t, x, .3))}));
  }
});
