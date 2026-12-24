// sticky: a sticky note on a monitor peels and drops off the screen; later the monitor itself shows the reminder.
// spec: hook, lost, after (one line each), note (text on the note), alert (text of the reminder).
FOCUS.design({
  dur: 7.4, mood: 'soft', stops: [1.5, 4, 6.8], cues: {tick: [2.1], whoosh: [2.7], ding: [5.2]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:1220px"><span data-fit="920x320" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return l('s1', s.hook) + l('s2', s.lost) + l('s3', s.after) + `<div data-prop style="position:absolute;left:0;top:-400px">
      <div style="position:absolute;left:470px;top:1390px;width:140px;height:130px;background:#5B6675"></div><div style="position:absolute;left:350px;top:1510px;width:380px;height:44px;border-radius:22px 22px 0 0;background:#5B6675"></div>
      <div style="position:absolute;left:100px;top:760px;width:880px;height:640px;border-radius:40px;background:#fff;border:36px solid #14202E"></div>
      <div class="al" style="position:absolute;left:180px;top:970px;width:720px;height:220px;border-radius:36px;background:#0B6FA8;color:#fff;display:flex;align-items:center;justify-content:center;font-size:72px">${H.esc(s.alert)}</div>
      <div class="nt" style="position:absolute;left:330px;top:800px;width:420px;height:420px;background:#FFD43B;color:#14202E;display:flex;align-items:center;justify-content:center;text-align:center;font-size:92px;padding:20px;transform-origin:12% 0;box-shadow:0 14px 0 rgba(0,0,0,.14)">${H.esc(s.note)}</div></div>`;
  },
  seek(t, H) {
    const a = H.out(H.P(t, 2.1, .5)), f = H.P(t, 2.7, .75);
    H.set(H.$('.nt'), {r: -4 + 30 * a + 50 * f, y: 1300 * f * f, x: 90 * f, o: f < 1 ? 1 : 0});
    H.set(H.$('.al'), {o: H.P(t, 5.1, .1), s: .8 + .2 * H.back(H.P(t, 5.1, .35))});
    H.set(H.$('.s1'), {o: t < 3 ? 1 : 0});
    H.set(H.$('.s2'), {o: t >= 3 && t < 5 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 3, .3))});
    H.set(H.$('.s3'), {o: t >= 5 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 5, .3))});
  }
});
