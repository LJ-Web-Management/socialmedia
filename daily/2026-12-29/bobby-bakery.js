// Nadia's bakery: one loaf, warm at 4 a.m., unsold at noon, unfound in a search; then that loaf is the picture on a website that narrows into a phone.
// spec: hook, noon, look, offer, terms, head (headline on the website), btn.
FOCUS.design({
  dur: 11.9, mood: 'soft', stops: [1.3, 3.8, 6.3, 8.1, 9.7, 11.4], cues: {tick: [5, 5.2, 5.4, 5.6], whoosh: [7.3, 8.6], pop: [9.6], ding: [10.4]},
  build(s, H) {
    this.head = s.head;
    const l = (c, k, col, y = 320) => `<p class="mid ${c}" style="top:${y}px;color:${col}"><span data-fit="800x350" data-max="124" style="display:block">${H.rich(k)}</span></p>`;
    const loaf = `<ellipse cx="0" cy="205" rx="400" ry="38" fill="#000" opacity=".35"/><path d="M-370 90C-370 -120 -190 -215 0 -215S370 -120 370 90C370 175 250 205 0 205S-370 175 -370 90Z" fill="url(#lf)"/>
      <g fill="none" stroke-linecap="round"><path d="M-235 60Q-215 -90 -110 -165M-75 85Q-60 -80 25 -190M95 80Q110 -60 165 -150" stroke="#7A3A12" stroke-width="50"/><path d="M-228 58Q-208 -84 -106 -158M-68 83Q-53 -76 30 -182M102 78Q117 -56 170 -143" stroke="#F7DDA8" stroke-width="32"/></g>
      <g fill="#FFF6E2" opacity=".5">${[...Array(46)].map((_, i) => `<circle cx="${(300 * Math.sin(i * 2.4) * Math.sqrt(i / 46)).toFixed(0)}" cy="${(-40 + 130 * Math.cos(i * 2.4) * Math.sqrt(i / 46)).toFixed(0)}" r="${3 + i % 4}"/>`).join('')}</g>`;
    return `<style>#end em{color:#1F5BFF}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <defs><radialGradient id="lf" cx=".38" cy=".22" r=".85"><stop offset="0" stop-color="#F0B25C"/><stop offset=".5" stop-color="#C97A2B"/><stop offset="1" stop-color="#7C3E14"/></radialGradient><radialGradient id="gw"><stop offset="0" stop-color="#FFB24D" stop-opacity=".55"/><stop offset="1" stop-color="#FFB24D" stop-opacity="0"/></radialGradient>
        <clipPath id="wn"><rect class="wc"/></clipPath></defs>
      <g class="sc"><rect width="1080" height="1920" fill="#0B1A3A"/><ellipse class="gl" cx="540" cy="1150" rx="640" ry="620" fill="url(#gw)"/><rect y="1350" width="1080" height="50" fill="#5B3A24"/><rect y="1400" width="1080" height="22" fill="#38220F"/>
        <g class="st" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"><path d="M430 900Q390 850 430 800T430 700"/><path d="M540 880Q500 830 540 780T540 680"/><path d="M650 900Q610 850 650 800T650 700"/></g><g class="lo" transform="translate(540 1158) scale(.98)">${loaf}</g></g>
      <g class="se"><rect x="150" y="1010" width="780" height="170" rx="85" fill="#fff"/><circle cx="245" cy="1088" r="30" fill="none" stroke="#1F5BFF" stroke-width="13"/><path d="M268 1111L294 1137" stroke="#1F5BFF" stroke-width="13" stroke-linecap="round"/><text class="q" x="325" y="1114" font-family="Sora" font-weight="700" font-size="62" letter-spacing="-2" fill="#0B1A3A"></text></g>
      <g class="wb"><rect class="wf" fill="#0B1A3A"/><g clip-path="url(#wn)"><rect class="wh" fill="#fff"/><rect class="wp" fill="#0B1A3A"/><g class="wl"><ellipse rx="520" ry="380" fill="url(#gw)"/>${loaf}</g></g><g class="dt"><circle r="10" fill="#7D8FB8"/><circle cx="34" r="10" fill="#7D8FB8"/><circle cx="68" r="10" fill="#7D8FB8"/></g>
        <g class="hd" font-family="Source Serif 4" font-weight="700" fill="#0B1A3A"><text class="h1"></text><text class="h2"></text></g><g class="bt"><rect x="-165" y="-52" width="330" height="104" rx="52" fill="#1F5BFF"/><text y="17" text-anchor="middle" font-family="Sora" font-weight="700" font-size="48" letter-spacing="-1" fill="#fff">${H.esc(s.btn)}</text></g>
        <g class="th"><path d="M-62 40Q-62 -48 0 -48T62 40L120 620H-60Z" fill="#B97A56"/><path d="M-36 14Q-36 -30 0 -30T36 14V30Q0 44 -36 30Z" fill="#E9BFA4"/></g></g></svg>
      <p class="dc" data-prop style="position:absolute;left:145px;right:140px;top:1525px;text-align:left;font:600 34px/1.2 Inter,sans-serif;letter-spacing:0;opacity:0">Design concept</p>
      <p class="pr" style="position:absolute;left:140px;right:140px;top:640px;text-align:center;color:#1F5BFF;font-size:390px;letter-spacing:-.06em;line-height:1">$49</p>
      <p class="tm" style="position:absolute;left:140px;right:140px;top:1110px;text-align:center;font:700 56px/1.4 Inter,sans-serif;letter-spacing:0">${s.terms.map(H.esc).join('<br>')}</p>` + l('p1', s.hook, '#fff') + l('p2', s.noon, '#fff') + l('p3', s.look, '#fff') + l('p4', s.offer, 'var(--fg)', 310);
    },
  seek(t, H) {
    const T = [0, 2.6, 4.9, 7.3, 10.4], n = T.filter(x => t >= x).length - 1, show = (q, o) => { H.$(q).style.opacity = o; }, A = (q, o) => { for (const k in o) H.$(q).setAttribute(k, o[k]); };
    H.$('#stage').style.setProperty('--ac', n < 3 ? '#FFC46B' : '#1F5BFF');
    show('.sc', n < 3 ? 1 : 0); show('.gl', n === 0 ? .85 + .15 * Math.sin(t * 5) : .12); show('.st', n === 0 ? .5 : 0); A('.st', {transform: `translate(${(10 * Math.sin(t * 2.5)).toFixed(1)} ${(-14 * t).toFixed(1)})`});
    show('.lo', n === 2 ? .22 : 1); show('.se', n === 2 ? 1 : 0); H.$('.q').textContent = 'bakery near me'.slice(0, Math.round(14 * H.P(t, 4.9, .8)));
    show('.wb', n === 3 ? 1 : 0); show('.dc', n === 3 ? .75 : 0); show('.pr', n === 4 ? 1 : 0); show('.tm', n === 4 ? 1 : 0);
    // the window: 800x620 browser -> 440x800 phone. m = 0 desktop, 1 phone
    const m = H.inOut(H.P(t, 8.5, .8)), L = (a, b) => H.lerp(a, b, m), W = L(800, 450), Ht = L(760, 830), X = 540 - W / 2, Y = L(730, 645), bar = L(60, 44), pic = L(360, 400), top = Y + bar;
    A('.wf', {x: X, y: Y, width: W, height: Ht, rx: L(28, 62)}); A('.wc', {x: X + 12, y: top, width: W - 24, height: Ht - bar - 12, rx: L(14, 48)});
    A('.wh', {x: X, y: top, width: W, height: Ht}); A('.wp', {x: X, y: top, width: W, height: pic});
    A('.wl', {transform: `translate(${L(540, 540)} ${top + pic * .55}) scale(${L(.72, .5)})`}); A('.dt', {transform: `translate(${X + 40} ${Y + 31})`}); show('.dt', 1 - m);
    const [a, b] = this.head, fs = L(66, 50);
    A('.h1', {x: X + L(44, 40), y: top + pic + L(88, 84), 'font-size': fs}); A('.h2', {x: X + L(44, 40), y: top + pic + L(160, 150), 'font-size': fs}); H.$('.h1').textContent = a; H.$('.h2').textContent = b;
    const bx = L(360, 540), by = top + pic + L(258, 252), pr = t > 9.6 ? 1 - .06 * Math.sin(Math.PI * H.P(t, 9.75, .3)) : 1; A('.bt', {transform: `translate(${bx} ${by}) scale(${pr.toFixed(3)})`});
    const q = H.out(H.P(t, 9.25, .45)); show('.th', q > 0 ? 1 : 0); A('.th', {transform: `translate(${(640 + 160 * (1 - q)).toFixed(1)} ${(by + 50 + 420 * (1 - q)).toFixed(1)}) rotate(-12)`});
    H.set(H.$('.pr'), {o: n === 4 ? 1 : 0, s: n === 4 ? .8 + .2 * H.back(H.P(t, 10.4, .35)) : 1});
    ['.p1', '.p2', '.p3', '.p4'].forEach((c, i) => H.set(H.$(c), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
