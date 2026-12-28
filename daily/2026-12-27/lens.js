// lens: an eye-test lens clicks from one setting to the next; each click snaps one answer about the job into focus.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 7.9, mood: 'soft', stops: [1.4, 4, 6.9], cues: {tick: [2.3, 2.45, 5.0, 5.15]},
  build(s, H) {
    const b = (c, k, x) => `<div class="${c}" style="position:absolute;left:0;right:0;top:480px;height:840px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#0A2E38;--ac:#B3261E"><span data-fit="640x520" data-max="${x ? 128 : 112}" style="display:block">${H.rich(k)}</span>${x ? `<p data-prop style="font:600 38px/1.25 Inter,sans-serif;letter-spacing:0;margin-top:36px;width:520px">${H.esc(x)}</p>` : ''}</div>`;
    return `<style>#end em{color:#B3261E}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <path d="M540 900H1100" stroke="#08262E" stroke-width="230"/><path d="M540 440V-20" stroke="#08262E" stroke-width="90"/><circle cx="540" cy="900" r="505" fill="#08262E"/>
      <g class="rg">${[...Array(24)].map((_, i) => `<rect x="534" y="406" width="12" height="${i % 6 ? 26 : 46}" rx="6" fill="${i % 6 ? '#6FA5AE' : '#F2C14B'}" transform="rotate(${i * 15} 540 900)"/>`).join('')}</g>
      <circle cx="540" cy="900" r="430" fill="#FFFDF6"/></svg>` + b('b1', s.job) + b('b2', s.pay, s.src) + b('b3', s.train);
  },
  seek(t, H) {
    const c1 = H.back(H.P(t, 2.2, .45)), c2 = H.back(H.P(t, 4.9, .45));
    H.$('.rg').setAttribute('transform', `rotate(${(45 * c1 + 45 * c2).toFixed(2)} 540 900)`);
    [['.b1', 0, 2.35], ['.b2', 2.35, 5.05], ['.b3', 5.05, 99]].forEach(([q, x, y], i) => {
      const e = H.$(q), blur = (i ? 16 * (1 - H.out(H.P(t, x, .4))) : 0) + (i < 2 ? 16 * H.P(t, y - .18, .18) : 0);
      e.style.opacity = t >= x && t < y ? 1 : 0; e.style.filter = blur > .1 ? `blur(${blur.toFixed(1)}px)` : 'none';
    });
  }
});
