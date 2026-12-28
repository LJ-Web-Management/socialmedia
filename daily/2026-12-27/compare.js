// compare: two pages that look the same; a reading line runs down both and the lines that differ light up, then each gets a tick.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.9, mood: 'soft', stops: [1.4, 4.6, 7.3], cues: {tick: [3.2, 3.8, 4.4], ding: [6.2]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x400" data-max="118" style="display:block">${H.rich(k)}</span></p>`;
    const W = [230, 270, 200, 260, 240, 180, 270, 210], D = {1: 150, 4: 280, 6: 190};
    const page = (x, two) => `<g><rect x="${x}" y="800" width="380" height="740" rx="18" fill="#fff" stroke="#17300A" stroke-width="8"/>` +
      W.map((w, i) => `${i in D ? `<rect class="hl h${i}" x="${x + 22}" y="${846 + i * 84}" width="336" height="68" rx="12" fill="#FF8A3D"/>` : ''}<rect x="${x + 46}" y="${866 + i * 84}" width="${two && i in D ? D[i] : w}" height="28" rx="14" fill="#4B5C42"/>`).join('') + '</g>';
    return `<style>#end em{color:#3B6B00}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">${page(140, 0)}${page(560, 1)}
      <rect class="ln" x="110" y="0" width="860" height="12" rx="6" fill="#17300A"/>
      ${[1, 4, 6].map((i, n) => `<g class="ck c${n}"><circle cx="540" cy="${880 + i * 84}" r="46" fill="#17300A"/><path d="M518 ${880 + i * 84}l16 18 30-36" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}</svg>` + l('e1', s.found) + l('e2', s.ask) + l('e3', s.after);
  },
  seek(t, H) {
    const y = H.lerp(810, 1530, H.P(t, 2.7, 2.4)), on = t > 2.6 && t < 5.2;
    H.$('.ln').setAttribute('y', y.toFixed(1)); H.$('.ln').style.opacity = on ? 1 : 0;
    [1, 4, 6].forEach(i => H.$$('.h' + i).forEach(e => { e.style.opacity = t > 2.7 && y > 870 + i * 84 ? 1 : 0; }));
    [0, 1, 2].forEach(n => { const p = H.back(H.P(t, 6 + n * .3, .3)), cy = 880 + [1, 4, 6][n] * 84; H.$('.c' + n).setAttribute('transform', `translate(540 ${cy}) scale(${Math.max(.001, p).toFixed(3)}) translate(-540 ${-cy})`); });
    [['.e1', 0, 2.4], ['.e2', 2.4, 5.8], ['.e3', 5.8, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
