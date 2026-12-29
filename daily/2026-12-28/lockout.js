// lockout: a padlock snaps onto a machine's power switch; someone tugs the lever anyway; the tag swings down.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.6, mood: 'drive', stops: [1.6, 4, 6.9], cues: {ding: [.65], tick: [2.8, 3.3, 3.8], whoosh: [4.95]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x390" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return `<style>#end em{color:#B3261E}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <rect x="230" y="740" width="620" height="900" rx="44" fill="#39424F"/><rect x="270" y="780" width="540" height="820" rx="26" fill="#566273"/><rect x="495" y="850" width="90" height="420" rx="45" fill="#20262F"/>
      <g class="lv"><rect x="510" y="1010" width="60" height="230" rx="24" fill="#E8ECF1"/><rect x="410" y="1000" width="260" height="96" rx="48" fill="#15191F"/></g>
      <g class="lk"><path d="M450 1330V1235Q450 1145 540 1145T630 1235V1330" fill="none" stroke="#DDE3EA" stroke-width="42"/><rect x="385" y="1310" width="310" height="250" rx="36" fill="#C81E1E"/><circle class="kh" cx="540" cy="1412" r="32" fill="#4A0808"/><path class="kh" d="M526 1420H554L564 1490H516Z" fill="#4A0808"/></g>
      <g class="tg"><path d="M540 1180V1255" stroke="#20262F" stroke-width="12"/><path d="M350 1235H730L770 1285V1690Q770 1710 750 1710H330Q310 1710 310 1690V1285Z" fill="#fff" stroke="#20262F" stroke-width="10"/><circle cx="540" cy="1275" r="20" fill="#20262F"/><rect x="315" y="1320" width="450" height="110" fill="#C81E1E"/><text x="540" y="1398" text-anchor="middle" font-family="Sora" font-weight="800" font-size="66" fill="#fff">STOP</text><text text-anchor="middle" font-family="Sora" font-weight="800" font-size="76" letter-spacing="-2" fill="#20262F"><tspan x="540" y="1535">Do not</tspan><tspan x="540" y="1625">start</tspan></text></g></svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.5 ? 0 : t < 4.9 ? 1 : 2, d = H.P(t, .15, .5), tug = n === 1 ? Math.abs(Math.sin((t - 2.6) * Math.PI / .5)) * (t > 2.6 && t < 4.1 ? 1 : 0) : 0;
    H.$('.lk').setAttribute('transform', `translate(0 ${(-320 * (1 - d * d) - 26 * tug).toFixed(1)}) rotate(${(5 * Math.sin(t * 40) * tug).toFixed(2)} 540 1200)`);
    H.$('.lk').style.opacity = d > .02 ? 1 : 0;
    H.$('.lv').setAttribute('transform', `translate(0 ${(-34 * tug).toFixed(1)})`);
    H.$('.tg').style.opacity = n === 2 ? 1 : 0;
    H.$('.tg').setAttribute('transform', `rotate(${(70 * Math.exp(-(t - 4.9) * 3) * Math.cos((t - 4.9) * 7)).toFixed(2)} 540 1180)`);
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 4.9][i], .3))}));
  }
});
