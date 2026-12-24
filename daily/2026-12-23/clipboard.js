// clipboard: a signed sheet is flipped over, and the page underneath asks for the thing that matters; the box gets ticked.
// spec: hook, middle, after (one line each), sheet (heading of page 1), task (line on page 2).
FOCUS.design({
  dur: 7.2, mood: 'drive', stops: [1.8, 4, 6.6], cues: {blip: [.1], whoosh: [2.6], pop: [5], ding: [5.3]},
  build(s, H) {
    const page = 'position:absolute;left:40px;top:90px;width:620px;height:690px;background:#fff;color:#14181F;border-radius:8px;text-align:center;';
    const l = (c, k) => `<p class="mid ${c}" style="top:350px"><span data-fit="920x330" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    return '<style>#end em{color:#C25A00}</style>' + l('c1', s.hook) + l('c2', s.middle) + l('c3', s.after) +
    `<div data-prop style="position:absolute;left:190px;top:740px;width:700px;height:820px;background:#7A4B25;border-radius:34px;perspective:1800px">
      <div style="${page}"><p style="font-size:62px;margin-top:80px">${H.esc(s.task)}</p>
        <svg viewBox="0 0 300 300" width="330" height="330" style="margin-top:60px;overflow:visible"><rect x="20" y="20" width="260" height="260" rx="26" fill="none" stroke="#14181F" stroke-width="18"/><path class="tk" pathLength="1" stroke-dasharray="1" d="M75 150L135 215L290 20" fill="none" stroke="#128A4A" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="pg" style="${page}transform-origin:50% 0"><p style="font-size:62px;margin-top:80px">${H.esc(s.sheet)}</p>
        <svg viewBox="0 0 520 300" width="520" height="300" style="margin-top:110px;overflow:visible"><path d="M10 250H510" stroke="#14181F" stroke-width="7"/><path class="sg" pathLength="1" stroke-dasharray="1" d="M30 210C80 60 130 20 125 90C120 170 70 260 95 225C130 170 160 130 175 150C190 175 160 225 190 210C225 190 235 120 255 145C270 170 240 225 275 205C310 180 345 30 330 40C305 60 290 225 325 208C365 185 380 135 400 150C415 170 385 215 420 205C450 195 470 180 495 165" fill="none" stroke="#1746B8" stroke-width="13" stroke-linecap="round"/></svg></div>
      <div style="position:absolute;left:220px;top:-34px;width:260px;height:96px;border-radius:22px;background:#C9CED6;border:6px solid #14181F"></div></div>`;
  },
  seek(t, H) {
    H.$('.sg').style.strokeDashoffset = 1 - H.lerp(.35, 1, H.inOut(H.P(t, 0, 1.4)));
    const f = H.inOut(H.P(t, 2.6, .7)), g = H.$('.pg');
    g.style.transform = `rotateX(${(f * 100).toFixed(2)}deg)`; g.style.opacity = f > .88 ? 0 : 1;
    const k = H.P(t, 5, .35); H.$('.tk').style.strokeDashoffset = 1 - H.out(k); H.$('.tk').style.opacity = k > 0 ? 1 : 0;
    H.set(H.$('.c1'), {o: t < 2.7 ? 1 : 0});
    H.set(H.$('.c2'), {o: t >= 2.7 && t < 4.7 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 2.7, .3))});
    H.set(H.$('.c3'), {o: t >= 4.7 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 4.7, .3))});
  }
});
