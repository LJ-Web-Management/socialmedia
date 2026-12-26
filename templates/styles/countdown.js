// "countdown" style: huge numerals 3 - 2 - 1 slam in one at a time, one tip per number, the last one highlighted.
// Scenes (shared timing): 0-5 hook, 5-12 countdown, 12-16 result, 16-20 CTA.
REEL.register('countdown', {
  mood: 'drive',
  cues: { pop: [.35, 6.1, 7.8, 9.5], whoosh: [4.85, 11.85, 15.85], ding: [12.6] },
  css: `
body[data-style="countdown"]{background:var(--deep);color:#F7F8FA}
body[data-style="countdown"] .bg{background:radial-gradient(1000px 900px at 80% 15%,color-mix(in srgb,var(--glow) 26%,transparent),transparent 70%)}
body[data-style="countdown"] .brand .word{color:#F7F8FA}
body[data-style="countdown"] .brand img{background:#fff;border-radius:20px;padding:10px 18px;box-sizing:content-box}
body[data-style="countdown"][data-brand="cei"] .brand img.cei{height:96px}
body[data-style="countdown"] .progress .seg{background:rgba(255,255,255,.16)}
body[data-style="countdown"] .progress .fill{background:var(--glow)}
.cd .scene{padding:320px 140px 360px}
.cd-tag{padding:16px 30px;border-radius:14px;background:var(--glow);color:#0B0F18;font:800 38px/1 "Sora",sans-serif}
.cd-hook{margin-top:60px;font:800 112px/1.08 "Sora",sans-serif;letter-spacing:-.035em;text-align:center;max-height:620px;overflow:hidden}
.cd em{font-style:normal;color:var(--glow)}
.cd-detail{margin-top:54px;font:500 50px/1.4 "Inter",sans-serif;color:rgba(247,248,250,.72);text-align:center;max-height:220px;overflow:hidden}
.cd-fix{font:800 72px/1.12 "Sora",sans-serif;letter-spacing:-.03em;text-align:center;max-height:180px;overflow:hidden}
.cd-row{display:flex;align-items:center;gap:44px;width:100%;margin-top:44px;padding:20px 44px;height:270px;border-radius:36px;background:rgba(255,255,255,.07)}
.cd-row b{flex:none;width:170px;text-align:center;font:800 230px/1 "Sora",sans-serif;letter-spacing:-.05em;color:var(--glow)}
.cd-row span{font:700 56px/1.22 "Inter",sans-serif;max-height:215px;overflow:hidden}
.cd-row.last{background:var(--glow);color:#0B0F18}
.cd-row.last b{color:#0B0F18}
.cd-res{font:800 128px/1.08 "Sora",sans-serif;letter-spacing:-.035em;text-align:center;max-height:700px;overflow:hidden}
body[data-style="countdown"] .cta-tag{background:rgba(255,255,255,.13)}
body[data-style="countdown"] .cta-btn{background:var(--glow);color:#0B0F18}
body[data-style="countdown"] .cta-small{color:rgba(247,248,250,.7)}
`,
  build(s, H) {
    const { A, rich, esc, cta } = H;
    return `<div class="cd">
      <section class="scene">
        <p class="cd-tag" ${A('pop', .3, .4)}>${esc(s.tag1 || 'Countdown')}</p>
        <h1 class="cd-hook" data-fit ${A('zoom', .6, .5)}>${rich(s.hook)}</h1>
        <p class="cd-detail" data-fit ${A('rise', 1.9, .6)}>${esc(s.detail)}</p></section>
      <section class="scene">
        <h2 class="cd-fix" data-fit ${A('rise', 5.2, .5)}>${rich(s.fix)}</h2>
        ${s.steps.map((x, i) => `<div class="cd-row${i === 2 ? ' last' : ''}" ${A('stamp', 6 + i * 1.7, .4)}><b>${3 - i}</b><span data-fit>${esc(x)}</span></div>`).join('')}</section>
      <section class="scene">
        <p class="cd-res" data-fit ${A('zoom', 12.3, .5)}>${rich(s.result)}</p></section>
      ${cta(s)}</div>`;
  }
});
