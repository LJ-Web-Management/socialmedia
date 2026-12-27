// Bobby, first ad: we meet him, his phone goes quiet, a search shows everyone but him, then his own demo website appears.
// spec: meet, quiet, search, offer (one line each), terms (small line under the offer).
FOCUS.design({
  dur: 11.6, mood: 'soft', stops: [1.4, 4.2, 6.8, 10.4], cues: {tick: [5.6, 5.8, 6], whoosh: [8.1], ding: [8.7]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x340" data-max="124" style="display:block">${H.rich(k)}</span></p>`;
    const row = i => `<g class="rw"><rect x="250" y="${960 + i * 180}" width="580" height="150" rx="24" fill="#EEF2F7"/><rect x="280" y="${990 + i * 180}" width="90" height="90" rx="18" fill="#B9C5D4"/><rect x="400" y="${1000 + i * 180}" width="${[300, 240, 340][i]}" height="26" rx="13" fill="#7D8CA0"/><rect x="400" y="${1050 + i * 180}" width="${[380, 320, 260][i]}" height="18" rx="9" fill="#C3CDD9"/></g>`;
    return `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <g class="A"><g class="bob"></g></g>
      <g class="B"><rect x="210" y="690" width="660" height="1400" rx="80" fill="#101820"/><rect x="236" y="716" width="608" height="1400" rx="58" fill="#fff"/>
        <rect x="262" y="800" width="556" height="110" rx="55" fill="#fff" stroke="#A9B6C6" stroke-width="7"/><circle cx="322" cy="850" r="20" fill="none" stroke="#5A6B80" stroke-width="9"/><path d="M337 866L354 883" stroke="#5A6B80" stroke-width="9" stroke-linecap="round"/>
        <text class="q" x="380" y="872" font-family="Sora" font-weight="700" font-size="48" letter-spacing="-1" fill="#0B1B30"></text>${[0, 1, 2].map(row).join('')}</g>
      <g class="C"><rect x="140" y="790" width="800" height="700" rx="36" fill="#fff" stroke="#0B1B30" stroke-width="10"/><path d="M145 880H935" stroke="#0B1B30" stroke-width="8"/><circle cx="192" cy="836" r="14" fill="#E4572E"/><circle cx="236" cy="836" r="14" fill="#F5C543"/><circle cx="280" cy="836" r="14" fill="#3BA55D"/>
        <text x="185" y="1010" font-family="Sora" font-weight="800" font-size="76" letter-spacing="-3" fill="#0B1B30"><tspan x="185">Bobby’s</tspan><tspan x="185" dy="84">Roofing</tspan></text>
        <rect x="185" y="1160" width="330" height="110" rx="55" fill="#2C5E3D"/><text x="350" y="1232" font-family="Sora" font-weight="800" font-size="50" text-anchor="middle" fill="#fff">Call now</text>
        <svg x="560" y="884" width="371" height="601" viewBox="0 0 371 601">${BOBBY.svg({mood: 1, x: 6, y: 128, s: .91})}</svg></g></svg>
      <p class="tm" data-prop style="position:absolute;left:140px;right:140px;top:1512px;text-align:center;font:700 42px/1.2 Inter,sans-serif;letter-spacing:0">${H.esc(s.terms)}</p>` + l('p1', s.meet) + l('p2', s.quiet) + l('p3', s.search) + l('p4', s.offer);
  },
  seek(t, H) {
    const T = [0, 3.1, 5.2, 8.1, 99], n = t < T[1] ? 0 : t < T[2] ? 1 : t < T[3] ? 2 : 3;
    const show = (q, o) => { H.$(q).style.opacity = o ? 1 : 0; };
    show('.A', n < 2); show('.B', n === 2); show('.C', n === 3); show('.tm', n === 3);
    const mood = H.lerp(1, -1, H.inOut(H.P(t, 3, .6)));
    H.$('.bob').innerHTML = BOBBY.svg({mood, x: 100, y: 700 + 8 * Math.sin(t * 2.2) + 40 * H.inOut(H.P(t, 3, .7)), s: 2.2});
    H.$('.q').textContent = 'roofer near me'.slice(0, 6 + Math.floor(8 * H.P(t, 5.2, .5)));
    H.$$('.rw').forEach((e, i) => { e.style.opacity = H.P(t, 5.6 + i * .2, .15); });
    const p = H.back(H.P(t, 8.1, .45)); H.$('.C').setAttribute('transform', `translate(540 1140) scale(${(.75 + .25 * p).toFixed(4)}) translate(-540 -1140)`);
    ['.p1', '.p2', '.p3', '.p4'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
