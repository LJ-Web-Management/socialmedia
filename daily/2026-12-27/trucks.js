// trucks: the forklift people were trained on rolls off, a different one rolls in, and a gate comes down in front of it.
// spec: found, ask, after (one line each).
FOCUS.design({
  dur: 7.6, mood: 'drive', stops: [1.4, 3.9, 6.8], cues: {whoosh: [2.6], ding: [5.5]},
  build(s, H) {
    const l = (c, k) => `<p class="mid ${c}" style="top:270px"><span data-fit="800x400" data-max="126" style="display:block">${H.rich(k)}</span></p>`;
    const wh = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#15101F"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#C9C3D6"/>`;
    return `<style>#end em{color:#5B2A99}</style><svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0">
      <rect y="1530" width="1080" height="390" fill="#1C0D31"/>
      <g class="ta"><path d="M700 830V1500M742 830V1500" stroke="#15101F" stroke-width="24"/><path d="M742 1330V1490H960" fill="none" stroke="#C9C3D6" stroke-width="26"/>
        <path d="M330 1180V900H610L680 1180" fill="none" stroke="#15101F" stroke-width="26" stroke-linejoin="round"/>
        <path d="M400 1200V1060Q400 1040 420 1040H440Q458 1040 460 1060L468 1160H560V1200Z" fill="#15101F"/><path d="M590 1190L560 1100" stroke="#15101F" stroke-width="18" stroke-linecap="round"/><path d="M528 1112L592 1086" stroke="#15101F" stroke-width="18" stroke-linecap="round"/>
        <path d="M150 1240Q150 1180 210 1180H690V1450H200Q150 1450 150 1390Z" fill="#FFC21A"/><rect x="180" y="1240" width="150" height="26" rx="13" fill="#B98300"/><rect x="180" y="1290" width="150" height="26" rx="13" fill="#B98300"/>${wh(270, 1450, 80)}${wh(600, 1444, 86)}</g>
      <g class="tb"><path d="M560 760V1500M610 760V1500" stroke="#15101F" stroke-width="24"/><path d="M560 790H610M560 910H610M560 1040H610" stroke="#15101F" stroke-width="16"/>
        <path d="M610 1370V1492H880" fill="none" stroke="#C9C3D6" stroke-width="26"/><path d="M250 1050V880H540" fill="none" stroke="#15101F" stroke-width="26" stroke-linejoin="round"/>
        <path d="M230 1040H330V1290H540V1470H230Z" fill="#35C6B4"/><path d="M370 1290V1150H540V1290Z" fill="#1E9586"/><path d="M420 1150L400 1090M380 1096L440 1080" stroke="#15101F" stroke-width="18" stroke-linecap="round"/>${wh(300, 1474, 56)}${wh(500, 1474, 56)}${wh(700, 1500, 30)}</g>
      <g class="gt"><rect x="905" y="1180" width="60" height="350" rx="10" fill="#EDE8F5"/><g class="arm"><rect x="120" y="1190" width="830" height="64" rx="14" fill="#fff"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${170 + i * 155} 1190h78l-40 64h-78z" fill="#E23B2E"/>`).join('')}</g><circle cx="935" cy="1222" r="30" fill="#15101F"/></g></svg>` + l('e1', s.found) + l('e2', s.ask) + l('e3', s.after);
  },
  seek(t, H) {
    const m = H.inOut(H.P(t, 2.5, .9)), g = H.back(H.P(t, 5.05, .5)), b = 4 * Math.sin(t * 9) * (t < 2.5 ? .5 : 0);
    H.$('.ta').setAttribute('transform', `translate(${(-1150 * m).toFixed(1)} ${b.toFixed(1)})`);
    H.$('.tb').setAttribute('transform', `translate(${(1150 * (1 - m)).toFixed(1)} 0)`);
    H.$('.gt').style.opacity = H.P(t, 5, .1); H.$('.arm').setAttribute('transform', `rotate(${(82 * (1 - g)).toFixed(2)} 935 1222)`);
    [['.e1', 0, 2.5], ['.e2', 2.5, 5], ['.e3', 5, 99]].forEach(([q, x, y]) => H.set(H.$(q), {o: t >= x && t < y ? 1 : 0, s: .92 + .08 * H.out(H.P(t, x, .3))}));
  }
});
