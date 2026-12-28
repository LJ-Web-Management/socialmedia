// photos: one instant photo of a finished job; it is lost among hundreds on a phone; then photos drop into the job's folder by themselves.
// spec: found, lost, after (one line each), job (folder label).
FOCUS.design({
  dur: 7.4, mood: 'soft', stops: [1.4, 3.9, 6.7], cues: {whoosh: [2.3], pop: [5.1, 5.45, 5.8], ding: [6.2]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x380" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    const pic = (i) => [`<rect width="400" height="360" fill="#A9DDF5"/><rect y="280" width="400" height="80" fill="#6BB36A"/><path d="M60 190L200 80L340 190V310H60Z" fill="#FFF3D6"/><path d="M36 200L200 70L364 200" fill="none" stroke="#B5452C" stroke-width="30" stroke-linejoin="round"/><rect x="170" y="215" width="62" height="95" fill="#6B4A9E"/>`,
      `<rect width="400" height="360" fill="#F6D9B8"/><rect x="110" y="40" width="180" height="290" fill="#2F7F8F"/><circle cx="260" cy="190" r="13" fill="#F2C14B"/>`,
      `<rect width="400" height="360" fill="#CFE8D2"/><rect x="180" y="190" width="40" height="150" fill="#7A4F2A"/><circle cx="200" cy="140" r="105" fill="#3E8B4A"/>`][i % 3];
    const pol = (c, i) => `<g class="${c}"><rect x="-230" y="-230" width="460" height="540" rx="14" fill="#fff" stroke="#1E0F4A" stroke-width="8"/><svg x="-200" y="-200" width="400" height="360" viewBox="0 0 400 360">${pic(i)}</svg></g>`;
    return `<style>#end em{color:#4B1FB0}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <g class="A">${pol('big', 0)}</g>
      <g class="B"><rect x="250" y="720" width="580" height="1300" rx="76" fill="#1E0F4A"/><clipPath id="scr"><rect x="276" y="746" width="528" height="1300" rx="52"/></clipPath><g clip-path="url(#scr)"><rect x="276" y="746" width="528" height="1300" fill="#fff"/><g class="gr">${[...Array(54)].map((_, i) => `<svg x="${282 + (i % 3) * 174}" y="${752 + Math.floor(i / 3) * 158}" width="168" height="152" viewBox="0 0 400 360" preserveAspectRatio="xMidYMid slice">${pic((i * 7 + Math.floor(i / 3)) % 3)}</svg>`).join('')}</g></g></g>
      <g class="C"><path d="M170 1000Q170 970 200 970H430L490 1030H880Q910 1030 910 1060V1540H170Z" fill="#3A1788"/>${pol('q0', 0)}${pol('q1', 1)}${pol('q2', 2)}<path d="M140 1180H940L910 1550Q908 1570 888 1570H192Q172 1570 170 1550Z" fill="#6A3BE0"/><text x="540" y="1405" text-anchor="middle" font-family="Sora" font-weight="800" font-size="88" letter-spacing="-3" fill="#fff">${H.esc(s.job)}</text></g></svg>` + l('e1', s.found) + l('e2', s.lost) + l('e3', s.after);
  },
  seek(t, H) {
    const n = t < 2.3 ? 0 : t < 4.8 ? 1 : 2; ['.A', '.B', '.C'].forEach((q, i) => { H.$(q).style.opacity = n === i ? 1 : 0; });
    H.$('.big').setAttribute('transform', `translate(540 1080) rotate(${(-4 + 1.5 * Math.sin(t * 2)).toFixed(2)}) scale(1.32)`);
    H.$('.gr').setAttribute('transform', `translate(0 ${(-1500 * H.inOut(H.P(t, 2.4, 2.3))).toFixed(1)})`);
    [0, 1, 2].forEach(i => { const p = H.P(t, 4.85 + i * .35, .4), y = H.lerp(700, 1230 - 40 * i, p * p); H.$('.q' + i).setAttribute('transform', `translate(${360 + i * 180} ${y.toFixed(1)}) rotate(${[-7, 4, 9][i]}) scale(.72)`); H.$('.q' + i).style.opacity = p > 0 ? 1 : 0; });
    [['.e1', 0, 2.3], ['.e2', 2.3, 4.8], ['.e3', 4.8, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
