// receipt: a receipt keeps printing the same small line; the total is the surprise. Then it is torn off and the fix stands alone.
// spec: hook (6 words max), item (the repeated line), total = [label, amount], after (6 words max).
FOCUS.design({
  dur: 7, mood: 'soft', stops: [1.5, 4.2, 6.5], cues: {tick: [.3, .75, 1.2, 1.65, 2.1], pop: [2.9], whoosh: [4.7], ding: [5.2]},
  build(s, H) {
    const row = `<p style="display:flex;justify-content:center;height:104px;align-items:center;font:700 50px/1 'JetBrains Mono',monospace;letter-spacing:-.02em">${H.esc(s.item)}</p>`;
    return `<p class="mid rh" style="top:290px"><span data-fit="920x280" data-max="124" style="display:block">${H.rich(s.hook)}</span></p>
      <div style="position:absolute;left:0;right:0;top:0;height:1500px;overflow:hidden"><div class="rp" data-prop style="position:absolute;left:210px;width:660px;top:640px;height:860px;background:#fff;color:#14181F;padding-top:34px;clip-path:polygon(${[...Array(23)].map((_, i) => (i / 22 * 100).toFixed(2) + '% ' + (i % 2 ? '0' : '18px')).join(',')},100% 100%,0 100%)">
      ${row.repeat(5)}<div style="margin:8px 50px 0;border-top:7px dashed #14181F;padding-top:26px;text-align:center"><p style="font:700 46px/1 'JetBrains Mono',monospace">${H.esc(s.total[0])}</p><p style="font-size:82px;margin-top:14px;color:#D92D3A;white-space:nowrap">${H.esc(s.total[1])}</p></div></div></div>
      <div class="rs" style="position:absolute;left:150px;top:1490px;width:780px;height:60px;border-radius:30px;background:var(--ac)"></div>
      <p class="mid ra" style="top:640px"><span data-fit="920x620" data-max="176" style="display:block">${H.rich(s.after)}</span></p>`;
  },
  seek(t, H) {
    let up = 180;                                              // frame one already shows the first line
    for (let i = 0; i < 4; i++) up += 104 * H.out(H.P(t, .3 + i * .45, .2));
    up = H.lerp(up, 860, H.out(H.P(t, 2.7, .4)));
    const off = H.P(t, 4.6, .45);
    H.set(H.$('.rp'), {y: 860 - up - 1700 * off * off, r: -10 * off, o: off < 1 ? 1 : 0});
    H.set(H.$('.rh'), {o: 1 - H.P(t, 4.5, .15)}); H.set(H.$('.rs'), {o: 1 - H.P(t, 4.7, .2)});
    H.set(H.$('.ra'), {o: H.P(t, 5, .15), s: .9 + .1 * H.out(H.P(t, 5, .35))});
  }
});
