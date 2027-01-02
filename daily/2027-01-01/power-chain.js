// power-chain: one power strip in the wall; two more plug into it in a chain and the first glows hot; then the chain is pulled and one strip stays in the wall.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 8, mood: 'drive', stops: [1.8, 4.4, 7.4], cues: {pop: [.7, 1.4], tick: [3, 3.6, 4.2], whoosh: [5.9], ding: [6.6]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:255px"><span data-fit="800x330" data-max="118" style="display:block">${H.rich(k)}</span></p>`;
    const Y = this.Y = [930, 1170, 1410], sock = (x, y) => `<g transform="translate(${x} ${y})"><circle r="40" fill="#D9D4EA"/><rect x="-17" y="-16" width="8" height="24" rx="3" fill="#3A2D66"/><rect x="9" y="-16" width="8" height="24" rx="3" fill="#3A2D66"/><circle cy="20" r="6" fill="#3A2D66"/></g>`;
    const cord = i => i ? `M810 ${Y[i] + 65}C960 ${Y[i] + 65} 960 ${Y[i - 1] + 65} 740 ${Y[i - 1] + 65}` : `M810 ${Y[0] + 65}C960 ${Y[0] + 65} 940 770 560 770`;
    const strip = i => `<g class="s${i}"><rect x="210" y="${Y[i]}" width="610" height="130" rx="34" fill="#fff"/><rect class="hot h${i}" x="210" y="${Y[i]}" width="610" height="130" rx="34" fill="#FF3B1F"/><rect x="238" y="${Y[i] + 35}" width="52" height="60" rx="12" fill="#E5322D"/>${[370, 493, 616, 740].map(x => sock(x, Y[i] + 65)).join('')}</g>`;
    const wire = i => `<g class="c${i}"><path d="${cord(i)}" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path class="hot h${i}" d="${cord(i)}" fill="none" stroke="#FF3B1F" stroke-width="22" stroke-linecap="round"/><rect x="${i ? 698 : 500}" y="${i ? Y[i - 1] + 27 : 732}" width="84" height="76" rx="20" fill="#FFC53D"/></g>`;
    return `<style>#end em{color:#6D28D9}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <rect x="440" y="672" width="200" height="196" rx="26" fill="#CFC6EC"/>
      <g>${strip(0)}${wire(0)}</g><g class="g1">${strip(1)}${wire(1)}</g><g class="g2">${strip(2)}${wire(2)}</g></svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.6 ? 0 : t < 5.5 ? 1 : 2, heat = H.P(t, 2.7, 1.4) * (1 - H.P(t, 6, .5)), out = H.P(t, 5.75, .55);
    [1, 2].forEach(i => { const p = H.back(H.P(t, i === 1 ? .4 : 1.1, .4)), o = H.P(t, i === 1 ? .4 : 1.1, .1);
      H.$('.g' + i).setAttribute('transform', `translate(${(-1200 * out * out).toFixed(1)} ${(260 * (1 - p)).toFixed(1)})`); H.$('.g' + i).style.opacity = out >= 1 ? 0 : o; });
    [1, .5, .2].forEach((k, i) => H.$$('.h' + i).forEach(e => { e.style.opacity = heat * k * (.85 + .15 * Math.sin(t * 9)); }));
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.6, 5.5][i], .3))}));
  }
});
