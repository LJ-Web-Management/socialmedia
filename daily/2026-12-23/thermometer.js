// thermometer: a huge thermometer full of red cools down, and the whole screen cools with it.
// spec: hook (hot), ask (what to type, while it falls), after (cold).
FOCUS.design({
  dur: 7.4, mood: 'soft', stops: [1.6, 3.4, 6.6], cues: {pop: [2.3], whoosh: [2.8], ding: [5]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:350px"><span data-fit="920x340" data-max="128" style="display:block">${H.rich(k)}</span></p>`;
    return `<style>#end em{color:#0E7376}</style><div class="bgc" style="position:absolute;inset:0"></div>` + l('t1', s.hook) + l('t2', s.ask) + l('t3', s.after) +
      `<svg class="th" data-prop viewBox="0 0 400 860" width="400" height="860" style="position:absolute;left:340px;top:750px;overflow:visible">
        <path d="M120 80a80 80 0 0 1 160 0V560a150 150 0 1 1-160 0Z" fill="#fff"/><circle class="mb" cx="200" cy="686" r="112"/><rect class="mc" x="160" width="80" rx="40"/>
        ${[140, 230, 320, 410, 500].map(y => `<path d="M310 ${y}h60" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`).join('')}</svg>`;
  },
  seek(t, H) {
    const p = H.inOut(H.P(t, 2.8, 1.9)), mix = (a, b) => `rgb(${a.map((v, i) => Math.round(H.lerp(v, b[i], p))).join(',')})`;
    H.$('.bgc').style.background = mix([190, 32, 24], [10, 92, 98]);
    const c = mix([232, 52, 36], [47, 167, 170]), y = H.lerp(62, 480, p) + (t < 2.8 ? 7 * Math.sin(t * 16) : 0);
    const m = H.$('.mc'); m.setAttribute('y', y.toFixed(1)); m.setAttribute('height', (690 - y).toFixed(1)); m.setAttribute('fill', c); H.$('.mb').setAttribute('fill', c);
    H.set(H.$('.th'), {x: t < 2.8 ? 5 * Math.sin(t * 40) * (1 - H.P(t, 2.3, .5)) : 0});
    H.set(H.$('.t1'), {o: t < 2.3 ? 1 : 0});
    H.set(H.$('.t2'), {o: t >= 2.3 && t < 5 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 2.3, .3))});
    H.set(H.$('.t3'), {o: t >= 5 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 5, .3))});
  }
});
