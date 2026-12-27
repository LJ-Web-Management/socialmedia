// The people in LJ's daily "can't be found online" ad. A different made-up business owner each day; BOBBY.svg() with no look is Bobby himself.
// BOBBY.svg({mood, x, y, s, look}) returns an SVG group (400 wide, 520 tall, head and shoulders; the body runs on below). mood 1 = happy, -1 = worried.
// look: {skin, hair: colour, cut: 'bald'|'short'|'bob'|'bun'|'curly'|'long', beard: colour or '' , glasses: bool, shirt: colour, check: bool,
//        over: 'vest'|'apron'|'none', overColor, pencil: bool}
// Never a cap, overalls and lone moustache together: that looks like a well-known game character. Never a likeness of a real person.
window.BOBBY = {svg({mood = 1, x = 0, y = 0, s = 1, look = {}} = {}) {
  const L = {skin: '#F2C3A0', hair: '#F4F5F7', cut: 'bald', beard: '#F4F5F7', glasses: true, shirt: '#3E7B52', check: true, over: 'vest', overColor: '#C79A5B', pencil: true, ...(Object.keys(look).length ? {beard: '', glasses: false, check: false, pencil: false, over: 'none'} : {}), ...look};
  const m = mood, w = (1 - m) / 2, dark = 'fill="#000" opacity=".12"', body = 'M0 1000V500Q0 350 130 332H270Q400 350 400 500V1000Z', H = L.hair;
  const chk = [40, 90, 140, 260, 310, 360].map(i => `M${i} 345V1000`).join('') + [390, 440, 490, 540, 590].map(i => `M0 ${i}H400`).join('');
  const back = {bob: `<path d="M62 170Q60 20 200 20T338 170V292Q338 322 300 322H100Q62 322 62 292Z" fill="${H}"/>`, long: `<path d="M60 170Q58 18 200 18T340 170V430Q340 460 300 460H100Q60 460 60 430Z" fill="${H}"/>`,
    bun: `<circle cx="200" cy="14" r="50" fill="${H}"/><path d="M80 170Q76 22 200 22T320 170Z" fill="${H}"/>`,
    curly: [[90, 130], [80, 185], [112, 78], [156, 42], [204, 30], [250, 42], [292, 78], [312, 130], [320, 185]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="46" fill="${H}"/>`).join('')}[L.cut] || '';
  const front = {bald: `<path d="M92 110Q62 130 80 172L104 168Q98 134 106 108ZM308 110Q338 130 320 172L296 168Q302 134 294 108Z" fill="${H}"/>`,
    short: `<path d="M84 160Q70 24 200 24T316 160Q304 104 262 92Q190 112 128 88Q100 106 84 160Z" fill="${H}"/>`,
    bob: `<path d="M84 176Q74 30 200 30T316 176Q300 96 226 74Q170 116 104 122Q90 146 84 176Z" fill="${H}"/>`, long: `<path d="M84 190Q74 30 200 30T316 190Q304 104 200 66Q96 104 84 190Z" fill="${H}"/>`,
    bun: `<path d="M86 150Q82 30 200 30T314 150Q290 84 200 80Q110 84 86 150Z" fill="${H}"/>`, curly: [[128, 84], [172, 66], [222, 64], [268, 82]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="32" fill="${H}"/>`).join('')}[L.cut] || '';
  const under = parseInt((L.beard || L.skin).slice(1), 16), lum = .3 * (under >> 16) + .59 * (under >> 8 & 255) + .11 * (under & 255);   // colours must be #RRGGBB
  const brow = L.cut === 'bald' && !look.hair ? '#DADDE2' : H;
  return `<g transform="translate(${x} ${y}) scale(${s})">${back}
    <path d="${body}" fill="${L.shirt}"/>${L.check ? `<clipPath id="bobbyShirt"><path d="${body}"/></clipPath><path clip-path="url(#bobbyShirt)" d="${chk}" stroke="#000" stroke-width="7" opacity=".17"/>` : ''}
    ${L.over === 'vest' ? `<path d="M62 356L140 332L176 470V1000H48V420Z" fill="${L.overColor}"/><path d="M338 356L260 332L224 470V1000H352V420Z" fill="${L.overColor}"/><rect x="256" y="470" width="72" height="64" rx="8" ${dark}/>` : ''}
    ${L.over === 'apron' ? `<path d="M128 336L142 440M272 336L258 440" stroke="${L.overColor}" stroke-width="18"/><path d="M118 430H282Q296 520 322 560V1000H78V560Q104 520 118 430Z" fill="${L.overColor}"/><rect x="150" y="520" width="100" height="70" rx="10" ${dark}/>` : ''}
    ${L.pencil ? '<rect x="284" y="432" width="13" height="52" fill="#F2C230"/><path d="M284 432L290.500 416L297 432Z" fill="#6B4A25"/>' : ''}
    <rect x="160" y="270" width="80" height="78" rx="30" fill="${L.skin}"/><rect x="160" y="270" width="80" height="78" rx="30" ${dark}/><path d="M150 334L200 392L250 334L232 322L200 352L168 322Z" fill="${L.shirt}"/><path d="M150 334L200 392L250 334L232 322L200 352L168 322Z" fill="#fff" opacity=".12"/>
    <g><ellipse cx="84" cy="186" rx="20" ry="30" fill="${L.skin}"/><ellipse cx="316" cy="186" rx="20" ry="30" fill="${L.skin}"/><ellipse cx="84" cy="186" rx="20" ry="30" ${dark}/><ellipse cx="316" cy="186" rx="20" ry="30" ${dark}/></g>
    <rect x="88" y="42" width="224" height="262" rx="108" fill="${L.skin}"/>${front}
    ${L.beard ? `<path d="M90 196Q88 330 200 334Q312 330 310 196Q296 246 252 240Q200 226 148 240Q104 246 90 196Z" fill="${L.beard}"/>` : ''}
    <path d="M166 ${272 - 5 * m - (L.beard ? 0 : 8)}Q200 ${272 + 24 * m - (L.beard ? 0 : 8)} 234 ${272 - 5 * m - (L.beard ? 0 : 8)}" fill="none" stroke="${lum < 95 ? '#F0B3A0' : '#7A3B22'}" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="200" cy="212" rx="18" ry="14" fill="${L.skin}"/><ellipse cx="200" cy="212" rx="18" ry="14" ${dark}/>
    <circle cx="152" cy="${178 + 3 * w}" r="10" fill="#22262E"/><circle cx="248" cy="${178 + 3 * w}" r="10" fill="#22262E"/>
    ${L.glasses ? '<g fill="none" stroke="#2B3440" stroke-width="8"><circle cx="152" cy="178" r="36"/><circle cx="248" cy="178" r="36"/><path d="M188 174Q200 166 212 174"/></g>' : ''}
    <path d="M122 ${132 + 9 * w}L176 ${130 - 13 * w}M278 ${132 + 9 * w}L224 ${130 - 13 * w}" stroke="${brow}" stroke-width="12" stroke-linecap="round"/></g>`;
}};
