// notes-sort: a loose heap of notes becomes one numbered column; then a person moves the last two aside.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 8.2, mood: 'soft', stops: [1.5, 5.4, 7.7], cues: {pop: [3.4, 3.6, 3.8, 4, 4.2], whoosh: [6.7], ding: [4.6]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:260px"><span data-fit="800x400" data-max="118" style="display:block">${H.rich(k)}</span></p>`;
    const col = ['#FF9E8A', '#FFE27A', '#9BE3C4', '#A9C8FF', '#F4B6F0'], w = [330, 250, 300, 210, 280];
    return `<style>#end em{color:#0A6B68}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">${[2, 4, 1, 3, 0].map(i => `<g class="n n${i}"><rect x="-300" y="-72" width="600" height="144" rx="16" fill="${col[i]}"/><text class="u" x="-226" y="32" text-anchor="middle" font-family="Sora" font-weight="800" font-size="92" fill="#06302F">${i + 1}</text><rect x="-140" y="-32" width="${w[i]}" height="22" rx="11" fill="#06302F" opacity=".75"/><rect x="-140" y="14" width="${w[i] * .65}" height="18" rx="9" fill="#06302F" opacity=".35"/></g>`).join('')}</svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const T = [0, 2.4, 6.4], n = T.filter(x => t >= x).length - 1;
    [[600, 1380, 24], [430, 930, -31], [660, 1010, 47], [420, 1330, -58], [560, 1190, 8]].forEach(([x, y, r], i) => {
      const p = H.inOut(H.P(t, 3.3 + i * .2, .6)), a = i > 2 ? H.inOut(H.P(t, 6.7 + (4 - i) * .15, .6)) : 0, e = H.$('.n' + i), j = 1 - p;
      e.setAttribute('transform', `translate(${(H.lerp(x, 540, p) + 6 * j * Math.sin(t * 2 + i * 2) + 90 * a).toFixed(1)} ${(H.lerp(y, 800 + i * 172, p) + 50 * a).toFixed(1)}) rotate(${(r * j + (i === 3 ? 5 : 7) * a).toFixed(2)})`);
      e.style.opacity = 1 - .72 * a; e.querySelector('.u').style.opacity = H.P(t, 3.8 + i * .2, .2);
    });
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
