// turbine: one wind turbine stands on a ridge and keeps turning while each line answers one question about the job.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 7, mood: 'calm', stops: [1, 3.2, 5.8], cues: {pop: [2.1, 4.6]},
  build(s, H) {
    const l = (c, k, x) => `<div class="mid ${c}" style="top:290px"><span data-fit="920x330" data-max="132" style="display:block">${H.rich(k)}</span>${x ? `<p data-prop style="font:600 44px/1.2 Inter,sans-serif;letter-spacing:0;margin-top:26px">${H.esc(x)}</p>` : ''}</div>`;
    const blade = a => `<path transform="rotate(${a})" d="M-16 0C-40 -90 -26 -300 0 -430C16 -300 22 -90 16 0Z" fill="#fff"/>`;
    return `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><path d="M0 1700Q540 1500 1080 1700V1920H0Z" fill="#2F7D4F"/>
      <path d="M526 1150L508 1640H572L554 1150Z" fill="#fff"/><g class="rt">${blade(0)}${blade(120)}${blade(240)}</g><circle cx="540" cy="1140" r="34" fill="var(--fg)"/></svg>` + l('w1', s.job) + l('w2', s.pay, s.src) + l('w3', s.train);
  },
  seek(t, H) {
    H.$('.rt').setAttribute('transform', `translate(540 1140) rotate(${(t * 70 + 18).toFixed(2)})`);
    [['.w1', 0, 2.1], ['.w2', 2.1, 4.6], ['.w3', 4.6, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
