// bakery-orders: Nadia's loaf at 4 a.m.; order notes pile up around it and one slips off the shelf; then every order lands on one list.
// spec: hook, ways, missed, after (one line each), list (title on the list card).
FOCUS.design({
  dur: 10.4, mood: 'soft', stops: [1.3, 4.6, 6.6, 9.8], cues: {pop: [2.7, 3.1, 3.5, 3.9], whoosh: [5.9], tick: [7.9, 8.15, 8.4], ding: [9]},
  build(s, H) {
    const l = (c, k, col) => `<p class="mid ${c}" style="top:320px;color:${col}"><span data-fit="800x350" data-max="124" style="display:block">${H.rich(k)}</span></p>`;
    const loaf = `<ellipse cx="0" cy="205" rx="400" ry="38" fill="#000" opacity=".35"/><path d="M-370 90C-370 -120 -190 -215 0 -215S370 -120 370 90C370 175 250 205 0 205S-370 175 -370 90Z" fill="url(#lf)"/>
      <g fill="none" stroke-linecap="round"><path d="M-235 60Q-215 -90 -110 -165M-75 85Q-60 -80 25 -190M95 80Q110 -60 165 -150" stroke="#7A3A12" stroke-width="50"/><path d="M-228 58Q-208 -84 -106 -158M-68 83Q-53 -76 30 -182M102 78Q117 -56 170 -143" stroke="#F7DDA8" stroke-width="32"/></g>
      <g fill="#FFF6E2" opacity=".5">${[...Array(46)].map((_, i) => `<circle cx="${(300 * Math.sin(i * 2.4) * Math.sqrt(i / 46)).toFixed(0)}" cy="${(-40 + 130 * Math.cos(i * 2.4) * Math.sqrt(i / 46)).toFixed(0)}" r="${3 + i % 4}"/>`).join('')}</g>`;
    const col = ['#FFE27A', '#FF9E8A', '#9BE3C4', '#8DB4FF'], bar = (x, y, w, h, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#0B1A3A" opacity="${o}"/>`;
    const note = i => `<g class="nt n${i}"><rect x="-105" y="-105" width="210" height="210" rx="10" fill="${col[i]}"/>${bar(-75, -62, 130, 20, .8)}${bar(-75, -18, 150, 16, .4)}${bar(-75, 20, 95, 16, .4)}</g>`;
    const row = i => `<g class="rw r${i}"><rect x="-350" y="-62" width="700" height="124" rx="26" fill="${i === 3 ? '#DCE7FF' : '#F1F3F8'}"/><rect x="-320" y="-32" width="64" height="64" rx="14" fill="${col[i]}"/>${bar(-220, -28, [300, 240, 330, 270][i], 22, .85)}${bar(-220, 12, [190, 230, 160, 210][i], 16, .35)}<g class="ck"><circle cx="290" r="34" fill="#1F5BFF"/><path d="M274 1L286 13L308 -11" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
    return `<style>#end em{color:#1F5BFF}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><defs><radialGradient id="lf" cx=".38" cy=".22" r=".85"><stop offset="0" stop-color="#F0B25C"/><stop offset=".5" stop-color="#C97A2B"/><stop offset="1" stop-color="#7C3E14"/></radialGradient><radialGradient id="gw"><stop offset="0" stop-color="#FFB24D" stop-opacity=".55"/><stop offset="1" stop-color="#FFB24D" stop-opacity="0"/></radialGradient></defs>
      <g class="sc"><rect width="1080" height="1920" fill="#0B1A3A"/><ellipse class="gl" cx="540" cy="1150" rx="640" ry="620" fill="url(#gw)"/><rect y="1350" width="1080" height="50" fill="#5B3A24"/><rect y="1400" width="1080" height="22" fill="#38220F"/>
        <g class="st" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"><path d="M430 900Q390 850 430 800T430 700"/><path d="M540 880Q500 830 540 780T540 680"/><path d="M650 900Q610 850 650 800T650 700"/></g><g class="lo" transform="translate(540 1158) scale(.98)">${loaf}</g></g>
      <g class="cd" transform="translate(0 45)"><rect x="140" y="680" width="800" height="830" rx="48" fill="#fff"/><rect x="140" y="680" width="800" height="150" rx="48" fill="#0B1A3A"/><rect x="140" y="770" width="800" height="60" fill="#0B1A3A"/><text x="190" y="779" font-family="Sora" font-weight="800" font-size="64" letter-spacing="-2" fill="#fff">${H.esc(s.list)}</text>${[0, 1, 2, 3].map(row).join('')}</g>
      ${[0, 1, 2, 3].map(note).join('')}</svg>
      <img src="brand/lj-logo.png" alt="" style="position:absolute;right:140px;top:120px;height:150px;padding:12px 16px;border-radius:20px;background:rgba(255,255,255,.9)">` + l('p1', s.hook, '#fff') + l('p2', s.ways, '#fff') + l('p3', s.missed, '#fff') + l('p4', s.after, 'var(--fg)');
  },
  seek(t, H) {
    const T = [0, 2.5, 5.3, 7.4], n = T.filter(x => t >= x).length - 1, show = (q, o) => { H.$(q).style.opacity = o; };
    H.$('#stage').style.setProperty('--ac', n < 3 ? '#FFC46B' : '#1F5BFF');
    show('.sc', n < 3 ? 1 : 0); show('.cd', n === 3 ? 1 : 0); show('.gl', n === 0 ? .85 + .15 * Math.sin(t * 5) : .3); show('.st', n === 0 ? .5 : 0);
    H.$('.st').setAttribute('transform', `translate(${(10 * Math.sin(t * 2.5)).toFixed(1)} ${(-14 * t).toFixed(1)})`);
    [[265, 1010, -9], [470, 1120, 6], [660, 1000, -5], [800, 1190, 11]].forEach(([x, y, r], i) => {
      const p = H.P(t, 2.6 + i * .4, .3), f = i === 3 ? H.P(t, 5.7, 1) : 0, e = H.$('.n' + i);
      e.setAttribute('transform', `translate(${(x + 40 * f).toFixed(1)} ${(y + 900 * f * f).toFixed(1)}) rotate(${(r + 75 * f).toFixed(2)}) scale(${(1.5 - .5 * H.out(p)).toFixed(3)})`);
      e.style.opacity = n < 3 && p > 0 ? (n === 2 && i < 3 ? .35 : 1) : 0;
      const q = H.P(t, 7.5 + i * .3, .4), c = H.back(H.P(t, 7.85 + i * .3, .3)), w = H.$('.r' + i);
      w.setAttribute('transform', `translate(540 ${(922 + i * 150 + 260 * (1 - H.out(q))).toFixed(1)})`); w.style.opacity = q;
      w.querySelector('.ck').style.opacity = H.P(t, 7.85 + i * .3, .1); w.querySelector('.ck').setAttribute('transform', `translate(${(290 * (1 - c)).toFixed(1)} 0) scale(${Math.max(.01, c).toFixed(3)})`);
    });
    ['.p1', '.p2', '.p3', '.p4'].forEach((c, i) => H.set(H.$(c), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
