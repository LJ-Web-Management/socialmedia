// tangle: the job as it sits in your head, a knotted string; it pulls straight and becomes four numbered steps, then each gets ticked.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 8.3, mood: 'soft', stops: [1.6, 5.2, 7.7], cues: {whoosh: [2.6], pop: [4.0, 4.2, 4.4, 4.6], tick: [6.5, 6.75, 7.0, 7.25]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:260px"><span data-fit="800x410" data-max="122" style="display:block">${H.rich(k)}</span></p>`;
    return `<style>#end em{color:#B02A5B}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <path class="str" fill="none" stroke="#E0457B" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      ${[0, 1, 2, 3].map(i => `<g class="d${i}"><rect x="90" y="-30" width="${[440, 360, 480, 300][i]}" height="60" rx="30" fill="#F3B9CC"/><circle r="70" fill="#E0457B"/><text class="n" y="28" text-anchor="middle" font-family="Sora" font-weight="800" font-size="80" fill="#fff">${i + 1}</text><path class="k" d="M-32 2L-8 26L34 -24" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}</svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.5 ? 0 : t < 6.1 ? 1 : 2, p = H.inOut(H.P(t, 2.6, 1.5)), w = .02 * Math.sin(t * 2), N = 1200; let d = '';
    for (let i = 0; i <= N; i++) {
      const u = i / N, a = u * 6.283 * 3;
      const x = 540 + 250 * Math.sin(a * 1.7 + .4 + w) + 90 * Math.sin(a * 4.3 + 1), y = 1190 + 270 * Math.cos(a * 1.23 + w) + 95 * Math.sin(a * 3.7);
      d += (i ? 'L' : 'M') + H.lerp(x, 300, p).toFixed(1) + ' ' + H.lerp(y, 830 + 720 * u, p).toFixed(1);
    }
    H.$('.str').setAttribute('d', d);
    [0, 1, 2, 3].forEach(i => {
      const e = H.P(t, 3.95 + .2 * i, .35), k = t >= 6.5 + .25 * i, g = H.$('.d' + i);
      g.setAttribute('transform', `translate(300 ${830 + 240 * i}) scale(${Math.max(.001, H.back(e)).toFixed(3)})`); g.style.opacity = e > 0 ? 1 : 0;
      g.querySelector('.n').style.opacity = k ? 0 : 1; g.querySelector('.k').style.opacity = k ? 1 : 0;
    });
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 6.1][i], .3))}));
  }
});
