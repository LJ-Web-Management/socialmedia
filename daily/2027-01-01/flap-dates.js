// flap-dates: a station split-flap board shows dates typed four ways; the flaps turn until they match, and the one unclear date flips between two readings.
// spec: found, ask, after (one line each), rows = [[before, after], ...] 9 characters each; last row = [before, reading 1, reading 2].
FOCUS.design({
  dur: 9.4, mood: 'soft', stops: [1.6, 5.6, 8.9], cues: {tick: [3.3, 3.5, 3.7, 3.9, 4.1, 4.3, 4.5, 6.6, 7.4, 8.2], ding: [5.1]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:265px"><span data-fit="800x390" data-max="116" style="display:block">${H.rich(k)}</span></p>`;
    this.rows = s.rows.map(r => r.map(x => x.padEnd(9)));
    return `<style>#end em{color:#0E7C7B}.fc{position:absolute;width:82px;height:138px;border-radius:12px;background:#2A2D33;overflow:hidden;text-align:center;font:700 84px/138px "JetBrains Mono",monospace;letter-spacing:0;color:#F6F3E8}.fc i{position:absolute;left:0;right:0;top:67px;height:5px;background:#0D0E11}.fc b{display:block;font-weight:700}</style><div data-prop>` +
      this.rows.map((_, r) => [...Array(9)].map((_, c) => `<div class="fc" data-r="${r}" data-c="${c}" style="left:${143 + c * 89}px;top:${800 + r * 168}px"><b></b><i></i></div>`).join('')).join('') + `</div>` + l('p1', s.found) + l('p2', s.ask) + l('p3', s.after);
  },
  seek(t, H) {
    const n = t < 2.5 ? 0 : t < 6.2 ? 1 : 2, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', L = this.rows.length - 1;
    H.$$('.fc').forEach(el => {
      const r = +el.dataset.r, c = +el.dataset.c, w = this.rows[r], S = r < L ? [[3.2 + r * .25 + c * .1, w[0], w[1], .8]] : [[6.5 + c * .03, w[0], w[1], .3], [7.3 + c * .03, w[1], w[2], .3], [8.1 + c * .03, w[2], w[1], .3]];
      let ch = w[0][c], sy = 1;
      for (const [a, x, y, d] of S) { if (t < a) break; if (x[c] === y[c]) { ch = y[c]; continue; } const k = (t - a) / .1, m = Math.round(d / .1); if (k >= m) ch = y[c]; else { ch = A[(Math.floor(k) * 7 + r * 5 + c * 11) % 36]; sy = Math.max(.15, Math.abs(Math.cos(k * Math.PI))); } }
      el.firstChild.textContent = ch === ' ' ? '\u00a0' : ch; el.firstChild.style.transform = `scaleY(${sy.toFixed(2)})`;
      const hot = r === L && t > 5; el.style.background = hot ? '#FFC21A' : '#2A2D33'; el.style.color = hot ? '#111' : '#F6F3E8'; el.style.opacity = n === 2 && r < L ? .35 : 1;
    });
    ['.p1', '.p2', '.p3'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, [0, 2.5, 6.2][i], .3))}));
  }
});
