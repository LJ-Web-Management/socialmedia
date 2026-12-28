// Owen's mirror: a salon hand mirror asks the question, Owen worries, the mirror shows a finished cut, then the owner's own website.
// spec: ask, quiet, story, offer (one line each), terms (small line under the offer).
FOCUS.design({
  dur: 11.5, mood: 'soft', stops: [1.6, 4.3, 7, 10.3], cues: {whoosh: [2.95, 8.15], ding: [8.8]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:315px"><span data-fit="800x330" data-max="120" style="display:block">${H.rich(k)}</span></p>`;
    return `<style>#end em{color:#9A1B3C}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <g class="A"></g>
      <g class="M"><rect x="480" y="1420" width="120" height="640" rx="56" fill="#5C1027"/><rect x="190" y="720" width="700" height="760" rx="130" fill="#5C1027"/><clipPath id="mir"><rect x="225" y="755" width="630" height="690" rx="100"/></clipPath>
        <g clip-path="url(#mir)"><rect x="225" y="755" width="630" height="690" fill="#E9F4F7"/>
          <g class="s0"><path d="M225 1050L520 755H640L225 1170ZM440 1445L855 1030V1100L510 1445Z" fill="#fff"/><text x="540" y="1255" text-anchor="middle" font-family="Sora" font-weight="800" font-size="430" fill="#9A1B3C">?</text></g>
          <g class="s2"><path d="M300 1500Q300 1300 470 1290H610Q780 1300 780 1500Z" fill="#2F6F8F"/><rect x="470" y="1150" width="140" height="170" fill="#C98F68"/><ellipse cx="392" cy="1060" rx="24" ry="40" fill="#C98F68"/><ellipse cx="688" cy="1060" rx="24" ry="40" fill="#C98F68"/><path d="M396 1040Q386 820 540 820T684 1040Q684 1150 640 1190Q540 1216 440 1190Q396 1150 396 1040Z" fill="#3B2418"/><path d="M412 1110Q420 1165 446 1184Q540 1208 634 1184Q660 1165 668 1110Q540 1160 412 1110Z" fill="#6B4630"/></g>
          <g class="s3"><rect x="225" y="755" width="630" height="690" fill="#fff"/><rect x="225" y="755" width="630" height="96" fill="#9A1B3C"/><text x="285" y="965" font-family="Sora" font-weight="800" font-size="78" letter-spacing="-3" fill="#2B0B18"><tspan x="285">Owen’s</tspan><tspan x="285" dy="84">Salon</tspan></text><rect x="285" y="1120" width="270" height="104" rx="52" fill="#9A1B3C"/><text x="420" y="1188" text-anchor="middle" font-family="Sora" font-weight="800" font-size="44" fill="#fff">Book now</text><g class="ow"></g></g></g></g></svg>
      <p class="tm" data-prop style="position:absolute;left:140px;right:140px;top:1512px;text-align:center;font:700 42px/1.2 Inter,sans-serif;letter-spacing:0"><span style="background:var(--bg);padding:14px 22px;border-radius:16px">${H.esc(s.terms)}</span></p>` + l('p1', s.ask) + l('p2', s.quiet) + l('p3', s.story) + l('p4', s.offer);
  },
  seek(t, H) {
    const T = [0, 2.95, 5.2, 8.15], n = t < T[1] ? 0 : t < T[2] ? 1 : t < T[3] ? 2 : 3, look = {skin: '#D9A27C', hair: '#5A3A22', cut: 'curly', beard: '#5A3A22', shirt: '#2F6F8F', over: 'apron', overColor: '#2B2B33'};
    const show = (q, o) => { H.$(q).style.opacity = o ? 1 : 0; };
    show('.A', n === 1); show('.M', n !== 1); show('.s0', n === 0); show('.s2', n === 2); show('.s3', n === 3); show('.tm', n === 3);
    H.$('.A').innerHTML = '<circle cx="540" cy="900" r="90" fill="#5A3A22"/>' + BOBBY.svg({mood: H.lerp(.2, -1, H.inOut(H.P(t, 3.1, .5))), x: 100, y: 740 + 8 * Math.sin(t * 2.2), s: 2.2, look});
    H.$('.ow').innerHTML = '<circle cx="698" cy="1077" r="28" fill="#5A3A22"/>' + BOBBY.svg({mood: 1, x: 558, y: 1022, s: .7, look});
    const e = H.P(t, T[n], .45), r = n === 1 ? 0 : (n ? 10 * (1 - H.back(e)) : 1.6 * Math.sin(t * 2));
    H.$('.M').setAttribute('transform', `rotate(${r.toFixed(2)} 540 1700)`);
    ['.p1', '.p2', '.p3', '.p4'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
