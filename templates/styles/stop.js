// "stop" style: a red STOP sign stamps over the common mistake, then "Do this instead".
// Scenes (shared timing): 0-5 problem, 5-12 fix + steps, 12-16 result, 16-20 CTA.
REEL.register('stop', {
  mood: 'drive',
  cues: { pop: [.35], whoosh: [2.2, 4.85, 11.85, 15.85], tick: [6.6, 7.6, 8.6], ding: [12.6] },
  css: `
body[data-style="stop"]{background:#121214;color:#F5F5F3}
body[data-style="stop"] .bg{background:radial-gradient(900px 700px at 50% 30%,rgba(229,72,77,.18),transparent 70%),
  repeating-linear-gradient(-45deg,rgba(255,255,255,.025) 0 30px,transparent 30px 60px)}
body[data-style="stop"] .brand .word{color:#F5F5F3}
body[data-style="stop"] .brand img{background:#fff;border-radius:20px;padding:10px 18px;box-sizing:content-box}
body[data-style="stop"] .progress .seg{background:rgba(255,255,255,.14)}
body[data-style="stop"] .progress .fill{background:#E5484D}
.st .scene{padding:320px 140px 360px}
.st-sign{width:300px;height:300px;position:relative;display:grid;place-items:center}
.st-sign svg{position:absolute;inset:0;width:100%;height:100%}
.st-sign b{position:relative;font:900 92px/1 "Sora",sans-serif;letter-spacing:-.02em;color:#fff}
.st-hook{margin-top:60px;position:relative;font:800 100px/1.08 "Sora",sans-serif;letter-spacing:-.035em;text-align:center;max-height:440px;overflow:hidden;color:rgba(245,245,243,.92)}
.st-hook em{font-style:normal;color:#FF6B6F}
.st-x{background-image:linear-gradient(180deg,transparent 47%,#E5484D 47%,#E5484D 59%,transparent 59%);background-repeat:no-repeat;background-size:0% 100%}
.st-detail{margin-top:50px;font:500 46px/1.4 "Inter",sans-serif;color:rgba(245,245,243,.6);text-align:center;max-height:200px;overflow:hidden}
.st-label{padding:14px 28px;border-radius:12px;background:var(--glow);color:#0B0B0C;font:800 34px/1 "JetBrains Mono",monospace;letter-spacing:.1em;text-transform:uppercase}
.st-fix{margin-top:40px;font:800 92px/1.08 "Sora",sans-serif;letter-spacing:-.03em;text-align:center;max-height:300px;overflow:hidden}
.st-fix em{font-style:normal;color:var(--glow)}
.st-step{display:flex;align-items:center;gap:30px;width:100%;margin-top:40px;padding:30px 36px;border-radius:28px;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.1)}
.st-step:first-of-type{margin-top:70px}
.st-step i{flex:none;width:64px;height:64px;border-radius:50%;background:var(--glow);display:grid;place-items:center}
.st-step i svg{width:40px;height:40px}
.st-step i path{fill:none;stroke:#0B0B0C;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.st-step span{font:600 46px/1.25 "Inter",sans-serif;max-height:120px;overflow:hidden}
.st-ok{width:220px;height:220px}
.st-ok circle,.st-ok path{fill:none;stroke:var(--glow);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.st-res{margin-top:60px;font:800 104px/1.06 "Sora",sans-serif;letter-spacing:-.035em;text-align:center;max-height:500px;overflow:hidden}
.st-res em{font-style:normal;color:var(--glow)}
body[data-style="stop"] .cta-tag{background:rgba(255,255,255,.12)}
body[data-style="stop"] .cta-btn{color:#0B0B0C;background:var(--glow)}
body[data-style="stop"] .cta-small{color:rgba(245,245,243,.6)}
`,
  init(H) { this.x = H.$('.st-x'); },
  seek(t, rest, H) { this.x.style.backgroundSize = `${((rest && t > 2) ? 100 : H.outCubic(H.P(t, 2.2, .7)) * 100).toFixed(1)}% 100%`; },
  build(s, H) {
    const { A, rich, esc, cta } = H;
    const OCT = '<svg viewBox="0 0 100 100"><polygon points="29,2 71,2 98,29 98,71 71,98 29,98 2,71 2,29" fill="#E5484D" stroke="#fff" stroke-width="4"/></svg>';
    const TICK = '<svg viewBox="0 0 24 24"><path d="M6 12.5l4 4L18 8"/></svg>';
    return `<div class="st">
      <section class="scene">
        <div class="st-sign" data-r="-8" ${A('stamp', .3, .45)}>${OCT}<b>STOP</b></div>
        <h1 class="st-hook" data-fit ${A('rise', .9, .6)}><span class="st-x">${rich(s.hook)}</span></h1>
        <p class="st-detail" data-fit ${A('rise', 2.9, .6)}>${esc(s.detail)}</p></section>
      <section class="scene">
        <p class="st-label" ${A('pop', 5.2, .45)}>${esc(s.tag2 || 'Do this instead')}</p>
        <h2 class="st-fix" data-fit ${A('rise', 5.6, .6)}>${rich(s.fix)}</h2>
        ${s.steps.map((x, i) => `<div class="st-step" ${A('left', 6.4 + i, .5)}><i>${TICK}</i><span data-fit>${esc(x)}</span></div>`).join('')}</section>
      <section class="scene">
        <svg class="st-ok" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" ${A('draw', 12.2, .6)}/><path d="M30 52l13 13 27-29" ${A('draw', 12.6, .45)}/></svg>
        <p class="st-res" data-fit ${A('rise', 12.5, .6)}>${rich(s.result)}</p></section>
      ${cta(s)}</div>`;
  }
});
