// "split" style: split-screen before/after. Both halves are on screen at once: a grey "before" panel
// on top (the hook) and a brand-colour "after" panel below (the result), joined by the fix and steps.
// Scenes (shared timing): 0-5 both halves, 5-12 fix + steps as the bridge, 12-16 before struck out / after big, 16-20 CTA.
REEL.register('split', {
  mood: 'soft',
  cues: { pop: [.35, 2.3], whoosh: [4.85, 11.85, 15.85], tick: [6.6, 7.8, 9.0], ding: [12.9] },
  css: `
body[data-style="split"]{background:#EEF1F5}
body[data-style="split"] .bg{background:linear-gradient(180deg,#E6E9EE 0 50%,color-mix(in srgb,var(--soft) 80%,#fff) 50% 100%)}
.sp .scene{padding:290px 140px 330px;justify-content:center}
.sp-half{width:100%;border-radius:40px;padding:44px 54px;box-sizing:border-box;position:relative;display:flex;flex-direction:column;justify-content:center}
.sp-before{height:560px;background:#D9DDE3;color:#4A5160}
.sp-after{height:560px;margin-top:34px;background:var(--ink);color:#fff}
.sp-lab{align-self:flex-start;padding:12px 26px;border-radius:999px;font:800 32px/1 "Sora",sans-serif;letter-spacing:.14em;text-transform:uppercase}
.sp-before .sp-lab{background:#B9BFC8;color:#3A404B}
.sp-after .sp-lab{background:var(--glow);color:#0B0F18}
.sp-hook{margin-top:30px;font:800 76px/1.1 "Sora",sans-serif;letter-spacing:-.03em;max-height:340px;overflow:hidden}
.sp-hook em{font-style:normal;color:#2B303A;text-decoration:underline;text-decoration-thickness:8px;text-underline-offset:10px;text-decoration-color:#9AA1AC}
.sp-detail{margin-top:22px;font:500 42px/1.35 "Inter",sans-serif;color:#5D6472;max-height:120px;overflow:hidden}
.sp-res{margin-top:30px;font:800 84px/1.1 "Sora",sans-serif;letter-spacing:-.03em;max-height:380px;overflow:hidden}
.sp em{font-style:normal}
.sp-after em{color:var(--glow)}
.sp-fix{font:800 84px/1.1 "Sora",sans-serif;letter-spacing:-.03em;color:var(--ink);text-align:center;max-height:290px;overflow:hidden}
.sp-fix em{color:var(--accent)}
.sp-step{display:flex;align-items:center;gap:34px;width:100%;margin-top:40px;padding:34px 44px;box-sizing:border-box;border-radius:34px;background:#fff;box-shadow:0 18px 40px rgba(11,15,24,.08)}
.sp-step b{flex:none;width:92px;height:92px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:#fff;font:800 46px/1 "Sora",sans-serif}
.sp-step span{font:700 52px/1.22 "Inter",sans-serif;color:var(--ink);max-height:130px;overflow:hidden}
.sp-arrow{margin-top:28px;font:800 64px/1 "Sora",sans-serif;color:var(--accent)}
.sp-small{height:330px}
.sp-small .sp-hook{font-size:48px;max-height:200px}
.sp-x{position:absolute;left:0;right:0;top:50%;height:9px;border-radius:6px;background:#E5484D;transform-origin:0 50%}
.sp-big{height:820px}
.sp-big .sp-res{font-size:112px;max-height:600px}
`,
  build(s, H) {
    const { A, rich, esc, cta } = H;
    const before = esc(s.tag1 || 'Before'), after = esc(s.tag2 || 'After');
    return `<div class="sp">
      <section class="scene">
        <div class="sp-half sp-before" ${A('left', .1, .5)}><p class="sp-lab">${before}</p>
          <h1 class="sp-hook" data-fit ${A('rise', .4, .6)}>${rich(s.hook)}</h1>
          <p class="sp-detail" data-fit ${A('fade', 1.3, .6)}>${esc(s.detail)}</p></div>
        <div class="sp-half sp-after" ${A('right', 2.1, .5)}><p class="sp-lab">${after}</p>
          <p class="sp-res" data-fit ${A('blur', 2.5, .9)}>${rich(s.result)}</p></div></section>
      <section class="scene">
        <h2 class="sp-fix" data-fit ${A('rise', 5.2, .6)}>${rich(s.fix)}</h2>
        ${s.steps.map((x, i) => `<div class="sp-step" ${A('left', 6.4 + i * 1.2, .5)}><b>${i + 1}</b><span data-fit>${esc(x)}</span></div>`).join('')}
        <p class="sp-arrow" ${A('pop', 10.3, .4)}>&darr;</p></section>
      <section class="scene">
        <div class="sp-half sp-before sp-small" ${A('fade', 12.1, .4)}><p class="sp-lab">${before}</p>
          <p class="sp-hook" data-fit style="position:relative">${rich(s.hook)}<i class="sp-x" ${A('grow', 12.6, .5)}></i></p></div>
        <div class="sp-half sp-after sp-big" ${A('rise', 12.8, .6)}><p class="sp-lab">${after}</p>
          <p class="sp-res" data-fit ${A('zoom', 13.0, .6)}>${rich(s.result)}</p></div></section>
      ${cta(s)}</div>`;
  }
});
