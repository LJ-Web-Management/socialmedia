// eyewash: boxes hide the eyewash station; the viewer's own eyelids shut over the question; they open on a clear station that runs.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.4, mood: 'calm', stops: [1.4, 3.7, 6.6], cues: {whoosh: [2.7], ding: [5.4]},
  build(s, H) {
    const l = (c, k, y, h) => `<p class="mid ${c}" style="top:${y}px"><span data-fit="800x${h}" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    const box = (x, y, w, h) => `<g class="bx"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#C98F4E" stroke="#8A5A26" stroke-width="8"/><rect x="${x + w / 2 - 28}" y="${y}" width="56" height="${h}" fill="#E3B679"/></g>`;
    return `<style>#end em{color:#0B6B4C}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <rect y="1560" width="1080" height="360" fill="#07382A"/>
      <rect x="518" y="860" width="44" height="700" fill="#D5DEE0"/><rect x="420" y="1530" width="240" height="34" rx="12" fill="#D5DEE0"/>
      <rect x="425" y="650" width="230" height="230" rx="26" fill="#fff"/><path d="M455 765Q540 675 625 765Q540 855 455 765Z" fill="none" stroke="#0B6B4C" stroke-width="16"/><circle cx="540" cy="765" r="26" fill="#0B6B4C"/>
      <g class="wt" fill="none" stroke="#9FE4FF" stroke-width="22" stroke-linecap="round"><path class="j1" d="M440 1140C450 940 560 940 590 1180"/><path class="j2" d="M640 1140C630 940 520 940 490 1180"/></g>
      <path d="M290 1180H790C780 1320 660 1370 540 1370S300 1320 290 1180Z" fill="#FFD91F"/><rect x="408" y="1130" width="64" height="56" rx="12" fill="#22313A"/><rect x="608" y="1130" width="64" height="56" rx="12" fill="#22313A"/>
      ${box(190, 1230, 370, 330)}${box(575, 1190, 330, 370)}${box(330, 950, 400, 270)}</svg>` + l('e1', s.found, 270, 330) + l('e3', s.after, 270, 330) +
      `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0" fill="#06110D"><path class="lt" d="M-200 -400H1280V860Q540 1160 -200 860Z"/><path class="lb" d="M-200 2400H1280V860Q540 1160 -200 860Z"/></svg>` + l('e2', s.ask, 690, 520);
  },
  seek(t, H) {
    const c = H.inOut(H.P(t, 2.3, .4)) * (1 - H.inOut(H.P(t, 4.9, .45))), u = 1 - c;
    H.$('.lt').setAttribute('transform', `translate(0 ${(-1300 * u).toFixed(1)})`); H.$('.lb').setAttribute('transform', `translate(0 ${(1300 * u).toFixed(1)})`);
    H.$$('.bx').forEach(e => { e.style.opacity = t < 3.5 ? 1 : 0; });
    const w = H.out(H.P(t, 5.25, .4)); H.$$('.wt path').forEach((e, i) => { e.style.strokeDasharray = '700 700'; e.style.strokeDashoffset = 700 * (1 - w); e.style.opacity = w > 0 ? 1 : 0; e.style.strokeWidth = 22 + 3 * Math.sin(t * 22 + i * 2); });
    H.set(H.$('.e1'), {o: t < 2.45 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 0, .3))});
    H.set(H.$('.e2'), {o: H.P(t, 2.65, .12) * (1 - H.P(t, 4.8, .12)), s: .92 + .08 * H.out(H.P(t, 2.65, .3))});
    H.set(H.$('.e3'), {o: t > 4.95 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 4.95, .3))});
  }
});
