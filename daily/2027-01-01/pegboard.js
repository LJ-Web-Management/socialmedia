// pegboard: a tool wall with painted outlines; the drill leaves and only its outline stays; then a tag drops on the hook and says who has it.
// spec: found, ask, after (one line each), tag = [who, where].
FOCUS.design({
  dur: 7.9, mood: 'drive', stops: [1.4, 3.8, 7.3], cues: {whoosh: [1.9], tick: [3, 3.7, 4.4], pop: [5.6], ding: [6.1]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:255px"><span data-fit="800x340" data-max="118" style="display:block">${H.rich(k)}</span></p>`;
    let dots = ''; for (let y = 745; y < 1560; y += 58) for (let x = 195; x < 920; x += 58) dots += `<circle cx="${x}" cy="${y}" r="6"/>`;
    const D = 'M330 905H620Q650 905 650 935V960H715V995H650V1020Q650 1050 620 1050H505L530 1220H560V1300H375V1220H400L375 1050H330Q300 1050 300 1020V935Q300 905 330 905Z';
    const drill = `<path d="${D}" fill="#E4572E"/><rect x="650" y="960" width="130" height="35" rx="6" fill="#5E6B78"/><rect x="362" y="1216" width="212" height="92" rx="16" fill="#1C2733"/><rect x="330" y="940" width="150" height="26" rx="13" fill="#fff" opacity=".55"/><path d="M505 1062q42 20 20 78" fill="none" stroke="#1C2733" stroke-width="20" stroke-linecap="round"/>`;
    return `<style>#end em{color:#C2410C}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><rect x="150" y="700" width="780" height="880" rx="28" fill="#C99A62"/><g fill="#8E6435">${dots}</g>
      <g class="ol"><g transform="translate(-60 0)"><path d="${D}" fill="#fff"/><rect x="650" y="960" width="130" height="35" rx="6" fill="#fff"/><rect x="362" y="1216" width="212" height="92" rx="16" fill="#fff"/></g></g>
      <g><rect x="215" y="1400" width="650" height="96" rx="14" fill="#F2C230"/><rect x="480" y="1420" width="120" height="56" rx="28" fill="#BFF06B"/><path d="M520 1420V1476M560 1420V1476" stroke="#1C2733" stroke-width="6"/></g>
      <g transform="translate(835 760)"><path d="M-26 190V500Q-26 530 0 530T26 500V190Q70 160 60 100Q52 60 24 46V120H-24V46Q-52 60 -60 100Q-70 160 -26 190Z" fill="#5E6B78"/></g>
      <g class="dr"><g transform="translate(-60 0)">${drill}</g></g>
      <g class="tg"><path d="M0 -150V-70" stroke="#1C2733" stroke-width="10"/><circle cy="-155" r="16" fill="#1C2733"/><path d="M-60 -80H60L210 0V200Q210 226 184 226H-184Q-210 226 -210 200V0Z" fill="#fff"/><path d="M-60 -80H60L210 0V200Q210 226 184 226H-184Q-210 226 -210 200V0Z" fill="none" stroke="#1C2733" stroke-width="9"/><circle cy="-36" r="15" fill="#1C2733"/><g font-family="Sora" font-weight="800" text-anchor="middle" letter-spacing="-2" fill="#1C2733"><text y="88" font-size="98">${H.esc(s.tag[0])}</text><text y="176" font-size="66" fill="#C2410C">${H.esc(s.tag[1])}</text></g></g></svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.5 ? 0 : t < 5 ? 1 : 2, g = H.P(t, 1.7, .55), q = g * g;
    H.$('.dr').setAttribute('transform', `translate(${(-1100 * q).toFixed(1)} ${(-60 * g).toFixed(1)}) rotate(${(-14 * q).toFixed(2)} 500 1100)`); H.$('.dr').style.opacity = g >= 1 ? 0 : 1;
    H.$('.ol').style.opacity = n === 1 ? .7 + .3 * Math.cos((t - 2.5) * 9) : n === 2 ? .55 : g > 0 ? 1 : 0;
    const p = H.P(t, 5.4, .35); H.$('.tg').setAttribute('transform', `translate(480 ${(1070 - 900 * (1 - p * p)).toFixed(1)}) rotate(${(9 * Math.sin((t - 5.75) * 7) * Math.exp(-Math.max(0, t - 5.75) * 2.2)).toFixed(2)} 0 -155)`); H.$('.tg').style.opacity = p > 0 ? 1 : 0;
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 5][i], .3))}));
  }
});
