// swap: one sentence with one wrong word. The word gets struck, drops off the screen, and the right one lands.
// spec: lead (1 to 4 words before it), wrong (1 or 2 words), right (1 to 3 words). Optional: src (small source line under the right word). Reads "lead wrong" then "lead right".
FOCUS.design({
  dur: 5.8, mood: 'calm', stops: [1.5, 5], cues: {tick: [1.7], whoosh: [2.3], ding: [2.9]},
  build(s, H) {
    return `<p class="mid" style="top:430px"><span data-fit="920x360" data-max="150" style="display:block">${H.rich(s.lead)}</span></p>
      <div class="mid sw" style="top:850px"><div style="display:inline-block;position:relative"><p data-fit="920x380" data-max="230" style="color:#8C95A3">${H.rich(s.wrong)}</p><i class="ln" style="position:absolute;left:-14px;right:-14px;top:52%;height:20px;border-radius:10px;background:#E5484D;transform-origin:0 50%"></i></div></div>
      <p class="mid sr" style="top:850px;color:var(--ac)"><span data-fit="920x380" data-max="230" style="display:block">${H.rich(s.right)}</span>${s.src ? `<small style="display:block;margin-top:70px;font:600 40px/1.35 Inter;letter-spacing:0;color:var(--fg)">${H.esc(s.src)}</small>` : ''}</p>`;
  },
  seek(t, H) {
    const f = H.P(t, 2.3, .55), l = H.P(t, 2.75, .3);
    H.$('.ln').style.transform = `scaleX(${H.out(H.P(t, 1.7, .3))})`; H.set(H.$('.sw'), {y: 1200 * f * f, r: 16 * f, o: f < 1 ? 1 : 0}); H.set(H.$('.sr'), {o: l > 0 ? 1 : 0, y: -700 * (1 - H.out(l))});
  }
});
