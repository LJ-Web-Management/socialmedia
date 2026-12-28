// whiteboard: ten rules on a safety-talk board; the eraser takes them all; one instruction is left, big.
// spec: ask (line over the full board), one (what the clean board says).
FOCUS.design({
  dur: 7.4, mood: 'calm', stops: [.3, 1.6, 3.3, 6.4], cues: {whoosh: [2.5, 3.1], pop: [4]},
  build(s, H) {
    const w = [470, 390, 540, 430, 350, 510, 400, 460, 370, 490];
    return `<p class="mid wq" style="top:270px"><span data-fit="800x330" data-max="130" style="display:block;--ac:#FFD84D">${H.rich(s.ask)}</span></p>
      <svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><rect x="120" y="660" width="840" height="900" rx="30" fill="#5B1A0E"/><rect x="146" y="686" width="788" height="848" rx="14" fill="#FDFDFB"/><rect x="250" y="1556" width="580" height="34" rx="14" fill="#5B1A0E"/>
      <clipPath id="cl"><rect class="cr" x="146" y="686" width="788" height="848"/></clipPath><g clip-path="url(#cl)">${w.map((x, i) => `<g transform="translate(210 ${752 + i * 79})"><text font-family="Sora" font-weight="800" font-size="46" fill="#1B2A41" y="16">${i + 1}</text><path d="M90 0q${x / 8} -16 ${x / 4} 0t${x / 4} 0t${x / 4} 0t${x / 4} 0" fill="none" stroke="#1B2A41" stroke-width="11" stroke-linecap="round"/></g>`).join('')}</g>
      <g class="er"><rect x="-150" y="-62" width="300" height="124" rx="22" fill="#1B2A41"/><rect x="-150" y="30" width="300" height="46" rx="10" fill="#8C95A3"/></g></svg>
      <p class="mid wo" style="top:760px;left:200px;right:200px;color:#1B2A41"><span data-fit="670x700" data-max="110" style="display:block;line-height:1.35">${H.rich(s.one)}</span></p>`;
  },
  seek(t, H) {
    const e = H.P(t, 2.2, 1.6), y = 686 + 848 * e, on = t > 1.9 && t < 4.05;
    H.$('.cr').setAttribute('y', y.toFixed(1)); H.$('.cr').setAttribute('height', Math.max(0, 1534 - y).toFixed(1));
    const er = H.$('.er'); er.setAttribute('transform', `translate(${(540 + 250 * Math.sin(e * Math.PI * 7)).toFixed(1)} ${(y - 20).toFixed(1)}) rotate(-5)`); er.style.opacity = on ? 1 : 0;
    H.set(H.$('.wq'), {o: t < 3.9 ? 1 : 0}); H.set(H.$('.wo'), {o: t >= 4.05 ? 1 : 0, s: .92 + .08 * H.out(H.P(t, 4.05, .3))});
  }
});
