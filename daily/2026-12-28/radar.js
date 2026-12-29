// radar: a controller's screen; the beam sweeps, planes keep their distance, and each turn brings one answer about the job.
// spec: job, pay, src (small source line under the pay), train.
FOCUS.design({
  dur: 7.9, mood: 'calm', stops: [1.4, 4, 6.9], cues: {blip: [.5, 2.4, 5.1]},
  build(s, H) {
    const l = (c, k, x) => `<div class="mid ${c}" style="top:260px"><span data-fit="800x${x ? 300 : 380}" data-max="${x ? 150 : 118}" style="display:block">${H.rich(k)}</span>${x ? `<p style="font:600 38px/1.25 Inter,sans-serif;letter-spacing:0;margin-top:26px">${H.esc(x)}</p>` : ''}</div>`;
    const pl = c => `<g class="${c}"><path d="M0 -62Q13 -50 13 -24L66 14V32L13 16L10 44L28 58V68L0 60L-28 68V58L-10 44L-13 16L-66 32V14L-13 -24Q-13 -50 0 -62Z"/></g>`;
    return `<style>#end em{color:#0B5E8A}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <circle cx="540" cy="1210" r="460" fill="#0A1F2E"/><circle cx="540" cy="1210" r="420" fill="#0D3B34"/><g fill="none" stroke="#2F8F6B" stroke-width="5"><circle cx="540" cy="1210" r="140"/><circle cx="540" cy="1210" r="280"/><circle cx="540" cy="1210" r="417"/></g>
      <g class="sw">${[...Array(22)].map((_, i) => `<path d="M540 1210V790A420 420 0 0 1 ${(540 + 420 * Math.sin(.07)).toFixed(1)} ${(1210 - 420 * Math.cos(.07)).toFixed(1)}Z" fill="#7CFFB2" opacity="${(.5 * Math.pow(1 - i / 22, 1.6)).toFixed(3)}" transform="rotate(${-4 * i} 540 1210)"/>`).join('')}</g>
      <g fill="#EFFFF6">${pl('a0')}${pl('a1')}${pl('a2')}</g></svg>` + l('b1', s.job) + l('b2', s.pay, s.src) + l('b3', s.train);
  },
  seek(t, H) {
    H.$('.sw').setAttribute('transform', `rotate(${(t * 135).toFixed(2)} 540 1210)`);
    [[420, 1130, -16, -19, -40], [700, 1300, 14, 10, 125], [400, 1390, -5, 14, 200]].forEach(([x, y, vx, vy, r], i) => H.$('.a' + i).setAttribute('transform', `translate(${(x + vx * t).toFixed(1)} ${(y + vy * t).toFixed(1)}) rotate(${r}) scale(1.15)`));
    [['.b1', 0, 2.35], ['.b2', 2.35, 5.05], ['.b3', 5.05, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a, .3))}));
  }
});
