// Bobby, the recurring character of LJ's daily ad: a roofer in his sixties. Bald on top, white hair at the sides, short white beard,
// round glasses, green checked shirt, tan work vest with a pencil in the pocket. Keep him like this: no cap, no overalls, no lone moustache.
// BOBBY.svg({mood, x, y, s}) returns an SVG group (400 wide, 520 tall, head and shoulders; the body runs on below). mood 1 = happy, -1 = worried.
window.BOBBY = {svg({mood = 1, x = 0, y = 0, s = 1} = {}) {
  const m = mood, w = (1 - m) / 2, chk = [40, 90, 140, 260, 310, 360].map(i => `M${i} 345V1000`).join('') + [390, 440, 490, 540, 590].map(i => `M0 ${i}H400`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 1000V500Q0 350 130 332H270Q400 350 400 500V1000Z" fill="#3E7B52"/><clipPath id="bobbyShirt"><path d="M0 1000V500Q0 350 130 332H270Q400 350 400 500V1000Z"/></clipPath><path clip-path="url(#bobbyShirt)" d="${chk}" stroke="#2C5E3D" stroke-width="7" opacity=".55"/>
    <path d="M62 356L140 332L176 470V1000H48V420Z" fill="#C79A5B"/><path d="M338 356L260 332L224 470V1000H352V420Z" fill="#C79A5B"/>
    <rect x="256" y="470" width="72" height="64" rx="8" fill="#A87D42"/><rect x="284" y="432" width="13" height="52" fill="#F2C230"/><path d="M284 432L290.500 416L297 432Z" fill="#6B4A25"/>
    <rect x="160" y="270" width="80" height="78" rx="30" fill="#D9A07C"/><path d="M150 334L200 392L250 334L232 322L200 352L168 322Z" fill="#4C9163"/>
    <ellipse cx="84" cy="186" rx="20" ry="30" fill="#E3AC86"/><ellipse cx="316" cy="186" rx="20" ry="30" fill="#E3AC86"/>
    <rect x="88" y="42" width="224" height="262" rx="108" fill="#F2C3A0"/><path d="M92 110Q62 130 80 172L104 168Q98 134 106 108ZM308 110Q338 130 320 172L296 168Q302 134 294 108Z" fill="#F4F5F7"/>
    <path d="M90 196Q88 330 200 334Q312 330 310 196Q296 246 252 240Q200 226 148 240Q104 246 90 196Z" fill="#F4F5F7"/>
    <path d="M166 ${272 - 5 * m}Q200 ${272 + 24 * m} 234 ${272 - 5 * m}" fill="none" stroke="#7A3B22" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="200" cy="212" rx="20" ry="16" fill="#E5A27C"/>
    <circle cx="152" cy="${178 + 3 * w}" r="10" fill="#22262E"/><circle cx="248" cy="${178 + 3 * w}" r="10" fill="#22262E"/>
    <g fill="none" stroke="#2B3440" stroke-width="8"><circle cx="152" cy="178" r="36"/><circle cx="248" cy="178" r="36"/><path d="M188 174Q200 166 212 174"/></g>
    <path d="M122 ${128 + 9 * w}L176 ${126 - 13 * w}M278 ${128 + 9 * w}L224 ${126 - 13 * w}" stroke="#DADDE2" stroke-width="13" stroke-linecap="round"/></g>`;
}};
