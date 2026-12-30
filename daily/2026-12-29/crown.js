// crown: an empty tooth outline fills up from the bottom, then the finished crown drops onto the tooth it was made for.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 8.1, mood: 'calm', stops: [1.6, 4, 7.3], cues: {tick: [.5, .9, 1.3, 1.7], pop: [2.5], whoosh: [5.9], ding: [6.2]},
  build(s, H) {
    const l = (c, k, x) => `<div class="mid ${c}" style="top:260px"><span data-fit="800x${x ? 300 : 390}" data-max="${x ? 150 : 118}" style="display:block">${H.rich(k)}</span>${x ? `<p style="font:600 38px/1.25 Inter,sans-serif;letter-spacing:0;margin-top:26px">${H.esc(x)}</p>` : ''}</div>`;
    const C = 'M330 1180C262 1030 268 800 392 772C462 756 490 812 540 812S618 756 688 772C812 800 818 1030 750 1180C700 1228 380 1228 330 1180Z';
    return `<style>#end em{color:#5B2A86}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <defs><linearGradient id="cg" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset=".65" stop-color="#FBF6EA"/><stop offset="1" stop-color="#DCD2C4"/></linearGradient><clipPath id="cc"><rect class="cl" x="200" width="700" height="700"/></clipPath></defs>
      <path d="M425 1640V1370Q430 1290 540 1290T655 1370V1640Z" fill="#E9D7AE"/><path d="M0 1560Q200 1500 390 1545Q540 1610 690 1545Q880 1500 1080 1560V1920H0Z" fill="#F0808F"/><path d="M0 1560Q200 1500 390 1545Q540 1610 690 1545Q880 1500 1080 1560" fill="none" stroke="#FFAAB4" stroke-width="16"/>
      <g class="cr"><path d="${C}" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="26 20" class="ol"/><g clip-path="url(#cc)"><path d="${C}" fill="url(#cg)"/><path d="M540 830Q528 890 540 945M425 850Q400 920 408 1000" fill="none" stroke="#DDD3C2" stroke-width="13" stroke-linecap="round"/><path d="M345 960Q345 860 395 822" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/></g></g>
      <g class="sp" fill="#FFD23F"><path d="M800 900L820 960L880 980L820 1000L800 1060L780 1000L720 980L780 960Z"/></g></svg>` + l('b1', s.job) + l('b2', s.pay, s.src) + l('b3', s.train);
  },
  seek(t, H) {
    const f = H.lerp(.3, 1, H.inOut(H.P(t, .1, 2.1))), d = H.P(t, 5.75, .45), y = H.lerp(0, 345, d * d), b = t > 6.2 ? 12 * Math.exp(-(t - 6.2) * 7) * Math.cos((t - 6.2) * 22) : 0;
    H.$('.cl').setAttribute('y', 1240 - 480 * f); H.$('.ol').style.opacity = f < 1 ? 1 : 0;
    H.$('.cr').setAttribute('transform', `translate(0 ${(y + b + (1 - d) * 9 * Math.sin(t * 2.4)).toFixed(1)}) rotate(${((1 - d) * 3 * Math.sin(t * 1.7) * H.P(t, 2.3, .5)).toFixed(2)} 540 1000)`);
    const p = H.back(H.P(t, 6.25, .4)); H.$('.sp').style.opacity = t > 6.25 ? 1 : 0; H.$('.sp').setAttribute('transform', `translate(810 1130) scale(${Math.max(.01, p).toFixed(3)}) rotate(${(t * 12).toFixed(1)}) translate(-800 -980)`);
    [['.b1', 0, 2.5], ['.b2', 2.5, 5.3], ['.b3', 5.3, 99]].forEach(([q, a, z]) => H.set(H.$(q), {o: t >= a && t < z ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
