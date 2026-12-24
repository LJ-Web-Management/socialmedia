// door: a closed door with a job title on it swings open, and the viewer walks through into the question worth asking.
// spec: hook, plate (job title), ask, then (one line each), room (colour behind the door).
FOCUS.design({
  dur: 7.4, mood: 'calm', stops: [1.6, 4.4, 6.8], cues: {tick: [2], whoosh: [2.3], pop: [3.5, 5.4]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:640px"><span data-fit="900x620" data-max="156" style="display:block">${H.rich(k)}</span></p>`;
    return `<p class="mid d1" style="top:340px"><span data-fit="920x270" data-max="122" style="display:block">${H.rich(s.hook)}</span></p>
      <div class="dw" data-prop style="position:absolute;left:290px;top:680px;width:500px;height:880px;background:${s.room};box-shadow:0 0 0 24px #fff;perspective:1500px">
        <div class="dr" style="position:absolute;inset:0;background:#1D4E89;transform-origin:0 50%">
          <div style="position:absolute;left:60px;top:330px;width:380px;height:470px;border:8px solid #163D6B"></div>
          <div style="position:absolute;left:50px;top:120px;width:400px;height:130px;background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:48px;color:#0F2A52;white-space:nowrap">${H.esc(s.plate)}</div>
          <div style="position:absolute;right:26px;top:430px;width:46px;height:46px;border-radius:50%;background:#F4C95D"></div></div></div>` + l('d2', s.ask) + l('d3', s.then);
  },
  seek(t, H) {
    H.$('.dr').style.transform = `rotateY(${(-104 * H.inOut(H.P(t, 2.1, .9))).toFixed(2)}deg)`;
    const z = H.P(t, 2.7, .8), w = H.$('.dw'); w.style.transformOrigin = '50% 45%'; H.set(w, {s: 1 + 5 * z * z * z});
    H.set(H.$('.d1'), {o: 1 - H.P(t, 2.5, .25)});
    H.set(H.$('.d2'), {o: t < 5.4 ? H.P(t, 3.4, .15) : 0, s: .9 + .1 * H.out(H.P(t, 3.4, .35))});
    H.set(H.$('.d3'), {o: H.P(t, 5.4, .1), s: .94 + .06 * H.out(H.P(t, 5.4, .3))});
  }
});
