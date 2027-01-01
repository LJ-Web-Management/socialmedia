// scale: a two-pan balance; a hard hat sits level with an empty pan, then a stethoscope lands and the beam tips its way.
// spec: hook, mid (the answer), num (both figures), src (small), after (why it matters).
FOCUS.design({
  dur: 9, mood: 'calm', stops: [.4, 3.8, 5.6, 8.4], cues: {whoosh: [2.7], ding: [3.1], pop: [4.3]},
  build(s, H) {
    const line = (c, x, f, m) => `<p class="mid ${c}" style="top:300px"><span data-fit="800x${f}" data-max="${m}" style="display:block">${H.rich(x)}</span></p>`;
    const pan = `<path d="M0 0L-130 330M0 0L130 330" stroke="var(--fg)" stroke-width="8"/><path d="M-160 330H160Q130 400 0 400Q-130 400 -160 330Z" fill="var(--fg)"/>`;
    const hat = `<g transform="translate(0 326)"><path d="M-105 -22Q-105 -140 0 -140Q105 -140 105 -22Z" fill="#F2A900"/><rect x="-18" y="-152" width="36" height="128" rx="16" fill="#D48F00"/><rect x="-136" y="-26" width="272" height="26" rx="13" fill="#D48F00"/></g>`;
    const st = `<g class="st"><g transform="translate(0 322)" fill="none" stroke-linecap="round"><path d="M-70 -190V-130Q-70 -62 -10 -62Q50 -62 50 -130V-190" stroke="var(--ac)" stroke-width="20"/><path d="M-10 -62Q-10 -14 40 -14Q84 -14 84 -58" stroke="var(--ac)" stroke-width="20"/><circle cx="84" cy="-84" r="32" fill="#fff" stroke="var(--ac)" stroke-width="16"/><path d="M-70 -196V-206M50 -196V-206" stroke="var(--fg)" stroke-width="30"/></g></g>`;
    return line('l1', s.hook, 380, 140) + line('l2', s.mid, 380, 170) + line('l3', s.num, 300, 130) + `<p class="mid l3b" style="top:640px;font:600 40px/1.35 Inter;letter-spacing:0">${H.esc(s.src)}</p>` + line('l4', s.after, 420, 136) +
      `<svg data-prop viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;inset:0"><rect x="526" y="990" width="28" height="640" fill="var(--fg)"/><rect x="390" y="1610" width="300" height="40" rx="20" fill="var(--fg)"/>
       <g class="bm"><rect x="270" y="978" width="540" height="24" rx="12" fill="var(--fg)"/></g><circle cx="540" cy="990" r="34" fill="var(--ac)"/><g class="pl">${pan}${hat}</g><g class="pr">${pan}${st}</g></svg>`;
  },
  seek(t, H) {
    const on = (q, a, b) => H.set(H.$(q), {o: t >= a && t < b ? 1 : 0, s: a ? .94 + .06 * H.out(H.P(t, a, .3)) : 1});
    on('.l1', 0, 2.8); on('.l2', 2.8, 4.2); on('.l3', 4.2, 6.6); on('.l3b', 4.2, 6.6); on('.l4', 6.6, 99);
    const d = H.P(t, 2.5, .5), q = Math.max(0, t - 3), a = t < 3 ? 0 : 15 * (1 - Math.exp(-q * 3.2) * Math.cos(q * 7)), r = a * Math.PI / 180;
    H.$('.bm').setAttribute('transform', `rotate(${a.toFixed(2)} 540 990)`);
    H.$('.pl').setAttribute('transform', `translate(${(540 - 270 * Math.cos(r)).toFixed(1)} ${(990 - 270 * Math.sin(r)).toFixed(1)})`);
    H.$('.pr').setAttribute('transform', `translate(${(540 + 270 * Math.cos(r)).toFixed(1)} ${(990 + 270 * Math.sin(r)).toFixed(1)})`);
    H.$('.st').setAttribute('transform', `translate(0 ${(-900 * (1 - d * d)).toFixed(0)})`); H.$('.st').style.opacity = d > 0 ? 1 : 0;
  }
});
