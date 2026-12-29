// sign: one agreement waits for a signature while days and nights pass over it; then the reminder lands and the name writes itself.
// spec: found, wait, after (one line each).
FOCUS.design({
  dur: 7.6, mood: 'soft', stops: [1.4, 3.7, 7.1], cues: {tick: [2.7, 3.3, 3.9], ding: [4.95], pop: [6.6]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x390" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return `<style>#end em{color:#0F5B3E}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <g transform="rotate(-2 540 1200)"><rect x="180" y="740" width="720" height="920" rx="18" fill="#FFFDF5"/><g fill="#D9DED6"><rect x="250" y="820" width="330" height="44" rx="22" fill="#A9B5AB"/><rect x="250" y="930" width="580" height="24" rx="12"/><rect x="250" y="990" width="540" height="24" rx="12"/><rect x="250" y="1050" width="580" height="24" rx="12"/><rect x="250" y="1110" width="380" height="24" rx="12"/></g>
        <path d="M250 1500H830" stroke="#17301F" stroke-width="8"/><path d="M258 1420L310 1472M310 1420L258 1472" stroke="#C8452B" stroke-width="13" stroke-linecap="round"/>
        <path class="sg" d="M350 1470C400 1300 470 1230 460 1330C450 1430 390 1500 430 1480C480 1455 500 1390 525 1400C550 1412 510 1480 545 1475C585 1468 600 1395 625 1402C650 1412 615 1480 650 1474C700 1462 700 1330 730 1340C750 1352 690 1480 735 1474C770 1468 790 1440 815 1425" fill="none" stroke="#1D3FBF" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="pen"><path d="M0 0L18 -58L250 -330L302 -286L70 -14Z" fill="#17301F"/><path d="M0 0L18 -58L70 -14Z" fill="#F2C14B"/></g></g>
      <rect class="nt" width="1080" height="1920" fill="#04140D"/></svg>` + l('p1', s.found) + l('p2', s.wait) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.3 ? 0 : t < 4.8 ? 1 : 2, g = H.$('.sg'), L = g.getTotalLength(), p = H.inOut(H.P(t, 5.2, 1.4)), q = g.getPointAtLength(L * p), out = H.out(H.P(t, 6.6, .4));
    g.style.strokeDasharray = L; g.style.strokeDashoffset = L * (1 - p); g.style.opacity = p > 0 ? 1 : 0;
    H.$('.pen').setAttribute('transform', `translate(${(q.x + 260 * out).toFixed(1)} ${(q.y - 60 * out).toFixed(1)})`); H.$('.pen').style.opacity = t > 5 ? 1 - out : 0;
    H.$('.nt').style.opacity = n === 1 && t < 4.4 ? (.62 * Math.pow(Math.sin((t - 2.3) / 2.1 * Math.PI * 3), 2)).toFixed(3) : 0;
    ['.p1', '.p2', '.p3'].forEach((c, i) => H.set(H.$(c), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.3, 4.8][i], .3))}));
  }
});
