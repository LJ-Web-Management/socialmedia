// haystack: a big pile of straw; it blows away straw by straw until the one needle is left standing.
// spec: hook, mid (the figure), src (its source, small), after (what to do).
FOCUS.design({
  dur: 8, mood: 'soft', stops: [.4, 3.6, 7], cues: {whoosh: [2.4, 3.6], ding: [6.1]},
  build(s, H) {
    const N = 520, R = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, C = ['#E9B949', '#D79A2B', '#F4D06F', '#C58A1F', '#EFC45C'];
    this.R = R; let h = '';
    for (let i = 0; i < N; i++) {
      const u = R(i) * 2 - 1, top = 560 * Math.pow(Math.max(0, 1 - u * u), .8), y = 1560 - R(i + 900) * top, x = 540 + u * 390, a = (R(i + 1800) - .5) * 110, l = 70 + R(i + 2700) * 80;
      h += `<g class="st" data-k="${(R(i + 3600)).toFixed(3)}"><line x1="${-l}" x2="${l}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})" stroke="${C[i % 5]}" stroke-width="13" stroke-linecap="round"/></g>`;
    }
    const line = (c, x, f, m) => `<p class="mid ${c}" style="top:290px"><span data-fit="800x${f}" data-max="${m}" style="display:block">${H.rich(x)}</span></p>`;
    return line('l1', s.hook, 380, 140) + line('l2', s.mid, 380, 124) + `<p class="mid l2b" style="top:690px;font:600 40px/1.35 Inter;letter-spacing:0">${H.esc(s.src)}</p>` + line('l3', s.after, 460, 136) +
      `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><g class="nd" transform="rotate(14 540 1300)"><path d="M540 1590L522 1080Q522 1010 540 1010Q558 1010 558 1080Z" fill="var(--fg)"/><rect x="534" y="1040" width="12" height="80" rx="6" fill="var(--bg)"/></g>${h}</svg>`;
  },
  seek(t, H) {
    const on = (q, a, b) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: a ? .94 + .06 * H.out(H.P(t, a, .3)) : 1});
    on('.l1', 0, 1.7); on('.l2', 1.7, 6.05); on('.l2b', 1.7, 6.05); on('.l3', 6.05, 99);
    H.$$('.st').forEach((el, i) => { const k = +el.dataset.k, p = H.P(t, 2.1 + k * 2.7, .7), q = p * p;
      el.setAttribute('transform', `translate(${(1300 * q).toFixed(0)} ${(-260 * p * (.4 + k)).toFixed(0)})`); el.style.display = p >= 1 ? 'none' : ''; });
  }
});
