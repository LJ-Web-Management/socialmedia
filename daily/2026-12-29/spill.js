// spill: a drum leaks and the puddle keeps growing; then an absorbent sock closes a ring around it.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.7, mood: 'drive', stops: [1.6, 4, 7.1], cues: {blip: [.5, 1.2, 1.9, 2.7, 3.4], whoosh: [5.2], ding: [6.3]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x390" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return `<style>#end em{color:#B5410B}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <ellipse class="pd" cx="540" cy="1440" fill="#F0701A"/><ellipse class="ph" cx="540" cy="1440" fill="#FFA45C"/>
      <path class="sk" d="M540 1300A440 150 0 1 1 539 1300" fill="none" stroke="#fff" stroke-width="66" stroke-linecap="round"/><path class="sk" d="M540 1300A440 150 0 1 1 539 1300" fill="none" stroke="#C9D3DD" stroke-width="10"/>
      <clipPath id="dr"><path d="M350 740H730V1360A190 44 0 0 1 350 1360Z"/></clipPath><g><g clip-path="url(#dr)"><rect x="350" y="740" width="380" height="670" fill="#1E5FA8"/><rect x="350" y="740" width="110" height="680" fill="#3C80CC"/><rect x="650" y="740" width="80" height="680" fill="#174B86"/></g>
        <path d="M344 935Q540 1000 736 935M344 1150Q540 1215 736 1150" fill="none" stroke="#123C6D" stroke-width="22"/><ellipse cx="540" cy="740" rx="190" ry="44" fill="#5E9BDD"/><ellipse cx="540" cy="740" rx="160" ry="33" fill="#2B6DB8"/><ellipse cx="610" cy="746" rx="30" ry="9" fill="#123C6D"/></g>
      <circle cx="560" cy="1262" r="15" fill="#0B2747"/><path class="lk" d="M560 1262Q556 1330 562 1430" fill="none" stroke="#F0701A" stroke-width="20" stroke-linecap="round"/></svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.5 ? 0 : t < 5 ? 1 : 2, g = H.out(H.P(t, -1, 6.2)), w = 6 * Math.sin(t * 6);
    [['.pd', 1, 0], ['.ph', .42, -14]].forEach(([q, k, dy]) => { const e = H.$(q); e.setAttribute('rx', (390 * g * k + w * k).toFixed(1)); e.setAttribute('ry', (122 * g * k).toFixed(1)); e.setAttribute('cy', 1450 + dy); });
    H.$('.lk').setAttribute('stroke-width', (17 + 5 * Math.sin(t * 13)) * (1 - H.P(t, 5.2, .6)));
    H.$$('.sk').forEach(e => { const L = e.getTotalLength(), p = H.inOut(H.P(t, 5.1, 1.2)); e.style.strokeDasharray = `${L * p} ${L * 2}`; e.style.opacity = p > 0 ? 1 : 0; });
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 5][i], .3))}));
  }
});
