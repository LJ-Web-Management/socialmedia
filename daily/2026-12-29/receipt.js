// receipt: a receipt keeps printing off the bottom of the screen; one photo flash and it drops into the right folder.
// spec: found, wait, after (one line each).
FOCUS.design({
  dur: 7.7, mood: 'drive', stops: [1.5, 3.9, 7.2], cues: {tick: [.3, .6, .9, 1.2, 1.5, 2.5, 2.8, 3.1, 3.4, 3.7, 4], pop: [5.35], whoosh: [6.2], ding: [6.6]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x380" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    const rows = [...Array(16)].map((_, i) => `<rect x="-180" y="${-110 - i * 84}" width="${[190, 150, 220, 130][i % 4]}" height="22" rx="11" fill="#8A93A3"/><rect x="${[100, 120, 90][i % 3]}" y="${-110 - i * 84}" width="${[80, 60, 90][i % 3]}" height="22" rx="11" fill="#1D2433"/>`).join('');
    const zig = [...Array(12)].map((_, i) => `L${225 - i * 40.9 - 20.45} 0L${225 - (i + 1) * 40.9 + (i === 11 ? 40.9 : 0)} -28`).slice(0, 11).join('');
    const rc = `<path d="M-225 -1500H225V-28${zig}Z" fill="#fff"/>${rows}`;
    return `<style>#end em{color:#B4420A}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><clipPath id="sl"><rect y="800" width="1080" height="1200"/></clipPath>
      <g class="pr"><g clip-path="url(#sl)"><g class="rc">${rc}</g></g><rect x="235" y="730" width="610" height="110" rx="34" fill="#1D2433"/><rect x="290" y="786" width="500" height="20" rx="10" fill="#05070C"/></g>
      <g class="fb"><path d="M230 1090H480L540 1150H850V1500H230Z" fill="#123A7A"/></g>
      <g class="sm"><g transform="translate(0 200)"><path d="M-150 -400H150V0H-150Z" fill="#fff"/>${[0, 1, 2, 3].map(i => `<rect x="-115" y="${-355 + i * 62}" width="${[120, 90, 140, 100][i]}" height="18" rx="9" fill="#8A93A3"/><rect x="60" y="${-355 + i * 62}" width="55" height="18" rx="9" fill="#1D2433"/>`).join('')}</g></g>
      <g class="vf" fill="none" stroke="#1D2433" stroke-width="18" stroke-linecap="round"><path d="M250 860V780H330M830 860V780H750M250 1085V1165H330M830 1085V1165H750"/></g>
      <g class="ff"><path d="M200 1200H880L850 1520Q848 1540 828 1540H252Q232 1540 230 1520Z" fill="#1E56B0"/><text x="540" y="1405" text-anchor="middle" font-family="Sora" font-weight="800" font-size="84" letter-spacing="-3" fill="#fff">Expenses</text></g>
      <rect class="fl" width="1080" height="1920" fill="#fff"/></svg>` + l('p1', s.found) + l('p2', s.wait) + l('p3', s.after);
  },
  seek(t, H) {
    const T = [0, 2.4, 4.9], n = T.filter(x => t >= x).length - 1, st = Math.floor(t / .15) + Math.min(1, (t % .15) / .08);
    H.$('.rc').setAttribute('transform', `translate(540 ${(1130 + st * 28).toFixed(1)})`);
    H.$('.pr').style.opacity = n < 2 ? 1 : 0; ['.fb', '.ff', '.sm'].forEach(q => H.$(q).style.opacity = n === 2 ? 1 : 0);
    const d = H.P(t, 6.0, .5); H.$('.sm').setAttribute('transform', `translate(540 ${(1020 + 330 * d * d).toFixed(1)}) rotate(${(-3 + 3 * d).toFixed(2)})`);
    if (d >= 1) H.$('.sm').style.opacity = 0;
    H.$('.vf').style.opacity = n === 2 && t < 5.75 ? 1 : 0; H.$('.fl').style.opacity = t > 5.35 ? .85 * (1 - H.P(t, 5.35, .35)) : 0;
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
