// earplug: a worker faces us with foam plugs sticking out of both ears; then the plugs are rolled thin, slide in and swell, and only the ends show.
// spec: found, ask, after (one line each), look (see templates/bobby.js).
FOCUS.design({
  dur: 7.9, mood: 'drive', stops: [1.6, 4, 6, 7.4], cues: {pop: [2.6], tick: [5.3, 5.5, 5.7], whoosh: [6.3], ding: [7]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:260px"><span data-fit="800x390" data-max="126" style="display:block">${H.rich(k)}</span></p>`, M = (c, m) => `<g class="${c}">${BOBBY.svg({mood: m, x: 100, y: 720, s: 2.2, look: s.look})}</g>`;
    const plug = '<path class="pb" fill="#FF7A1A"/><path class="pl" fill="none" stroke="#FFC08F" stroke-width="10" stroke-linecap="round"/>';
    return `<style>#end em{color:#C2410C}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><defs><clipPath id="lc"><rect width="282" height="1920"/></clipPath></defs>
      ${M('m0', -1)}${M('m1', 1)}<g clip-path="url(#lc)">${plug}</g><g transform="translate(1080 0) scale(-1 1)"><g clip-path="url(#lc)">${plug}</g></g></svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.5 ? 0 : t < 5 ? 1 : 2, roll = H.inOut(H.P(t, 5.2, .7)), out = H.inOut(H.P(t, 4.85, .35)), go = H.inOut(H.P(t, 6.05, .5)), grow = H.out(H.P(t, 6.6, .5));
    H.$('.m0').style.opacity = t < 6.8 ? 1 : 0; H.$('.m1').style.opacity = t < 6.8 ? 0 : 1;
    const h = H.lerp(H.lerp(52, 17, roll), 40, grow), L = H.lerp(190, 200, roll), x = 306 - 42 * out + 170 * go + (t < 4.8 ? 6 * Math.sin(t * 6) : 0), a = x - L, y = 1132 + (t > 5.2 && t < 5.9 ? 8 * Math.sin(t * 40) : 0), r = Math.min(20, h * .6);
    H.$$('.pb').forEach(e => e.setAttribute('d', `M${a + r} ${y - h}H${x - 70}Q${x} ${y - h * .8} ${x} ${y}Q${x} ${y + h * .8} ${x - 70} ${y + h}H${a + r}Q${a} ${y + h} ${a} ${y + h - r}V${y - h + r}Q${a} ${y - h} ${a + r} ${y - h}Z`));
    H.$$('.pl').forEach(e => { e.setAttribute('d', `M${a + 26} ${y - h * .45}H${x - 80}`); e.style.opacity = go > .5 ? 0 : 1; });
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 5][i], .3))}));
  }
});
