// Theo the dog groomer: the viewer gets five seconds to guess what a vague website sells; a shaggy dog is the answer; then the same dog, groomed, on a clear website.
// spec: hook, reveal, offer, terms, vague (2 lines), head (2 lines), btn.
FOCUS.design({
  dur: 11.7, mood: 'soft', stops: [2, 3.7, 6, 8.6, 11.3], cues: {tick: [0, .85, 1.7, 2.55, 3.4], pop: [4.4], whoosh: [7], ding: [9.7]},
  build(s, H) {
    const l = (c, k, y = 320) => `<p class="mid ${c}" style="top:${y}px"><span data-fit="800x330" data-max="112" style="display:block">${H.rich(k)}</span></p>`;
    const tuft = (pts, w) => pts.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 1.9}" transform="rotate(${r} ${x} ${y})"/>`).join('');
    const dog = k => `<g><g fill="#8A5528"><path d="M-190 -120Q-330 -90 -310 120Q-300 220 -220 190Q-160 160 -160 20Z"/><path d="M190 -120Q330 -90 310 120Q300 220 220 190Q160 160 160 20Z"/></g><path d="M0 -230Q210 -230 210 0Q210 230 0 230T-210 0Q-210 -230 0 -230Z" fill="#C98545"/>
      ${k ? '' : `<g fill="#C98545">${tuft([[-200, 60, 12], [-190, 130, 20], [-155, 185, 24], [-105, 215, 16], [-55, 235, 8], [0, 242, 0], [55, 235, -8], [105, 215, -16], [155, 185, -24], [190, 130, -20], [200, 60, -12]], 38)}</g><g fill="#8A5528">${tuft([[-300, 170, 20], [-250, 215, 5], [300, 170, -20], [250, 215, -5]], 34)}</g>`}
      <ellipse cy="95" rx="118" ry="92" fill="#F3D9B4"/><circle cx="-85" cy="-40" r="24" fill="#22150B"/><circle cx="85" cy="-40" r="24" fill="#22150B"/><circle cx="-77" cy="-48" r="8" fill="#fff"/><circle cx="93" cy="-48" r="8" fill="#fff"/>
      <path d="M-46 38Q0 18 46 38Q40 84 0 92Q-40 84 -46 38Z" fill="#22150B"/><path d="M0 92V120M-58 118Q-30 152 0 120Q30 152 58 118" fill="none" stroke="#22150B" stroke-width="11" stroke-linecap="round"/>${k ? '<path d="M-26 143Q0 160 26 143V170Q0 210 -26 170Z" fill="#F0707A"/>' : ''}
      ${k ? '<g transform="translate(0 262)"><path d="M0 0L-100 -52V52ZM0 0L100 -52V52Z" fill="#E11D62"/><circle r="26" fill="#B0104A"/></g>' : `<g fill="#B87538">${tuft([[-120, -140, 18], [-70, -120, 8], [-20, -110, 2], [30, -110, -4], [80, -122, -10], [128, -142, -20], [-85, -60, 10], [92, -62, -12]], 36)}</g><g fill="#DDA065">${tuft([[-96, -170, 14], [-44, -165, 6], [8, -160, 0], [60, -168, -8], [108, -178, -16]], 30)}</g>`}</g>`;
    const win = `<rect x="150" y="690" width="780" height="660" rx="30" fill="#123A36"/><rect x="164" y="756" width="752" height="580" rx="18" fill="#fff"/><g fill="#6FA39B"><circle cx="196" cy="724" r="11"/><circle cx="232" cy="724" r="11"/><circle cx="268" cy="724" r="11"/></g>`;
    return `<style>#end em{color:#C2185B}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><defs><linearGradient id="sk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7C8FC9"/><stop offset=".7" stop-color="#F6B58F"/></linearGradient><clipPath id="pg"><rect x="164" y="756" width="752" height="580" rx="18"/></clipPath></defs>
      <g class="w1">${win}<g clip-path="url(#pg)"><rect x="164" y="756" width="752" height="580" fill="url(#sk)"/><circle cx="700" cy="1090" r="62" fill="#FFE2B0"/><path d="M164 1200L330 1030L470 1160L620 1010L916 1220V1336H164Z" fill="#5A6796"/><path d="M164 1290Q400 1190 640 1270T916 1240V1336H164Z" fill="#3E4A75"/></g>
        <g font-family="Source Serif 4" font-weight="600" font-size="78" fill="#fff" text-anchor="middle"><text x="540" y="880">${H.esc(s.vague[0])}</text><text x="540" y="968">${H.esc(s.vague[1])}</text></g></g>
      <g class="d1">${dog(0)}</g>
      <g class="w2">${win}<g clip-path="url(#pg)"><rect x="164" y="756" width="752" height="310" fill="#FFD9E5"/><g transform="translate(540 920) scale(.5)">${dog(1)}</g><rect x="164" y="1066" width="752" height="280" fill="#fff"/></g>
        <text x="540" y="1152" text-anchor="middle" font-family="Sora" font-weight="800" font-size="70" letter-spacing="-2" fill="#123A36">${H.esc(s.head)}</text><g class="bt"><rect x="-210" y="-54" width="420" height="108" rx="54" fill="#C2185B"/><text y="18" text-anchor="middle" font-family="Sora" font-weight="700" font-size="52" letter-spacing="-1" fill="#fff">${H.esc(s.btn)}</text></g></g></svg>
      <p class="ct" style="position:absolute;left:140px;right:140px;top:1372px;text-align:center;font-size:138px;line-height:1;color:var(--ac)"></p>
      <p class="dc" data-prop style="position:absolute;left:150px;top:1372px;font:600 34px/1.2 Inter,sans-serif;letter-spacing:0">Design concept</p>
      <p class="pr" style="position:absolute;left:140px;right:140px;top:660px;text-align:center;color:var(--ac);font-size:390px;letter-spacing:-.06em;line-height:1">$49</p>
      <p class="tm" style="position:absolute;left:140px;right:140px;top:1120px;text-align:center;font:700 56px/1.4 Inter,sans-serif;letter-spacing:0">${s.terms.map(H.esc).join('<br>')}</p>` + l('p1', s.hook) + l('p2', s.reveal) + l('p3', s.offer) + l('p4', s.deal);
  },
  seek(t, H) {
    const T = [0, 4.25, 7, 9.7], n = T.filter(x => t >= x).length - 1, show = (q, o) => { H.$(q).style.opacity = o; };
    show('.w1', n === 0 ? 1 : 0); show('.w2', n === 2 ? 1 : 0); show('.dc', n === 2 ? .75 : 0); show('.tm', n === 3 ? 1 : 0); show('.d1', n === 1 ? 1 : 0);
    const c = Math.min(4, Math.floor(t / .85)); H.$('.ct').textContent = 5 - c; H.set(H.$('.ct'), {o: n === 0 ? 1 : 0, s: 1 + .18 * (1 - H.out(H.P(t - c * .85, 0, .3)))});
    H.$('.d1').setAttribute('transform', `translate(540 ${(1110 + 300 * (1 - H.back(H.P(t, 4.25, .4)))).toFixed(1)}) rotate(${(7 * Math.sin((t - 4.3) * 5) * H.P(t, 4.7, .3)).toFixed(2)}) scale(1.22)`);
    H.$('.w2').setAttribute('transform', `translate(0 ${(500 * (1 - H.out(H.P(t, 7, .4)))).toFixed(1)})`);
    H.$('.bt').setAttribute('transform', `translate(540 1250) scale(${(1 + .07 * Math.sin(Math.PI * H.P(t, 8.4, .4))).toFixed(3)})`);
    H.set(H.$('.pr'), {o: n === 3 ? 1 : 0, s: n === 3 ? .8 + .2 * H.back(H.P(t, 9.7, .35)) : 1});
    ['.p1', '.p2', '.p3', '.p4'].forEach((q, i) => H.set(H.$(q), {o: n === i ? 1 : 0, s: .92 + .08 * H.out(H.P(t, T[i], .3))}));
  }
});
