// extinguisher: the thing everyone walks past; the pin flies out and it finally gets used.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.2, mood: 'drive', stops: [1.4, 3.6, 6.4], cues: {tick: [4.7], whoosh: [5.2]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:280px"><span data-fit="920x330" data-max="128" style="display:block">${H.rich(k)}</span></p>`;
    return `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <path class="sp" d="M418 850L-60 640V1240Z" fill="#fff" stroke="#fff" stroke-width="60" stroke-linejoin="round"/>
      <g class="ex"><rect x="480" y="930" width="330" height="650" rx="110" fill="#D5281E"/><rect x="480" y="1160" width="330" height="190" fill="#fff"/><path d="M560 1255h170" stroke="#D5281E" stroke-width="34" stroke-linecap="round"/>
      <rect x="595" y="850" width="100" height="90" fill="#14181F"/><path d="M600 850H440" stroke="#14181F" stroke-width="54" stroke-linecap="round"/><path class="lv" d="M640 800H860" stroke="#14181F" stroke-width="38" stroke-linecap="round"/><path d="M650 850H850" stroke="#14181F" stroke-width="38" stroke-linecap="round"/></g>
      <g class="pin"><path d="M700 825H760" stroke="#8B95A3" stroke-width="16"/><circle cx="800" cy="825" r="40" fill="none" stroke="#8B95A3" stroke-width="16"/></g></svg>` + l('e1', s.found) + l('e2', s.ask) + l('e3', s.after);
  },
  seek(t, H) {
    const p = H.P(t, 4.7, .5), sp = H.out(H.P(t, 5.2, .6)), w = t > 5.2 ? Math.sin(t * 38) * 3 : t > 2.3 && t < 2.8 ? Math.sin(t * 40) * 8 : 0;
    H.$('.pin').setAttribute('transform', `translate(${(420 * p).toFixed(1)} ${(-260 * p + 900 * p * p).toFixed(1)}) rotate(${(200 * p).toFixed(1)} 780 825)`); H.$('.pin').style.opacity = p < 1 ? 1 : 0;
    H.$('.lv').setAttribute('transform', `rotate(${(-8 + 8 * H.P(t, 5.1, .15)).toFixed(2)} 640 820)`);
    H.$('.ex').setAttribute('transform', `translate(${w.toFixed(2)} 0)`);
    H.$('.sp').setAttribute('transform', `translate(418 850) scale(${(sp * (1 + .03 * Math.sin(t * 30))).toFixed(3)} ${sp.toFixed(3)}) translate(-418 -850)`); H.$('.sp').style.opacity = sp > 0 ? 1 : 0;
    [['.e1', 0, 2.3], ['.e2', 2.3, 4.6], ['.e3', 4.6, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
