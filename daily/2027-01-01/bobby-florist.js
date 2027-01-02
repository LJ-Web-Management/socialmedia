// Marcus the florist: he looks at us over his roses; then a visitor taps all over his pretty page and nothing happens; the page closes; then the same page with one button.
// spec: hook, trouble, leave, offer, deal, terms, shop, btn, look (see templates/bobby.js).
FOCUS.design({
  dur: 11.5, mood: 'soft', stops: [2, 5, 6.6, 8.6, 11], cues: {tick: [3.5, 4.1, 4.7, 5.3], whoosh: [6.1], pop: [8.6], ding: [9.5]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:315px"><span data-fit="800x280" data-max="104" style="display:block">${H.rich(k)}</span></p>`;
    const rose = (x, y, r, a, b) => `<g transform="translate(${x} ${y}) scale(${r / 100})"><circle r="100" fill="${a}"/><path d="M-70 -20Q-60 -80 0 -76T70 -16Q66 60 0 66T-58 20Q-50 -40 4 -42T40 8Q30 40 -4 34T-22 0" fill="none" stroke="${b}" stroke-width="15" stroke-linecap="round"/></g>`;
    const leaf = (x, y, r) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0Q50 -60 130 0Q50 60 0 0Z" fill="#6FBF73"/>`;
    const C = [['#F2557E', '#B92A55'], ['#FFD0DC', '#E58AA4'], ['#FFB23E', '#D07E10']];
    const phone = k => `<rect x="300" y="650" width="480" height="910" rx="62" fill="#0A1F18"/><rect x="322" y="672" width="436" height="866" rx="42" fill="#FFF7F2"/><text x="540" y="770" text-anchor="middle" font-family="Source Serif 4" font-weight="700" font-size="58" fill="#1F4D3A">${H.esc(s.shop)}</text>
      ${[0, 1, 2, 3].map(i => `<g><rect x="${346 + (i % 2) * 200}" y="${810 + (i >> 1) * 230}" width="188" height="214" rx="22" fill="${['#FCE3EA', '#FFF0D2', '#E5F2E3', '#FCE3EA'][i]}"/>${rose(440 + (i % 2) * 200, 917 + (i >> 1) * 230, 66, ...C[[0, 2, 1, 0][i]])}</g>`).join('')}
      ${k ? `<g class="bt"><rect x="-190" y="-64" width="380" height="128" rx="64" fill="#D81B60"/><text y="20" text-anchor="middle" font-family="Sora" font-weight="700" font-size="54" letter-spacing="-1" fill="#fff">${H.esc(s.btn)}</text></g>` : ''}`;
    const fr = [[190, 1500, 92, 0], [330, 1420, 80, 1], [460, 1510, 98, 2], [610, 1430, 84, 0], [745, 1510, 96, 1], [885, 1450, 82, 2], [270, 1620, 90, 2], [540, 1630, 92, 0], [820, 1630, 92, 0], [400, 1700, 90, 1], [680, 1700, 92, 2], [120, 1660, 90, 1], [960, 1620, 90, 1]];
    return `<style>#end em{color:#C2185B}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <g class="w0">${BOBBY.svg({mood: 1, x: 190, y: 670, s: 1.75, look: s.look})}<rect x="0" y="1690" width="1080" height="230" fill="#0E2F24"/>${[[120, 1440, -60], [420, 1400, -80], [700, 1400, -70], [930, 1420, -40]].map(a => leaf(...a)).join('')}${fr.map(([x, y, r, c]) => rose(x, y, r, ...C[c])).join('')}</g>
      <g class="w1">${phone(0)}<circle class="rp" r="60" fill="none" stroke="#1F4D3A" stroke-width="12"/><circle class="fg" r="40" fill="#1F4D3A" opacity=".75"/></g>
      <g class="w3">${phone(1)}</g></svg>
      <p class="dc" data-prop style="position:absolute;left:140px;right:140px;top:1580px;text-align:center;font:600 34px/1.2 Inter,sans-serif;letter-spacing:0">Design concept</p>
      <p class="pr" style="position:absolute;left:140px;right:140px;top:640px;text-align:center;color:var(--ac);font-size:380px;letter-spacing:-.06em;line-height:1">$49</p>
      <p class="tm" style="position:absolute;left:140px;right:140px;top:1100px;text-align:center;font:700 56px/1.4 Inter,sans-serif;letter-spacing:0">${s.terms.map(H.esc).join('<br>')}</p>` + l('p0', s.hook) + l('p1', s.trouble) + l('p2', s.leave) + l('p3', s.offer) + l('p4', s.deal);
  },
  seek(t, H) {
    const T = [0, 2.8, 5.9, 7.1, 9.5], n = T.filter(x => t >= x).length - 1, show = (q, o) => { H.$(q).style.opacity = o; };
    show('.w0', n === 0 ? 1 : 0); show('.w1', n === 1 || n === 2 ? 1 : 0); show('.w3', n === 3 ? 1 : 0); show('.dc', n === 3 ? .8 : 0); show('.tm', n === 4 ? 1 : 0);
    const K = [[440, 917], [640, 1147], [640, 917], [540, 1400]], i = Math.max(0, Math.min(3, Math.floor((t - 3.2) / .6))), u = H.P(t, 3.2 + i * .6, .28), a = i ? K[i - 1] : [640, 1400], e = H.inOut(u), x = H.lerp(a[0], K[i][0], e), y = H.lerp(a[1], K[i][1], e), r = H.P(t, 3.48 + i * .6, .3);
    H.$('.fg').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); H.$('.rp').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(.6 + r).toFixed(2)})`); H.$('.rp').style.opacity = r > 0 && r < 1 ? 1 - r : 0;
    const go = H.P(t, 6.1, .9); H.$('.w1').setAttribute('transform', `translate(0 ${(1400 * go * go * go).toFixed(1)}) rotate(${(8 * go * go).toFixed(2)} 540 1100)`);
    H.$('.w3').setAttribute('transform', `translate(0 ${(500 * (1 - H.out(H.P(t, 7.1, .4)))).toFixed(1)})`);
    H.$('.bt').setAttribute('transform', `translate(540 1400) scale(${(H.back(H.P(t, 7.6, .35)) * (1 - .1 * Math.sin(Math.PI * H.P(t, 8.5, .3)))).toFixed(3)})`);
    H.set(H.$('.pr'), {o: n === 4 ? 1 : 0, s: n === 4 ? .8 + .2 * H.back(H.P(t, 9.5, .35)) : 1});
    ['.p0', '.p1', '.p2', '.p3', '.p4'].forEach((q, j) => H.set(H.$(q), {o: n === j ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[j], .3))}));
  }
});
