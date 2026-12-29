// Denise's garage, from the driver's side: an engine light, a friend's text, an empty search, the owner nobody calls, then the price.
// spec: hook, friend, look, quiet, offer, terms.
FOCUS.design({
  dur: 11.8, mood: 'drive', stops: [1.3, 3.6, 5.9, 8.4, 11], cues: {blip: [.4, 1.2], pop: [2.5], tick: [4.9, 5.05, 5.2], whoosh: [9.6], ding: [10]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:320px"><span data-fit="800x350" data-max="122" style="display:block">${H.rich(k)}</span></p>`;
    return `<style>#end em{color:#B04A00}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <g class="s0"><path d="M330 1040H400V960H340V900H590V960H530V1040H640L720 1120H770V1050H850V1370H770V1300H720V1350L660 1420H430L350 1340H290V1420H220V1130H290V1200H330Z" fill="none" stroke="#FFA51F" stroke-width="34" stroke-linejoin="round"/></g>
      <g class="s1"><path d="M200 760H880Q940 760 940 820V1230Q940 1290 880 1290H380L250 1420V1290H200Q140 1290 140 1230V820Q140 760 200 760Z" fill="#fff"/></g>
      <g class="s2"><rect x="250" y="740" width="580" height="1300" rx="76" fill="#0A0B12"/><rect x="250" y="740" width="580" height="1300" rx="76" fill="none" stroke="#5B6075" stroke-width="8"/><rect x="278" y="768" width="524" height="1300" rx="54" fill="#fff"/><rect x="310" y="850" width="460" height="100" rx="50" fill="#EDEFF4"/><text x="350" y="915" font-family="Inter" font-weight="600" font-size="42" fill="#1B1D29" class="q"></text>
        <g class="mg"><circle cx="515" cy="1270" r="110" fill="none" stroke="#B9BECC" stroke-width="30"/><path d="M596 1352L680 1436" stroke="#B9BECC" stroke-width="38" stroke-linecap="round"/></g></g>
      <g class="s3"></g></svg>
      <p class="fr" style="position:absolute;left:200px;right:200px;top:835px;text-align:center;color:#1B1D29;--ac:#B04A00"><span data-fit="680x400" data-max="128" style="display:block">${H.rich(s.friend)}</span></p>
      <p class="pr" style="position:absolute;left:140px;right:140px;top:790px;text-align:center;color:#FFA51F;font-size:380px;letter-spacing:-.06em;line-height:1">$49</p>
      <p class="tm" style="position:absolute;left:140px;right:140px;top:1240px;text-align:center;font:700 48px/1.4 Inter,sans-serif;letter-spacing:0">${s.terms.map(H.esc).join('<br>')}</p>` + l('p1', s.hook) + l('p3', s.look) + l('p4', s.quiet) + l('p5', s.offer);
  },
  seek(t, H) {
    const T = [0, 2.4, 4.75, 7, 9.6], n = T.filter(x => t >= x).length - 1, e = H.P(t, T[n], .35), look = {skin: '#8A5A3C', hair: '#2A1B14', cut: 'bun', shirt: '#4C6FA5', over: 'none', glasses: true};
    const show = (q, o) => { H.$(q).style.opacity = o; };
    show('.s0', n === 0 ? .72 + .28 * Math.cos(t * 7.8) : 0); show('.s1', n === 1 ? 1 : 0); show('.fr', n === 1 ? 1 : 0); show('.s2', n === 2 ? 1 : 0); show('.s3', n === 3 ? 1 : 0); show('.tm', n === 4 ? 1 : 0);
    H.$('.s1').setAttribute('transform', `translate(0 ${(120 * (1 - H.back(e))).toFixed(1)})`);
    H.$('.q').textContent = 'denise auto repair'.slice(0, Math.round(18 * H.P(t, 4.8, .8)));
    H.$('.mg').setAttribute('transform', `translate(${(26 * Math.sin(t * 5)).toFixed(1)} ${(16 * Math.cos(t * 5)).toFixed(1)})`);
    H.$('.s3').innerHTML = BOBBY.svg({mood: H.lerp(.3, -1, H.inOut(H.P(t, 7.2, .6))), x: 100, y: 800 + 8 * Math.sin(t * 2.2), s: 2.2, look});
    H.set(H.$('.pr'), {o: n === 4 ? 1 : 0, s: n === 4 ? .7 + .3 * H.back(e) : 1});
    [['.p1', 0], ['.p3', 2], ['.p4', 3], ['.p5', 4]].forEach(([q, i]) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
