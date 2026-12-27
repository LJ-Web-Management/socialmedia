// service-tag: a service tag swings on its hook with a due date nobody watches; it turns over and the back is already booked.
// spec: hook, mid, after (one line each).
FOCUS.design({
  dur: 8.2, mood: 'drive', stops: [1.5, 4.4, 7.4], cues: {tick: [3.1], whoosh: [5.6], ding: [6.1]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x330" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    const row = (a, b, c = '#1D1A16') => `<span style="display:block;font:700 44px/1 Inter;letter-spacing:.02em;color:#7A6A55">${a}</span><b style="display:block;font-size:92px;white-space:nowrap;margin:20px 0 90px;color:${c}">${b}</b>`;
    const face = (c, h) => `<div data-prop class="${c}" style="position:absolute;inset:0;padding:240px 20px 0;text-align:center">${h}</div>`;
    return `<div class="tg" style="position:absolute;left:240px;top:660px;width:600px;height:820px;transform-origin:50% 60px">
      <div class="fl" style="position:absolute;inset:0;background:#FFF4DC;clip-path:polygon(18% 0,82% 0,100% 15%,100% 100%,0 100%,0 15%);transform-origin:50% 50%">
      <i style="position:absolute;left:258px;top:62px;width:84px;height:84px;border-radius:50%;background:var(--bg);border:12px solid #B99B6B"></i>
      ${face('f1', row('LAST SERVICE', 'Dec 2025') + row('NEXT DUE', 'Dec 2026', '#C93F1D'))}${face('f2', row('REMINDER', 'Sent') + row('NEXT VISIT', 'Booked', '#17724A'))}</div></div>` + l('n1', s.hook) + l('n2', s.mid) + l('n3', s.after);
  },
  seek(t, H) {
    const p = H.inOut(H.P(t, 5.5, .7));
    H.set(H.$('.tg'), {r: 5 * Math.sin(t * 2.2 + 1) * (1 - .75 * H.P(t, 5, 1))});
    H.$('.fl').style.transform = `scaleX(${Math.max(.02, Math.abs(Math.cos(p * Math.PI))).toFixed(4)})`;
    H.$('.f1').style.opacity = p < .5 ? 1 : 0; H.$('.f2').style.opacity = p < .5 ? 0 : 1;
    [['.n1', 0, 3.1], ['.n2', 3.1, 5.5], ['.n3', 5.5, 99]].forEach(([q, a, b]) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: .92 + .08 * H.out(H.P(t, a || -1, .3))}));
  }
});
