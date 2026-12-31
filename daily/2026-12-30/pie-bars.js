// pie-bars: a pie with six near-equal slices comes apart and each slice becomes a bar, in order; then every bar gets checked.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 8.5, mood: 'soft', stops: [1.6, 5, 8.1], cues: {whoosh: [3.2], pop: [3.7, 3.85, 4, 4.15, 4.3, 4.45], tick: [6.7, 6.9, 7.1, 7.3, 7.5, 7.7]},
  build(s, H) {
    const V = this.V = [19, 14, 18, 15, 21, 13], C = ['#5B2BE0', '#FF7A59', '#12A594', '#F5B700', '#E5488B', '#3B9EFF'], l = (c, k) => `<p class="mid ${c}" style="top:260px"><span data-fit="800x390" data-max="122" style="display:block">${H.rich(k)}</span></p>`;
    const rank = V.map(v => V.filter(o => o > v).length); this.bx = rank.map(r => 170 + r * 126); let a = -Math.PI / 2; this.mid = [];
    const sl = V.map((v, i) => { const b = a + v / 100 * 2 * Math.PI, R = 370, p = q => `${(R * Math.cos(q)).toFixed(1)} ${(R * Math.sin(q)).toFixed(1)}`; this.mid.push((a + b) / 2); const d = `M0 0L${p(a)}A${R} ${R} 0 0 1 ${p(b)}Z`; a = b; return `<path class="sl" d="${d}" fill="${C[i]}" stroke="var(--bg)" stroke-width="10" stroke-linejoin="round"/>`; }).join('');
    return `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><rect class="ax" x="150" y="1540" width="780" height="12" rx="6" fill="var(--fg)"/>
      ${V.map((v, i) => `<rect class="br" x="${this.bx[i]}" width="106" rx="12" fill="${C[i]}"/>`).join('')}${sl}
      ${V.map((v, i) => `<path class="ck" d="M${this.bx[i] + 25} ${1540 - v * 33 - 50}l20 22l38 -46" fill="none" stroke="var(--fg)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.4 ? 0 : t < 6.2 ? 1 : 2, turn = 10 * Math.sin(t * .9), order = this.bx.map(x => (x - 170) / 126);
    H.$('.ax').style.opacity = H.P(t, 3.3, .3);
    H.$$('.sl').forEach((e, i) => { const p = H.inOut(H.P(t, 3 + order[i] * .15, .6)), m = this.mid[i], out = 40 * H.out(H.P(t, 2.5, .4)), x = H.lerp(540 + out * Math.cos(m), this.bx[i] + 53, p), y = H.lerp(1150 + out * Math.sin(m), 1500, p);
      e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(turn * (1 - p)).toFixed(2)}) scale(${(1 - .88 * p).toFixed(3)})`); e.style.opacity = p >= 1 ? 0 : 1; });
    H.$$('.br').forEach((e, i) => { const h = this.V[i] * 33 * H.back(H.P(t, 3.45 + order[i] * .15, .5)); e.setAttribute('y', 1540 - h); e.setAttribute('height', Math.max(0, h)); });
    H.$$('.ck').forEach((e, i) => { e.style.opacity = t > 6.7 + order[i] * .2 ? 1 : 0; });
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.4, 6.2][i], .3))}));
  }
});
