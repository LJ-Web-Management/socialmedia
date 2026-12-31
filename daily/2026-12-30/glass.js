// glass: a tumbler of murky water clears from the top down, then someone drinks it down.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 8.4, mood: 'calm', stops: [1.4, 4, 7.6], cues: {blip: [.5, 1, 1.5], ding: [2.3], whoosh: [6.4]},
  build(s, H) {
    const l = (c, k, x) => `<div class="mid ${c}" style="top:255px"><span data-fit="800x${x ? 300 : 390}" data-max="${x ? 150 : 116}" style="display:block">${H.rich(k)}</span>${x ? `<p style="font:600 38px/1.25 Inter,sans-serif;letter-spacing:0;margin-top:26px">${H.esc(x)}</p>` : ''}</div>`;
    const G = 'M290 730L345 1540Q350 1580 392 1580H688Q730 1580 735 1540L790 730Z';
    return `<style>#end em{color:#0A66B0}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <defs><clipPath id="gg"><path d="M312 730L366 1520Q370 1552 402 1552H678Q710 1552 714 1520L768 730Z"/></clipPath><clipPath id="gd"><rect class="dl" x="200" width="700" height="1200"/></clipPath></defs>
      <ellipse cx="540" cy="1582" rx="290" ry="30" fill="#0F2A52" opacity=".18"/><path d="${G}" fill="#fff" opacity=".5"/>
      <g clip-path="url(#gg)"><path class="cw" fill="#3FA9F0"/><g clip-path="url(#gd)"><path class="mw" fill="#8A6A34"/>${[...Array(26)].map((_, i) => `<circle class="sk" r="${7 + i % 5 * 3}" fill="${i % 3 ? '#4F3A17' : '#5F7A2C'}"/>`).join('')}</g><path class="sf" fill="none" stroke="#fff" stroke-width="10" opacity=".6"/></g>
      <path d="${G}" fill="none" stroke="#0F2A52" stroke-width="16" stroke-linejoin="round"/><path d="M362 800L402 1430" stroke="#fff" stroke-width="26" stroke-linecap="round" opacity=".7"/></svg>` + l('b1', s.job) + l('b2', s.pay, s.src) + l('b3', s.train);
  },
  seek(t, H) {
    const c = H.inOut(H.P(t, .5, 1.8)), lv = 850 + 420 * H.inOut(H.P(t, 5.9, 1.9)) , w = x => lv + 9 * Math.sin(x / 70 + t * 4);
    let d = ''; for (let x = 280; x <= 800; x += 20) d += `${d ? 'L' : 'M'}${x} ${w(x).toFixed(1)}`;
    H.$('.sf').setAttribute('d', d); H.$('.cw').setAttribute('d', d + 'V1600H280Z'); H.$('.mw').setAttribute('d', d + 'V1600H280Z');
    H.$('.dl').setAttribute('y', H.lerp(820, 1600, c));
    H.$$('.sk').forEach((e, i) => { e.setAttribute('cx', (540 + 185 * Math.sin(i * 2.4 + t * .25)).toFixed(1)); e.setAttribute('cy', (900 + (i * 137 % 620) + 14 * Math.sin(t * 1.6 + i)).toFixed(1)); });
    [['.b1', 0, 2.6], ['.b2', 2.6, 5.6], ['.b3', 5.6, 99]].forEach(([q, a, z]) => H.set(H.$(q), {o: t >= a && t < z ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
