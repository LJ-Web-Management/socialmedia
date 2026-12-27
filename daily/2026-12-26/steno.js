// steno: a court reporter's machine keeps typing and its paper rolls up; every stretch of paper holds one answer about the job.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 7.6, mood: 'soft', stops: [1.2, 3.8, 6.6], cues: {tick: [.3, .5, .8, 1, 2.3, 2.5, 2.7, 4.9, 5.1, 5.3]},
  build(s, H) {
    const b = (i, k, x) => `<div class="bl" style="position:absolute;left:0;right:0;top:${i * 1100}px;height:1100px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-bottom:6px dashed #D9CDB4"><span data-fit="700x760" data-max="${i === 1 ? 150 : 124}" style="display:block">${H.rich(k)}</span>${x ? `<p data-prop style="font:600 40px/1.25 Inter,sans-serif;letter-spacing:0;margin-top:44px;width:640px">${H.esc(x)}</p>` : ''}</div>`;
    const key = (x, y, w, h) => `<rect class="ky" x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#F4EFE6"/>`;
    return `<style>#end em{color:#A3123F}</style><div style="position:absolute;left:130px;top:0;width:820px;height:1350px;overflow:hidden;background:#FFFBF0;color:#2B0B18;--ac:#A3123F"><div class="pp" style="position:absolute;left:0;right:0;top:250px;height:3300px">${b(0, s.job)}${b(1, s.pay, s.src)}${b(2, s.train)}</div></div>
      <svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><path d="M70 1350H1010L1060 1800Q1060 1840 1020 1840H60Q20 1840 20 1800Z" fill="#17131A"/><rect x="100" y="1336" width="880" height="34" rx="17" fill="#3A323E"/>
      ${[...Array(8)].map((_, i) => key(130 + i * 104, 1430, 92, 118)).join('')}${[...Array(8)].map((_, i) => key(130 + i * 104, 1562, 92, 118)).join('')}${[0, 1, 2, 3].map(i => key(300 + i * 122, 1712, 110, 80)).join('')}</svg>`;
  },
  seek(t, H) {
    const p = H.inOut(H.P(t, 2.1, .5)) + H.inOut(H.P(t, 4.8, .5)); H.set(H.$('.pp'), {y: -1100 * p});
    H.$$('.bl').forEach((e, i) => { e.style.opacity = Math.abs(i - p) < .98 ? 1 : 0; });
    const n = Math.floor(t * 7);
    H.$$('.ky').forEach((e, i) => { const d = (i * 7 + n * 5) % 11 < 2 && t < 6.6; e.setAttribute('transform', d ? 'translate(0 9)' : ''); e.setAttribute('fill', d ? '#F0B93A' : '#F4EFE6'); });
  }
});
