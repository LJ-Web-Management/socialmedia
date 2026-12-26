// elevator: the doors close and open again; every floor holds one answer about the job.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 7.6, mood: 'soft', stops: [1, 3.6, 6.4], cues: {ding: [2.4, 5]},
  build(s, H) {
    const l = (c, k, x) => `<div class="${c}" style="position:absolute;left:0;right:0;top:0;height:1130px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center"><span data-fit="690x800" data-max="128" style="display:block">${H.rich(k)}</span>${x ? `<p data-prop style="font:600 40px/1.25 Inter,sans-serif;letter-spacing:0;margin-top:40px;width:640px">${H.esc(x)}</p>` : ''}</div>`;
    const door = (c, x) => `<div class="${c}" style="position:absolute;top:0;left:${x}px;width:390px;height:1130px;background:#8FA0AE;border:6px solid #6E7F8D"></div>`;
    return `<div data-prop class="fl" style="position:absolute;left:440px;top:250px;width:200px;height:130px;border-radius:24px;background:#14202E;color:#FFB52E;font-size:96px;line-height:130px;text-align:center"></div>
      <div style="position:absolute;left:110px;top:410px;width:860px;height:1170px;background:#14202E"></div>
      <div style="position:absolute;left:150px;top:450px;width:780px;height:1130px;background:#FFF9EC;overflow:hidden">${l('w1', s.job)}${l('w2', s.pay, s.src)}${l('w3', s.train)}${door('dl', 0)}${door('dr', 390)}</div>
      <div data-prop style="position:absolute;left:0;right:0;top:1580px;bottom:0;background:#7A3B22"></div>`;
  },
  seek(t, H) {
    let shut = 0; for (const c of [2.2, 4.8]) shut = Math.max(shut, H.inOut(H.P(t, c - .4, .3)) * (1 - H.inOut(H.P(t, c + .1, .4))));
    H.set(H.$('.dl'), {x: -392 * (1 - shut)}); H.set(H.$('.dr'), {x: 392 * (1 - shut)});
    const n = t < 2.2 ? 0 : t < 4.8 ? 1 : 2; H.$('.fl').textContent = n + 1;
    ['.w1', '.w2', '.w3'].forEach((q, i) => H.set(H.$(q), {o: i === n ? 1 : 0}));
  }
});
