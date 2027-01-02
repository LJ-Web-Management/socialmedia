// contour-map: a paper map draws itself: hill contours, a river, a road and a pin, while three answers about the job appear.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 8.6, mood: 'calm', stops: [1.4, 4, 7.9], cues: {blip: [.4, .9, 1.4], whoosh: [2.9], ding: [6.4]},
  build(s, H) {
    const l = (c, k, x) => `<div class="mid ${c}" style="top:250px"><span data-fit="800x${x ? 290 : 370}" data-max="${x ? 146 : 116}" style="display:block">${H.rich(k)}</span>${x ? `<p style="font:600 38px/1.25 Inter,sans-serif;letter-spacing:0;margin-top:26px">${H.esc(x)}</p>` : ''}</div>`;
    const blob = (cx, cy, R, k) => { let d = ''; for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI, r = R * (1 + .13 * Math.sin(2 * a + k) + .08 * Math.sin(3 * a + k * 2) + .04 * Math.sin(5 * a)); d += `${i ? 'L' : 'M'}${(cx + r * 1.12 * Math.cos(a)).toFixed(1)} ${(cy + r * .9 * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
    const F = ['#E4EBC4', '#D3DFA6', '#BFD187', '#A7BF69', '#8FAB50'], R = [300, 240, 182, 126, 70];
    return `<style>#end em{color:#B4441A}.dr{fill:none;stroke-linecap:round;stroke-linejoin:round}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><defs><clipPath id="mp"><rect x="150" y="700" width="780" height="860"/></clipPath></defs>
      <rect x="162" y="716" width="780" height="860" fill="#0F2A52" opacity=".18"/><g clip-path="url(#mp)"><rect x="150" y="700" width="780" height="860" fill="#F7F2DD"/>
      ${R.map((r, i) => `<path class="ct" d="${blob(410, 1010, r, .6)}" fill="${F[i]}" stroke="#6E7F3A" stroke-width="6"/>`).join('')}
      ${R.slice(2).map((r, i) => `<path class="cu" d="${blob(760, 1400, r, 2.1)}" fill="${F[i]}" stroke="#6E7F3A" stroke-width="6"/>`).join('')}
      <path class="dr rv" pathLength="1" d="M960 760C800 800 800 960 720 1080S560 1260 430 1330S250 1480 200 1600" stroke="#3F97D8" stroke-width="46"/>
      <path class="dr rd" pathLength="1" d="M130 1230C300 1240 420 1230 530 1200S700 1180 800 1120S900 1060 960 1050" stroke="#B4441A" stroke-width="18"/>
      <path d="M410 700V1560M670 700V1560M150 1130H930" stroke="#0F2A52" stroke-width="4" opacity=".13"/></g>
      <g class="pn"><path d="M0 0C-70 -100 -84 -130 -84 -170A84 84 0 0 1 84 -170C84 -130 70 -100 0 0Z" fill="#D9381E"/><circle cy="-170" r="32" fill="#fff"/></g></svg>` + l('b1', s.job) + l('b2', s.pay, s.src) + l('b3', s.train);
    },
  seek(t, H) {
    const grow = (q, a, cx, cy) => H.$$(q).forEach((e, i, all) => { const p = i < 2 && q === '.ct' ? 1 : H.out(H.P(t, a + i * .3, .6)); e.setAttribute('transform', `translate(${cx} ${cy}) scale(${p.toFixed(3)}) translate(${-cx} ${-cy})`); e.style.opacity = p > 0 ? 1 : 0; });
    grow('.ct', -.3, 410, 1010); grow('.cu', 1.2, 760, 1400);
    [['.rv', 2.5, 1.5], ['.rd', 4.3, 1.4]].forEach(([q, a, d]) => { const p = H.inOut(H.P(t, a, d)), e = H.$(q); e.style.strokeDasharray = `${p} 2`; e.style.opacity = p > 0 ? 1 : 0; });
    const p = H.P(t, 6.1, .35); H.$('.pn').setAttribute('transform', `translate(530 ${(1200 - 500 * (1 - p * p)).toFixed(1)}) scale(${(1 + .12 * Math.sin(Math.PI * H.P(t, 6.45, .3))).toFixed(3)})`); H.$('.pn').style.opacity = p > 0 ? 1 : 0;
    [['.b1', 0, 2.7], ['.b2', 2.7, 5.8], ['.b3', 5.8, 99]].forEach(([q, a, z]) => H.set(H.$(q), {o: t >= a && t < z ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
