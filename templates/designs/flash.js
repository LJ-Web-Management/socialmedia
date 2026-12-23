// flash: one short line fills the whole screen, hard cut to the next, colours invert on every cut.
// spec: lines = 3 to 5 lines of 2 to 6 words. The first is the hook, the last is the payoff.
FOCUS.design({
  mood: 'drive',
  build(s, H) {
    const n = s.lines.length, L = 1.7;
    this.dur = n * L; this.stops = s.lines.map((_, i) => i * L + .8); this.cues = {pop: s.lines.slice(1).map((_, i) => (i + 1) * L)};
    return '<style>.inv em{color:#fff}</style>' + s.lines.map((x, i) => `<div class="fl" style="position:absolute;inset:0;display:grid;place-items:center;padding-bottom:120px;background:${i % 2 ? 'var(--ac)' : 'var(--fg)'};color:${i % 2 ? '#0B0F18' : '#fff'}"><p ${i % 2 ? 'class="inv"' : ''} data-fit="940x1000" data-max="230" style="text-align:center">${H.rich(x)}</p></div>`).join('');
  },
  seek(t, H) { H.$$('.fl').forEach((el, i) => { const a = i * 1.7, on = t >= a && t < a + 1.7; el.style.visibility = on ? 'visible' : 'hidden'; if (on) H.set(el.firstChild, {s: 1 + .035 * (t - a) / 1.7}); }); }
});
