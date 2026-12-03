// FnGuide.com Screen Components(화면 부품) 동작 구현 — assets/fn-live.js 뒤에 로드
// 와이즈리포트 assets/live-patterns.js 와 동일한 표(.fl-grid) · 상호작용 · 실제 쓰임(demo) 구조로 구성
// 모든 값(크기 · 여백 · 색 · 글꼴 Pretendard Variable)은 FnGuide 피그마 복제본(i3hXn4jVjWDjWHrUz5w0mn — 원본 HDQaI4C1Me5EUwJYHcDEjH 와 위치 번호 같음, 12-03 확인) 기준
(function () {
  if (!window.FN_LIVE_EXT) return;
  const EXT = window.FN_LIVE_EXT;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 공통 표 생성기 (.fl-grid — fn-live.js 와 동일 스타일)
  const grid = (corner, cols, rows, opts = {}) => {
    const lw = opts.labelW || 150;
    const wide = !!opts.wide;
    const minCol = opts.minCol || (wide ? 420 : 200);
    const minW = Math.min(lw + cols.length * minCol, opts.maxMinW || 960);
    const tpl = cols.length === 1
      ? `${lw}px minmax(0, 1fr)`
      : `${lw}px repeat(${cols.length}, minmax(${minCol}px, 1fr))`;
    let h = `<div class="fl-grid${wide ? ' is-wide' : ''}" style="min-width:${cols.length === 1 && !opts.minW ? 480 : (opts.minW || minW)}px;grid-template-columns:${tpl}">`;
    h += `<div class="fl-h">${esc(corner)}</div>` + cols.map(c => `<div class="fl-h is-c">${esc(c)}</div>`).join('');
    for (const [label, cells] of rows) {
      h += `<div class="fl-r">${esc(label)}</div>` + cells.map(html => `<div class="fl-c">${html === null ? '<span class="fl-none">—</span>' : html}</div>`).join('');
    }
    return `<div class="overflow-x-auto" tabindex="0" aria-label="부품 모습 표, 화면이 좁으면 가로로 스크롤하여 확인할 수 있습니다">${h}</div></div>`;
  };

  // FnGuide Screen Components 전용 스타일 (접두어 fp-)
  const css = `
  .fp{font-family:'Pretendard Variable','돋움',Dotum,sans-serif;color:#0c0c0c;box-sizing:border-box;text-align:left}
  .fp *,.fp *::before,.fp *::after{box-sizing:border-box}
  .fp-num{font-variant-numeric:tabular-nums}
  /* 1. Main Home */
  .fp-con{width:236px;padding:24px 20px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff;cursor:pointer;transition:background .15s,border-color .15s}
  .fp-con:hover,.fp-con.hv{background:#f6f6f7;border-color:#e0e0e0}
  .fp-con .lg{width:40px;height:40px;border-radius:999px;display:grid;place-items:center;background:#1a4b9c;color:#fff;font-weight:800;font-size:13px;letter-spacing:-.04em}
  .fp-con .nm{margin-top:20px;font-size:15px;font-weight:500;color:#0c0c0c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fp-con .pr{margin-top:6px;display:flex;align-items:center;gap:6px;font-size:20px;font-weight:700;color:#0c0c0c}
  .fp-con .dt{margin-top:8px;font-size:14px;color:#707070}
  .fp-con .au{margin-top:24px;font-size:13px;color:#999999;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fp-own{width:430px;max-width:100%;padding:20px 24px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff;cursor:pointer;transition:background .15s}
  .fp-own:hover,.fp-own.hv{background:#f6f6f7}
  .fp-own .top{display:flex;align-items:center;justify-content:space-between;gap:12px}
  .fp-own .top b{font-size:16px;font-weight:700;color:#0c0c0c}
  .fp-own .top span{font-size:13px;color:#8e8e93}
  .fp-own .bot{margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:12px}
  .fp-own .st{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#0c0c0c}
  .fp-own .st i{width:28px;height:28px;border-radius:999px;display:grid;place-items:center;background:#146eb4;color:#fff;font-style:normal;font-size:9px;font-weight:700}
  .fp-own .vl{display:flex;align-items:center;gap:8px;font-size:15px}
  .fp-own .vl .lb{color:#8e8e93;font-size:14px}
  .fp-own .vl b{font-weight:700;color:#0c0c0c}
  .fp-own .vl .up{display:inline-flex;align-items:center;gap:3px;color:#ef2b2a;font-weight:600;font-size:14px}
  .fp-rec{width:100%;max-width:920px;padding:24px;border:1px solid #ececec;border-radius:10px;background:#ffffff}
  .fp-rec .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
  .fp-rec .hd b{font-size:16px;font-weight:700;color:#0c0c0c}
  .fp-rec .hd span{font-size:12px;color:#8e8e93}
  .fp-rec .ls{display:grid;grid-template-columns:repeat(4,minmax(180px,1fr));gap:12px}
  .fp-rec .it{padding:16px;border:1px solid #eeeeee;border-radius:8px;background:#ffffff;cursor:pointer;transition:background .15s,border-color .15s}
  .fp-rec .it:hover,.fp-rec .it.on{background:#f6f6f7;border-color:#d8d8d8}
  .fp-rec .it .t{display:flex;align-items:center;gap:10px}
  .fp-rec .it .av{width:34px;height:34px;border-radius:999px;display:grid;place-items:center;color:#fff;font-size:11px;font-weight:700;flex:none}
  .fp-rec .it .nm{font-size:14px;font-weight:700;color:#0c0c0c;line-height:1.3}
  .fp-rec .it .px{margin-top:2px;font-size:13px;color:#333333;display:flex;align-items:center;gap:5px;white-space:nowrap}
  .fp-rec .it .up{color:#ef2b2a;font-weight:500} .fp-rec .it .dn{color:#2172eb;font-weight:500} .fp-rec .it .fl{color:#8e8e93}
  .fp-rec .it .sc{margin-top:12px;font-size:12px;color:#999999;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fp-rep{width:410px;max-width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 4px;cursor:pointer;font-size:15px;color:#0c0c0c;transition:color .15s}
  .fp-rep.bd{border-bottom:1px solid #ececec}
  .fp-rep .ti{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .fp-rep .dt{flex:none;font-size:14px;color:#8e8e93}
  .fp-rep:hover .ti,.fp-rep.hv .ti{color:#707070}
  .fp-rep.rd .ti,.fp-rep.rd .dt{color:#bdbdbd}
  .fp-pf{width:310px;max-width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:8px;background:#ffffff;border:1px solid #efefef;cursor:pointer;transition:background .15s}
  .fp-pf:hover{background:#f6f6f7}
  .fp-pf .l{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#0c0c0c}
  .fp-pf .nw{font-size:11px;font-weight:700;color:#e0485a;letter-spacing:-.02em}
  .fp-pf .r{display:flex;align-items:center;gap:6px;font-size:15px}
  .fp-pf .r b{font-weight:700;color:#0c0c0c}
  .fp-pf .r .no{color:#8e8e93;font-size:14px}
  .fp-pf .r svg{color:#999999}
  /* 2. Charts */
  .fp-ch{position:relative;width:100%;max-width:760px;padding:20px 24px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff}
  .fp-ch.wide{max-width:920px}
  .fp-ch svg{display:block;width:100%;height:auto}
  .fp-ch .ax{font-size:11px;fill:#8e8e93;font-variant-numeric:tabular-nums}
  .fp-ch .axb{font-size:11px;fill:#0c0c0c;font-weight:500;font-variant-numeric:tabular-nums}
  .fp-ch .gl{stroke:#eeeeee;stroke-width:1}
  .fp-ch .hit{cursor:pointer}
  .fp-ch .lg{margin-top:14px;display:flex;flex-wrap:wrap;justify-content:center;gap:18px;font-size:13px;color:#333333}
  .fp-ch .lg span{display:inline-flex;align-items:center;gap:6px}
  .fp-ch .lg i{display:inline-block;width:10px;height:10px;border-radius:2px}
  .fp-ch .lg i.rd{border-radius:999px;width:8px;height:8px}
  .fp-ch .ftip{position:absolute;z-index:10;pointer-events:none;min-width:176px;padding:12px 14px;border-radius:8px;background:#ffffff;box-shadow:0 4px 16px rgba(0,0,0,.12);border:1px solid #eeeeee;font-size:13px;color:#0c0c0c}
  .fp-ch .ftip[hidden]{display:none}
  .fp-ch .ftip .d{font-size:12px;color:#8e8e93;margin-bottom:8px}
  .fp-ch .ftip .rw{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:4px;white-space:nowrap}
  .fp-ch .ftip .rw .k{display:inline-flex;align-items:center;gap:6px;color:#333333}
  .fp-ch .ftip .rw .k i{width:7px;height:7px;border-radius:999px;display:inline-block}
  .fp-ch .ftip .rw b{font-weight:700;color:#0c0c0c;font-variant-numeric:tabular-nums}
  .fp-stk{width:100%;max-width:860px;padding:24px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff;display:flex;flex-wrap:wrap;align-items:center;gap:28px}
  .fp-stk .bar{flex:1 1 320px;height:28px;display:flex;gap:2px;border-radius:4px;overflow:hidden}
  .fp-stk .seg{height:100%;cursor:pointer;transition:opacity .15s,transform .15s}
  .fp-stk .bar:hover .seg{opacity:.45} .fp-stk .bar .seg:hover,.fp-stk .bar .seg.on{opacity:1}
  .fp-stk .leg{flex:1 1 340px;display:grid;grid-template-columns:repeat(2,minmax(160px,1fr));gap:8px 20px;font-size:13px}
  .fp-stk .li{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:3px 6px;border-radius:4px;cursor:pointer;transition:background .15s}
  .fp-stk .li:hover,.fp-stk .li.on{background:#f6f6f7}
  .fp-stk .li .l{display:flex;align-items:center;gap:7px;min-width:0;color:#333333}
  .fp-stk .li .l i{width:10px;height:10px;border-radius:2px;flex:none}
  .fp-stk .li .l span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .fp-stk .li b{flex:none;font-weight:600;color:#0c0c0c;font-variant-numeric:tabular-nums}
  .fp-dl{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:#0c0c0c}
  .fp-dl i{width:9px;height:9px;border-radius:999px;display:inline-block}
  .fp-htip{width:206px;padding:14px 16px;border-radius:8px;background:#ffffff;box-shadow:0 4px 16px rgba(0,0,0,.1);border:1px solid #f0f0f0;font-size:13px}
  .fp-htip .d{font-size:12px;color:#8e8e93;margin-bottom:8px}
  .fp-htip .rw{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px}
  .fp-htip .rw .k{display:inline-flex;align-items:center;gap:7px;color:#333333}
  .fp-htip .rw .k i{width:7px;height:7px;border-radius:999px;display:inline-block}
  .fp-htip .rw b{font-weight:700;color:#0c0c0c}
  .fp-ptr{width:28px;height:28px;border-radius:999px;display:grid;place-items:center}
  .fp-ptr span{width:10px;height:10px;border-radius:999px;background:#ffffff;border:2.5px solid}
  /* 3. Event Calendars */
  .fp-ncal{width:340px;max-width:100%;border-top:2px solid #0c0c0c;padding-top:16px;display:grid;grid-template-columns:110px 1fr;gap:16px}
  .fp-ncal .ld .dw{font-size:14px;color:#0c0c0c}
  .fp-ncal .ld .dm{margin-top:4px;font-size:28px;font-weight:700;letter-spacing:-.02em;color:#0c0c0c}
  .fp-ncal .ls{display:flex;flex-direction:column}
  .fp-ncal .rw{display:flex;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid #ececec;font-size:14px}
  .fp-ncal .rw:last-child{border-bottom:0}
  .fp-ncal .rw span{color:#707070} .fp-ncal .rw b{font-weight:600;color:#0c0c0c}
  .fp-swp{display:inline-flex}
  .fp-swp button{width:32px;height:32px;display:grid;place-items:center;border:1px solid #e0e0e0;background:#ffffff;color:#0c0c0c;cursor:pointer;padding:0;transition:background .15s}
  .fp-swp button:first-child{border-radius:4px 0 0 4px;border-right:0}
  .fp-swp button:last-child{border-radius:0 4px 4px 0}
  .fp-swp button:hover:not(:disabled){background:#f6f6f7}
  .fp-swp button:disabled{color:#c5c5cc;cursor:default}
  /* 4. Plan Selection Cards */
  .fp-pl{width:248px;padding:22px 24px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff;cursor:pointer;transition:border-color .15s,background .15s}
  .fp-pl:hover{border-color:#0c0c0c}
  .fp-pl .t{font-size:16px;font-weight:700;color:#cc0c40}
  .fp-pl .s{margin-top:4px;font-size:13px;color:#8e8e93}
  .fp-pl .p{margin-top:26px;text-align:right;font-size:20px;font-weight:700;color:#0c0c0c}
  .fp-pl .p span{font-size:13px;font-weight:400;color:#8e8e93;margin-left:3px}
  .fp-pl .p s{font-size:14px;font-weight:400;color:#999999;margin-left:6px}
  .fp-sel{width:296px;max-width:100%;padding:22px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff;cursor:pointer;transition:border-color .15s,background .15s}
  .fp-sel:hover:not(.dis){border-color:#333333}
  .fp-sel.on{border-color:#0c0c0c;box-shadow:inset 0 0 0 .5px #0c0c0c}
  .fp-sel.dis{background:#f9f9fa;cursor:default}
  .fp-sel .hd{display:flex;align-items:center;justify-content:space-between;gap:8px}
  .fp-sel .hd b{font-size:17px;font-weight:700;color:#0c0c0c}
  .fp-sel .sub{margin-top:6px;font-size:14px;color:#707070}
  .fp-sel .sub.bl{color:#2172eb;font-weight:500}
  .fp-sel .ck{width:20px;height:20px;border-radius:4px;border:1px solid #d8d8d8;background:#ffffff;display:grid;place-items:center;color:#ffffff;flex:none}
  .fp-sel.on .ck{border-color:#333333;background:#333333}
  .fp-sel.dis .ck{border-color:#ececec;background:#f4f4f6}
  .fp-sel .us{font-size:13px;font-weight:600;color:#2172eb}
  .fp-sel .pr{margin-top:22px;display:flex;align-items:baseline;gap:6px;font-size:20px;font-weight:700;color:#0c0c0c}
  .fp-sel .pr s{font-size:14px;font-weight:400;color:#999999}
  .fp-sel .pr .u{font-size:13px;font-weight:400;color:#8e8e93}
  .fp-sel .pr .dc{font-size:19px;font-weight:700;color:#2172eb}
  .fp-sel .bt{margin-top:16px;width:100%;height:38px;border:0;border-radius:6px;background:#f2f2f4;font:inherit;font-size:14px;font-weight:500;color:#555555;cursor:pointer}
  .fp-sel:not(.dis) .bt:hover{background:#e8e8ec}
  .fp-sel.dis .hd b,.fp-sel.dis .sub,.fp-sel.dis .pr,.fp-sel.dis .pr .dc{color:#8e8e93}
  .fp-sel.dis .bt{background:#ececef;color:#8e8e93;cursor:default}
  /* 5. Billing Cards */
  .fp-cs{position:relative;width:440px;max-width:100%}
  .fp-cs .bx{width:100%;min-height:84px;padding:18px 22px;border:1px solid #0c0c0c;border-radius:8px;background:#ffffff;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;text-align:left;font:inherit}
  .fp-cs .bx.em{border-color:#e8e8e8;justify-content:center;color:#8e8e93;font-size:14px}
  .fp-cs .bx.em:hover{background:#f9f9fa}
  .fp-cs .bx b{display:block;font-size:16px;font-weight:600;color:#0c0c0c}
  .fp-cs .bx span{display:block;margin-top:4px;font-size:13px;color:#8e8e93}
  .fp-cs .dd{margin-top:6px;border:1px solid #e0e0e0;border-radius:8px;background:#ffffff;box-shadow:0 6px 18px rgba(0,0,0,.08);overflow:hidden}
  .fp-cs .dd[hidden]{display:none}
  .fp-cs .dd button{width:100%;padding:12px 18px;border:0;border-bottom:1px solid #f0f0f0;background:#ffffff;display:flex;justify-content:space-between;align-items:center;font:inherit;font-size:14px;color:#0c0c0c;cursor:pointer;text-align:left}
  .fp-cs .dd button:last-child{border-bottom:0}
  .fp-cs .dd button:hover{background:#f6f6f7}
  .fp-cs .dd button.on{color:#bf2b3a;font-weight:600;background:#fcf3f5}
  .fp-psa{width:620px;max-width:100%;display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:14px 16px;padding:16px 4px;border-bottom:1px solid #ececec}
  .fp-psa .it{display:flex;align-items:center;gap:8px;font-size:14px;color:#0c0c0c;white-space:nowrap}
  .fp-psa .ic{width:22px;height:22px;border-radius:4px;background:#c82745;color:#ffffff;display:grid;place-items:center;font-size:10px;font-weight:700;font-family:Georgia,serif;flex:none}
  .fp-pil{width:340px;max-width:100%;display:flex;align-items:center;justify-content:space-between;padding:8px 4px;font-size:15px}
  .fp-pil span{color:#707070} .fp-pil b{font-weight:600;color:#0c0c0c} .fp-pil.ac b{color:#2172eb}
  /* 6. Notices */
  .fp-bls{width:640px;max-width:100%;border-top:1px solid #e8e8e8}
  .fp-blp{display:flex;align-items:center;gap:20px;height:56px;padding:0 16px;border-bottom:1px solid #e8e8e8;font-size:14px;color:#0c0c0c;cursor:pointer;transition:background .15s}
  .fp-blp:not(.no):hover{background:#f6f6f7}
  .fp-blp .lb{flex:none;width:44px;font-weight:700}
  .fp-blp .ti{flex:1;min-width:0;display:flex;align-items:center;gap:6px}
  .fp-blp .ti span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .fp-blp .nw{flex:none;font-size:11px;font-weight:700;color:#e0485a}
  .fp-blp .dt{flex:none;color:#999999;font-size:14px}
  .fp-blp.no{color:#999999;cursor:default} .fp-blp.no svg{color:#cccccc}
  .fp-df{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 20px;border:1px solid #e4e4e7;border-radius:4px;background:#f9f9fa;font-size:14px;color:#0c0c0c;text-decoration:none;cursor:pointer;transition:background .15s,border-color .15s}
  .fp-df:hover,.fp-df.hv{background:#f2f2f5;border-color:#d0d0d5}
  .fp-df svg{color:#999999;flex:none} .fp-df em{font-style:normal;color:#999999;font-size:13px}
  .fp-cti{display:inline-flex;align-items:center;gap:10px;font-size:14px;color:#707070}
  .fp-cti .tp{font-weight:600;color:#cc0c40} .fp-cti .tp.gr{color:#707070;font-weight:500}
  .fp-cti i{width:1px;height:12px;background:#e0e0e0;display:inline-block}
  .fp-cti a{color:#2172eb;text-decoration:none;font-weight:500} .fp-cti a:hover{text-decoration:underline}
  /* 7. Banners */
  .fp-bn{width:100%;min-width:640px;height:48px;padding:0 28px;display:flex;align-items:center;justify-content:center;position:relative;font-size:14px;border-radius:4px}
  .fp-bn.wine{background:#bf2645;color:#ffffff} .fp-bn.black{background:#2d2d2d;color:#ffffff} .fp-bn.gray{background:#f2f2f4;color:#0c0c0c}
  .fp-bn .mid{display:flex;align-items:center;gap:12px}
  .fp-bn .mid b{font-weight:700} .fp-bn.gray .mid b{color:#cc0c40}
  .fp-bn .mid i{width:1px;height:12px;background:currentColor;opacity:.35;display:inline-block}
  .fp-bn .rt{position:absolute;right:24px;display:flex;align-items:center;gap:12px;font-size:13px}
  .fp-bn .rt button{border:0;background:none;color:inherit;font:inherit;cursor:pointer;opacity:.88;display:inline-flex;align-items:center}
  .fp-bn .rt button:hover{opacity:1;text-decoration:underline}
  .fp-bn-re{padding:8px 14px;border:1px dashed #d4d4d8;border-radius:6px;background:#fafafa;font-size:13px;color:#707070;cursor:pointer}
  .fp-lbc{display:inline-flex;align-items:center;gap:12px;font-size:14px;color:#0c0c0c;cursor:pointer}
  .fp-lbc b{font-weight:700} .fp-lbc i{width:1px;height:12px;background:#d8d8d8;display:inline-block}
  .fp-lbc:hover span,.fp-lbc.hv span{text-decoration:underline;text-underline-offset:3px}
  /* 8. Screen Component Parts */
  .fp-cta{width:460px;max-width:100%;padding-bottom:18px;border-bottom:1px solid #e8e8e8}
  .fp-cta h4{margin:0;font-size:22px;font-weight:700;color:#0c0c0c;letter-spacing:-.02em}
  .fp-cta .mt{margin-top:12px}
  .fp-csum{width:640px;max-width:100%}
  .fp-csum b{display:block;font-size:15px;font-weight:700;color:#0c0c0c}
  .fp-csum ul{margin:10px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;font-size:14px;color:#707070;line-height:1.5}
  .fp-ssc{width:280px;padding:18px 20px;border-radius:8px;background:#f9f9fa}
  .fp-ssc .t{display:flex;align-items:center;gap:8px;font-size:14px;color:#707070}
  .fp-ssc .t i.dv{width:1px;height:11px;background:#dcdce0;display:inline-block}
  .fp-ssc .t .sb{color:#8e8e93}
  .fp-ssc .t .inf{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:999px;border:1.2px solid #8e8e93;color:#8e8e93;font-size:11px;font-style:normal;cursor:help;position:relative}
  .fp-ssc .v{margin-top:12px;font-size:20px;font-weight:700;color:#0c0c0c}
  .fp-chg{width:300px;padding:16px 20px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff;display:flex;align-items:center;justify-content:space-between;cursor:pointer;transition:background .15s}
  .fp-chg:hover{background:#f6f6f7}
  .fp-chg .l{display:flex;align-items:center;gap:10px;font-size:15px;color:#0c0c0c}
  .fp-chg b{font-size:20px;font-weight:700;color:#0c0c0c}
  /* Screen States: search-none live */
  .fp-sno{width:380px;max-width:100%;padding:28px 20px;border:1px solid #e8e8e8;border-radius:8px;background:#ffffff;box-shadow:0 4px 16px rgba(0,0,0,.08);text-align:center}
  .fp-sno b{display:block;font-size:15px;font-weight:600;color:#0c0c0c}
  .fp-sno p{margin:6px 0 0;font-size:13px;color:#8e8e93}
  `;
  const st = document.createElement('style'); st.id = 'fn-live-patterns-css'; st.textContent = css; document.head.appendChild(st);

  const TRI_UP = '<svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true"><path d="M5 0l5 7H0z" fill="#ef2b2a"/></svg>';
  const CHEV_R = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEV_L = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEV_U = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 10l4-4 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEV_D = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHK = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.2 6.2 4.8 8.8 9.8 3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CLIP = '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M15.2 8.4 9 14.6a4 4 0 0 1-5.7-5.7l6.3-6.2a2.7 2.7 0 0 1 3.8 3.8L7.1 12.7a1.3 1.3 0 0 1-1.9-1.9L11 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const XIC = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  // ── 1. Main Home ──
  const consensusCard = hv => `<div class="fp fp-con${hv ? ' hv' : ''}"><div class="lg">I=I</div><div class="nm">피앤케이피부임상연구센터</div><div class="pr fp-num"><span>99,000</span>${TRI_UP}</div><div class="dt fp-num">04.08</div><div class="au">김석한 코리아에셋투자증권</div></div>`;
  const ownerCard = hv => `<div class="fp fp-own${hv ? ' hv' : ''}"><div class="top"><b>베어링자산운용</b><span class="fp-num">24.12.05 변동</span></div><div class="bot"><span class="st"><i>Hansol</i>한솔케미칼</span><span class="vl fp-num"><span class="lb">지분율</span><b>5.56%</b><span class="up">${TRI_UP}0.12</span></span></div></div>`;
  const REC_ITEMS = [
    ['SK', '#e31b23', 'SK하이닉스', '502,000원', '+12.43%', 'up', '코스피 전기·전자 | WI26 반도체'],
    ['HPSP', '#1b65b2', 'HPSP', '32,150원', '0.00%', 'fl', '코스피 의료·정밀기기 | WI26 화장품,의류'],
    ['H', '#003876', '현대제철', '287,000원', '-0.18%', 'dn', '코스피 철강금속 | WI26 철강'],
    ['SK', '#e31b23', 'SK하이닉스', '502,000원', '+12.43%', 'up', '코스피 전기·전자 | WI26 반도체'],
  ];
  const recommendArea = () => `<div class="fp fp-rec" data-fprec><div class="hd"><b>다른 사람들이 관심있는</b><span>전일종가 기준</span></div><div class="ls">${REC_ITEMS.map(([ab, bg, nm, pr, ch, cls, sc], i) => `<div class="it" data-fprec-it="${i}"><div class="t"><span class="av" style="background:${bg}">${ab}</span><div style="min-width:0"><div class="nm">${nm}</div><div class="px fp-num"><span>${pr}</span><span class="${cls}">${ch}</span></div></div></div><div class="sc">${sc}</div></div>`).join('')}</div></div>`;
  const homeReport = (st, bd) => `<div class="fp fp-rep${st === 'hover' ? ' hv' : st === 'read' ? ' rd' : ''}${bd ? ' bd' : ''}" data-fprep role="button" tabindex="0" title="클릭하면 읽음 상태가 전환됩니다"><span class="ti">한미반도체-어디까지 봐야해요?</span><span class="dt fp-num">03.25</span></div>`;
  const myPortfolio = st => `<div class="fp fp-pf"><span class="l">내 관심 종목${st === 'used-update' ? '<span class="nw">NEW</span>' : ''}</span><span class="r fp-num">${st === 'none' ? '<span class="no">사용 안함</span>' : '<b>16</b>'}${CHEV_R}</span></div>`;

  EXT['fn-p-consensus-card'] = {
    kinds: { hover: true, toggle: false },
    one: () => consensusCard(false),
    matrix: () => grid('state', ['default', 'hover'], [['consensus-card', [consensusCard(false), consensusCard(true)]]], { minCol: 260 }),
  };
  EXT['fn-p-owner-card'] = {
    kinds: { hover: true, toggle: false },
    one: () => ownerCard(false),
    matrix: () => grid('state', ['default', 'hover'], [['owner-card', [ownerCard(false), ownerCard(true)]]], { wide: true, minCol: 420 }),
  };
  EXT['fn-p-recommend-area'] = {
    kinds: { hover: true, toggle: true },
    one: () => recommendArea(),
    matrix: () => grid('종류', ['모습 (카드에 마우스를 올리거나 클릭해 보세요)'], [['recommend-area', [recommendArea()]]], { wide: true, minW: 780 }),
  };
  EXT['fn-p-home-report'] = {
    kinds: { hover: true, toggle: true },
    one: () => homeReport('default', true),
    matrix: () => grid('state \\ border', ['true', 'false'], [
      ['default', [homeReport('default', true), homeReport('default', false)]],
      ['hover', [homeReport('hover', true), homeReport('hover', false)]],
      ['read', [homeReport('read', true), homeReport('read', false)]],
    ], { minCol: 320 }),
  };
  EXT['fn-p-my-portfolio'] = {
    kinds: { hover: true, toggle: false },
    one: () => myPortfolio('used-update'),
    matrix: () => grid('state', ['모습'], [
      ['none', [myPortfolio('none')]],
      ['used', [myPortfolio('used')]],
      ['used-update', [myPortfolio('used-update')]],
    ], { minCol: 340 }),
  };

  // ── 2. Charts (5 실제 SVG 인터랙티브 차트 + 3 부속 요소) ──
  function chartLine() {
    const W = 760, H = 220, L = 24, R = 684, T = 20, B = 184;
    const pts = [['23.06', 60000], ['23.07', 58000], ['23.09', 68000], ['23.11', 64000], ['23.12', 98000], ['24.02', 85000], ['24.04', 96000], ['24.05', 110000], ['24.06', 104000]];
    const xs = i => L + i * ((R - L) / (pts.length + 1));
    const ys = v => B - ((v - 30000) / 110000) * (B - T);
    const poly = pts.map(([, v], i) => `${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(' ');
    const gridLines = [60000, 100000, 140000].map(v => `<line class="gl" x1="${L}" x2="${R + 10}" y1="${ys(v)}" y2="${ys(v)}"/><text class="ax" x="${R + 18}" y="${ys(v) + 4}">${v.toLocaleString()}</text>`).join('');
    const xTicks = [0, 2, 4, 6, 8].map(i => `<text class="axb" x="${xs(i)}" y="${H - 12}" text-anchor="middle">${pts[i][0]}</text>`).join('');
    const dots = pts.map(([d, v], i) => {
      const cx = xs(i), cy = ys(v), tip = encodeURIComponent(JSON.stringify({ d: '20' + d + '.31', rows: [['#df5966', '목표주가', v.toLocaleString() + '원']] }));
      return `<g class="hit" data-fptip="${tip}"><circle cx="${cx}" cy="${cy}" r="14" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="10" fill="#df5966" fill-opacity=".16" class="fp-glow" style="opacity:${i === 4 ? 1 : 0}"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="#ffffff" stroke="#df5966" stroke-width="2.5"/></g>`;
    }).join('');
    const lx = xs(8), ly = ys(104000);
    const badges = `<line x1="${lx}" x2="${lx + 42}" y1="${ly}" y2="${ly}" stroke="#df5966" stroke-dasharray="3 3" stroke-width="1.5"/>
      <rect x="${lx + 42}" y="${ly - 42}" width="84" height="22" rx="4" fill="#3a3a3d"/><text x="${lx + 84}" y="${ly - 27}" text-anchor="middle" fill="#fff" font-size="11">최고 120,000원</text>
      <rect x="${lx + 42}" y="${ly - 11}" width="102" height="22" rx="4" fill="#df5966"/><text x="${lx + 93}" y="${ly + 4}" text-anchor="middle" fill="#fff" font-size="11">컨센서스 104,000원</text>
      <rect x="${lx + 42}" y="${ly + 20}" width="84" height="22" rx="4" fill="#8b92a8"/><text x="${lx + 84}" y="${ly + 35}" text-anchor="middle" fill="#fff" font-size="11">최저 31,000원</text>`;
    return `<div class="fp fp-ch wide" data-fpch><svg viewBox="0 0 ${W} ${H}">${gridLines}<line x1="${L}" x2="${R + 10}" y1="${B}" y2="${B}" stroke="#333333" stroke-width="1"/>${xTicks}<polyline fill="none" stroke="#df5966" stroke-width="2.2" points="${poly}"/>${badges}${dots}</svg><div class="ftip" hidden></div></div>`;
  }

  function chartMultiLine() {
    const W = 580, H = 260, L = 64, R = 556, T = 18, B = 220;
    const ms = ['23.11', '23.12', '24.01', '24.02', '24.03', '24.04', '24.05', '24.06', '24.07', '24.08', '24.09'];
    const mx = [920, 920, 880, 880, 876, 988, 968, 978, 968, 924, 924];
    const cn = [816, 814, 792, 790, 802, 810, 822, 836, 832, 816, 812];
    const mn = [728, 740, 720, 706, 724, 718, 738, 762, 780, 748, 748];
    const xs = i => L + i * ((R - L) / (ms.length - 1));
    const ys = v => B - ((v - 650) / 400) * (B - T);
    const gl = [650, 700, 750, 800, 850, 900, 950, 1000, 1050].map(v => `<line class="gl" x1="${L}" x2="${R}" y1="${ys(v)}" y2="${ys(v)}"/><text class="ax" x="${L - 10}" y="${ys(v) + 4}" text-anchor="end">${(v * 1000).toLocaleString()}</text>`).join('');
    const xt = [0, 2, 4, 6, 8, 10].map(i => `<text class="axb" x="${xs(i)}" y="${H - 12}" text-anchor="middle">${ms[i]}</text>`).join('');
    const line = (arr, col) => `<polyline fill="none" stroke="${col}" stroke-width="2.2" points="${arr.map((v, i) => `${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(' ')}"/>`;
    const hits = ms.map((m, i) => {
      const cx = xs(i), tip = encodeURIComponent(JSON.stringify({ d: m, rows: [['#df5966', '컨센서스', (cn[i] * 1000).toLocaleString() + '억원'], ['#555555', '최대', (mx[i] * 1000).toLocaleString() + '억원'], ['#c5c7d2', '최소', (mn[i] * 1000).toLocaleString() + '억원']] }));
      return `<g class="hit" data-fptip="${tip}"><rect x="${cx - 20}" y="${T}" width="40" height="${B - T}" fill="transparent"/><circle cx="${cx}" cy="${ys(mx[i])}" r="4" fill="#fff" stroke="#555555" stroke-width="2"/><circle cx="${cx}" cy="${ys(cn[i])}" r="4" fill="#fff" stroke="#df5966" stroke-width="2"/><circle cx="${cx}" cy="${ys(mn[i])}" r="4" fill="#fff" stroke="#c5c7d2" stroke-width="2"/></g>`;
    }).join('');
    return `<div class="fp fp-ch" data-fpch><svg viewBox="0 0 ${W} ${H}">${gl}${xt}${line(mx, '#555555')}${line(cn, '#df5966')}${line(mn, '#c5c7d2')}${hits}</svg><div class="lg"><span><i style="background:#df5966"></i>컨센서스</span><span><i style="background:#555555"></i>최대</span><span><i style="background:#c5c7d2"></i>최소</span></div><div class="ftip" hidden></div></div>`;
  }

  function chartRangeDot() {
    const W = 720, H = 240, L = 36, R = 684, T = 20, B = 176;
    const rows = [
      ['23.06', 32, 86, 52, 46, '+3.8%'], ['23.09', 30, 84, 66, 56, '+3.8%'], ['23.12', 28, 92, 74, 66, '+3.8%'],
      ['24.03', 34, 82, 56, 62, '-2.3%'], ['24.06', 28, 76, 54, null, ''], ['24.09', 38, 78, 62, null, ''], ['24.12', 42, 84, 72, null, ''],
    ];
    const xs = i => L + (i + 0.5) * ((R - L) / rows.length);
    const ys = v => B - (v / 100) * (B - T);
    const gl = [20, 40, 60, 80, 100].map(v => `<line class="gl" x1="${L}" x2="${R}" y1="${ys(v)}" y2="${ys(v)}"/>`).join('');
    const items = rows.map(([m, lo, hi, cn, ac, gap], i) => {
      const cx = xs(i), tipRows = [['#3f445c', '컨센서스', (cn * 11200).toLocaleString() + '억원']];
      if (ac !== null) tipRows.push(['#b7bac9', '실적', (ac * 11200).toLocaleString() + '억원']);
      const tip = encodeURIComponent(JSON.stringify({ d: '20' + m, rows: tipRows }));
      const gCol = gap.startsWith('+') ? '#ef2b2a' : '#2172eb';
      return `<g class="hit" data-fptip="${tip}"><rect x="${cx - 32}" y="${T}" width="64" height="${B - T}" fill="transparent"/>
        <rect x="${cx - 8}" y="${ys(hi)}" width="16" height="${ys(lo) - ys(hi)}" rx="8" fill="#e6e7ec"/>
        ${ac !== null ? `<circle cx="${cx}" cy="${ys(ac)}" r="8" fill="#b7bac9"/>` : ''}
        <circle cx="${cx}" cy="${ys(cn)}" r="8" fill="#3f445c"/>
        <text class="axb" x="${cx}" y="${B + 20}" text-anchor="middle">${m}</text>
        ${gap ? `<text x="${cx}" y="${B + 38}" text-anchor="middle" font-size="11" fill="#707070">괴리율 <tspan fill="${gCol}">${gap}</tspan></text>` : ''}
      </g>`;
    }).join('');
    return `<div class="fp fp-ch wide" data-fpch><svg viewBox="0 0 ${W} ${H}">${gl}${items}</svg><div class="lg"><span><i class="rd" style="background:#3f445c"></i>컨센서스</span><span><i class="rd" style="background:#b7bac9"></i>실적</span><span><i class="rd" style="background:#e6e7ec"></i>컨센서스 범위</span></div><div class="ftip" hidden></div></div>`;
  }

  function chartDistBar() {
    const W = 580, H = 270, L = 40, R = 556, T = 18, B = 224;
    const cols = [
      ['695,266', '(-4σ)', [0, 0]], ['753,178', '(-2σ)', [0, 5]], ['811,090', '(con)', [12, 10]],
      ['869,090', '(2σ)', [1, 1]], ['926,914', '(4σ)', [1, 0]],
    ];
    const SHADES = ['#e8e9ee', '#dcdee6', '#ced1dc', '#bfc3d0', '#afb4c4', '#9ea4b7', '#8d93a9', '#7b829b', '#69708c', '#575f7d', '#444c6b', '#2b334f'];
    const gl = [0, 2, 4, 6, 8, 10, 12].map(v => { const y = B - (v / 12) * (B - T); return `<line class="gl" x1="${L}" x2="${R}" y1="${y}" y2="${y}"/><text class="ax" x="${L - 10}" y="${y + 4}" text-anchor="end">${v}</text>`; }).join('');
    const gw = (R - L) / cols.length, bh = (B - T) / 12;
    const bars = cols.map(([val, sg, pair], gi) => {
      const gx = L + gi * gw + gw / 2;
      const bHtml = pair.map((cnt, bi) => {
        const bx = gx + (bi === 0 ? -29 : 3);
        let s = '';
        for (let k = 0; k < cnt; k++) {
          const by = B - (k + 1) * bh;
          const tip = encodeURIComponent(JSON.stringify({ d: `하나증권(이준호) · ${sg}`, rows: [[SHADES[k], '매출액', (20154 + k * 420).toLocaleString() + '억원']] }));
          s += `<rect class="hit" data-fptip="${tip}" x="${bx}" y="${by + 1}" width="26" height="${bh - 2}" fill="${SHADES[k]}"/>`;
        }
        return s;
      }).join('');
      return `${bHtml}<text class="axb" x="${gx}" y="${B + 18}" text-anchor="middle">${val}</text><text class="ax" x="${gx}" y="${B + 33}" text-anchor="middle">${sg}</text>`;
    }).join('');
    return `<div class="fp fp-ch" data-fpch><svg viewBox="0 0 ${W} ${H}">${gl}${bars}</svg><div class="ftip" hidden></div></div>`;
  }

  const OWN_DATA = [
    ['최대주주등(본인+특별관계자)', 38.50, '#df5966'], ['10%이상주주(본인+특별관계자)', 22.58, '#f0949c'],
    ['5%이상주주(본인+특별관계자)', 12.80, '#f9d5d8'], ['임원(5%미만, 임원인 자)', 1.24, '#ececef'],
    ['우리사주', 5.84, '#c2c5d3'], ['자사주', 0.14, '#8b91a8'],
    ['자사주(신탁)', 10.84, '#565c78'], ['공시제외주주', 0.14, '#242b47'],
  ];
  function chartStackedBar() {
    const tot = OWN_DATA.reduce((a, x) => a + x[1], 0);
    return `<div class="fp fp-stk" data-fpstk>
      <div class="bar">${OWN_DATA.map(([nm, v, c], i) => `<span class="seg" data-fpseg="${i}" style="width:${(v / tot * 100).toFixed(2)}%;background:${c}" title="${nm} ${v.toFixed(2)}%"></span>`).join('')}</div>
      <div class="leg">${OWN_DATA.map(([nm, v, c], i) => `<div class="li" data-fpseg="${i}"><span class="l"><i style="background:${c}"></i><span>${nm}</span></span><b>${v.toFixed(2)}%</b></div>`).join('')}</div>
    </div>`;
  }

  const dotLegend = t => {
    const m = { black: ['#2d2d2d', '실적'], grey: ['#a6a6ac', '컨센서스'], 'light-grey': ['#e6e6ea', '컨센서스 범위'] }[t];
    return `<span class="fp fp-dl"><i style="background:${m[0]}"></i><span>${m[1]}</span></span>`;
  };
  const hoverTooltip = (type, count) => {
    if (type === 'info') return `<div class="fp fp-htip"><div style="font-weight:600;color:#0c0c0c;margin-bottom:8px">하나증권(이준호)</div><div class="rw"><span style="color:#8e8e93">매출액</span><b class="fp-num">20,154억원</b></div></div>`;
    const rows = count === '01' ? [['#df5966', '목표주가', '1,083,000원']]
      : count === '02' ? [['#3f445c', '실적', '719,156억원'], ['#b7bac9', '컨센서스', '832,000억원']]
      : [['#df5966', '컨센서스', '719,156억원'], ['#555555', '최대', '832,000억원'], ['#c5c7d2', '최소', '724,000억원']];
    const dt = count === '01' ? '2023.12.31' : count === '02' ? '2023.12' : '24.03';
    return `<div class="fp fp-htip"><div class="d fp-num">${dt}</div>${rows.map(([c, k, v]) => `<div class="rw"><span class="k"><i style="background:${c}"></i>${k}</span><b class="fp-num">${v}</b></div>`).join('')}</div>`;
  };
  const pointer = col => {
    const m = { rose: ['#df5966', 'rgba(223,89,102,.18)'], grey: ['#4a4a4d', 'rgba(74,74,77,.14)'], 'purple-blue': ['#c5c7d2', 'rgba(197,199,210,.25)'] }[col];
    return `<span class="fp-ptr" style="background:${m[1]}"><span style="border-color:${m[0]}"></span></span>`;
  };

  EXT['fn-p-chart-line'] = { kinds: { hover: true, toggle: false }, one: () => chartLine(), matrix: () => grid('종류', ['모습 (지점에 마우스를 올려 보세요)'], [['chart-line', [chartLine()]]], { wide: true, minW: 720 }) };
  EXT['fn-p-chart-multi-line'] = { kinds: { hover: true, toggle: false }, one: () => chartMultiLine(), matrix: () => grid('종류', ['모습 (시점에 마우스를 올려 보세요)'], [['chart-multi-line', [chartMultiLine()]]], { wide: true, minW: 640 }) };
  EXT['fn-p-chart-range-dot'] = { kinds: { hover: true, toggle: false }, one: () => chartRangeDot(), matrix: () => grid('종류', ['모습 (분기에 마우스를 올려 보세요)'], [['chart-range-dot', [chartRangeDot()]]], { wide: true, minW: 720 }) };
  EXT['fn-p-chart-dist-bar'] = { kinds: { hover: true, toggle: false }, one: () => chartDistBar(), matrix: () => grid('종류', ['모습 (막대에 마우스를 올려 보세요)'], [['chart-dist-bar', [chartDistBar()]]], { wide: true, minW: 640 }) };
  EXT['fn-p-chart-stacked-bar'] = { kinds: { hover: true, toggle: false }, one: () => chartStackedBar(), matrix: () => grid('종류', ['모습 (막대 또는 범례에 마우스를 올려 보세요)'], [['chart-stacked-bar', [chartStackedBar()]]], { wide: true, minW: 720 }) };
  EXT['fn-p-dot-legend'] = { kinds: { hover: false, toggle: false }, one: () => dotLegend('black'), matrix: () => grid('type', ['모습'], [['black', [dotLegend('black')]], ['grey', [dotLegend('grey')]], ['light-grey', [dotLegend('light-grey')]]], { minCol: 240 }) };
  EXT['fn-p-hover-tooltip-md'] = {
    kinds: { hover: false, toggle: false },
    one: () => hoverTooltip('graph', '02'),
    matrix: () => grid('type · count', ['모습'], [
      ['graph · 01', [hoverTooltip('graph', '01')]],
      ['graph · 02', [hoverTooltip('graph', '02')]],
      ['graph · 03', [hoverTooltip('graph', '03')]],
      ['info', [hoverTooltip('info')]],
    ], { minCol: 260 }),
  };
  EXT['fn-p-pointer'] = { kinds: { hover: false, toggle: false }, one: () => pointer('rose'), matrix: () => grid('color', ['모습'], [['rose', [pointer('rose')]], ['grey', [pointer('grey')]], ['purple-blue', [pointer('purple-blue')]]], { minCol: 200 }) };

  // ── 3. Event Calendars ──
  const CAL_DAYS = [
    ['어제 (수)', '12.11', [18, 2, 1, 6, 1]],
    ['오늘 (목)', '12.12', [22, 1, 2, 4, 0]],
    ['내일 (금)', '12.13', [15, 3, 0, 5, 2]],
  ];
  const CAL_CATS = ['경제', '잠정실적', 'IPO', '이벤트', 'IR'];
  const naviCal = (idx = 1) => {
    const [dw, dm, cnts] = CAL_DAYS[idx];
    return `<div class="fp fp-ncal"><div class="ld"><div class="dw">${dw}</div><div class="dm fp-num">${dm}</div></div><div class="ls">${CAL_CATS.map((c, i) => `<div class="rw"><span>${c}</span><b class="fp-num">${cnts[i]}개</b></div>`).join('')}</div></div>`;
  };
  const swiperSet = (lDis = true, rDis = false, interactive = false) => `<span class="fp-swp"${interactive ? ' data-fpswp' : ''}><button type="button" data-dir="-1" aria-label="이전"${lDis ? ' disabled' : ''}>${CHEV_L}</button><button type="button" data-dir="1" aria-label="다음"${rDis ? ' disabled' : ''}>${CHEV_R}</button></span>`;

  EXT['fn-p-navi-calendar'] = {
    kinds: { hover: false, toggle: true },
    one: () => naviCal(1),
    matrix: () => grid('종류', ['모습'], [['navi-calendar', [naviCal(1)]]], { minCol: 380 }),
    demo: () => `<div class="fp" data-fpcal-demo="1" style="display:flex;flex-direction:column;gap:14px;align-items:flex-start"><div style="display:flex;align-items:center;gap:12px">${swiperSet(false, false, true)}<span style="font-size:13px;color:#707070">화살표로 날짜를 넘겨 보세요</span></div><div data-fpcal-body>${naviCal(1)}</div></div>`,
    demoNote: '이동 단추(swiper-set)를 클릭하면 어제 · 오늘 · 내일 일정 요약이 전환됩니다.',
  };
  EXT['fn-p-swiper-set'] = {
    kinds: { hover: true, toggle: false },
    one: () => swiperSet(true, false),
    matrix: () => grid('상태', ['모습'], [['이전 비활성 · 다음 활성', [swiperSet(true, false)]], ['양쪽 활성', [swiperSet(false, false)]]], { minCol: 260 }),
  };

  // ── 4. Plan Selection Cards ──
  const planCard = t => t === 'subscribe'
    ? `<div class="fp fp-pl"><div class="t">월간 이용권</div><div class="s">매월 정기 결제</div><div class="p fp-num">330,000원<span>/연</span></div></div>`
    : `<div class="fp fp-pl"><div class="t">1일 이용권</div><div class="s">1회 결제</div><div class="p fp-num">19,800원<s>33,000</s></div></div>`;
  const serviceSelCard = (st, name = 'FnResearch', sub = '국내 최대 리서치 플랫폼', price = '330,000원') => {
    const on = st === 'selected', dis = st === 'not-used' || st === 'using';
    return `<div class="fp fp-sel${on ? ' on' : ''}${dis ? ' dis' : ''}"${dis ? '' : ' data-fpsel role="button" tabindex="0" aria-pressed="' + on + '"'}><div class="hd"><b>${name}</b>${st === 'using' ? '<span class="us">이용 중</span>' : `<span class="ck">${on ? CHK : ''}</span>`}</div><div class="sub">${sub}</div><div class="pr fp-num"><span>${price}</span><span class="u">/월</span></div><button type="button" class="bt" tabindex="-1">자세히 보기</button></div>`;
  };
  const daySelCard = (st, name = '프리미엄 올패스', sub = '리포트 50건 열람', orig = '140,000원', price = '98,000원', dc = '30%') => {
    const on = st === 'selected', dis = st === 'not-used' || st === 'using';
    return `<div class="fp fp-sel${on ? ' on' : ''}${dis ? ' dis' : ''}"${dis ? '' : ' data-fpsel role="button" tabindex="0" aria-pressed="' + on + '"'}><div class="hd"><b>${name}</b>${st === 'using' ? '<span class="us">이용 중</span>' : `<span class="ck">${on ? CHK : ''}</span>`}</div><div class="sub bl">${sub}</div><div class="pr fp-num"><s>${orig}</s><span>${price}</span><span class="dc">${dc}</span></div><button type="button" class="bt" tabindex="-1">자세히 보기</button></div>`;
  };

  EXT['fn-p-service-plan-card'] = {
    kinds: { hover: true, toggle: false },
    one: () => planCard('subscribe'),
    matrix: () => grid('type', ['모습'], [['subscribe', [planCard('subscribe')]], ['day', [planCard('day')]]], { minCol: 280 }),
  };
  EXT['fn-p-service-select-card'] = {
    kinds: { hover: true, toggle: true },
    one: () => serviceSelCard('selected'),
    matrix: () => grid('card-state \\ state', ['unselected', 'selected', 'not-used', 'using'], [
      ['default', [serviceSelCard('unselected'), serviceSelCard('selected'), null, null]],
      ['disabled', [null, null, serviceSelCard('not-used'), serviceSelCard('using')]],
    ], { minCol: 300, maxMinW: 960 }),
    demo: () => `<div style="display:flex;flex-wrap:wrap;gap:16px">${serviceSelCard('selected', 'FnResearch', '국내 최대 리서치 플랫폼', '330,000원')}${serviceSelCard('unselected', 'FnConsensus', '실적 추정 · 컨센서스 데이터', '220,000원')}${serviceSelCard('using', 'FnOwnership', '주주 · 지분 변동 분석', '165,000원')}</div>`,
    demoNote: '이용 가능한 카드를 클릭하면 선택 상태와 체크 표시가 전환됩니다.',
  };
  EXT['fn-p-day-select-card'] = {
    kinds: { hover: true, toggle: true },
    one: () => daySelCard('selected'),
    matrix: () => grid('card-state \\ state', ['unselected', 'selected', 'not-used', 'using'], [
      ['default', [daySelCard('unselected'), daySelCard('selected'), null, null]],
      ['disabled', [null, null, daySelCard('not-used'), daySelCard('using')]],
    ], { minCol: 300, maxMinW: 960 }),
    demo: () => `<div style="display:flex;flex-wrap:wrap;gap:16px">${daySelCard('unselected', '스탠다드 패스', '리포트 20건 열람', '66,000원', '49,000원', '25%')}${daySelCard('selected', '프리미엄 올패스', '리포트 50건 열람', '140,000원', '98,000원', '30%')}</div>`,
    demoNote: '기간권 카드를 클릭해 선택 상태를 전환해 보세요.',
  };

  // ── 5. Billing Cards ──
  const cardSelect = st => {
    if (st === 'none') return `<div class="fp fp-cs"><button type="button" class="bx em">카드를 등록해 주세요.</button></div>`;
    if (st === 'single') return `<div class="fp fp-cs"><div class="bx" style="cursor:default"><div><b>현대카드 091*</b><span>법인 · 신용</span></div></div></div>`;
    return `<div class="fp fp-cs" data-fpcs><button type="button" class="bx" data-fpcs-btn aria-expanded="false"><div><b data-fpcs-nm>현대카드 091*</b><span data-fpcs-tp>법인 · 신용</span></div>${CHEV_D}</button><div class="dd" hidden><button type="button" class="on" data-fpcs-opt="현대카드 091*|법인 · 신용"><span>현대카드 091*</span><small style="color:#8e8e93">법인 · 신용</small></button><button type="button" data-fpcs-opt="신한카드 482*|법인 · 체크"><span>신한카드 482*</span><small style="color:#8e8e93">법인 · 체크</small></button><button type="button" data-fpcs-opt="삼성카드 119*|개인 · 신용"><span>삼성카드 119*</span><small style="color:#8e8e93">개인 · 신용</small></button></div></div>`;
  };
  const SVCS = ['FnResearch', 'FnConsensus', 'FnOwnership', 'FnDB Navigator', 'FnScreener', 'FnMezzanine', 'FnEMIS'];
  const paidService = cnt => {
    const n = cnt === 'all' ? 7 : +cnt;
    return `<div class="fp fp-psa">${SVCS.slice(0, n).map(s => `<span class="it"><span class="ic">FR</span><span>${s}</span></span>`).join('')}</div>`;
  };
  const payRow = t => `<div class="fp fp-pil${t === 'accent' ? ' ac' : ''}"><span>결제 상품</span><b>월간 이용권</b></div>`;

  EXT['fn-p-card-select'] = {
    kinds: { hover: true, toggle: true },
    one: () => cardSelect('multiple'),
    matrix: () => grid('state', ['모습 (multiple은 클릭하여 카드 변경)'], [
      ['multiple', [cardSelect('multiple')]],
      ['single', [cardSelect('single')]],
      ['none', [cardSelect('none')]],
    ], { wide: true, minCol: 440 }),
  };
  EXT['fn-p-paid-service-area'] = {
    kinds: { hover: false, toggle: false },
    one: () => paidService('all'),
    matrix: () => grid('count', ['모습'], [
      ['all (7)', [paidService('all')]],
      ['5', [paidService('5')]],
      ['4', [paidService('4')]],
      ['1', [paidService('1')]],
    ], { wide: true, minCol: 540 }),
  };
  EXT['fn-p-payment-info-list'] = {
    kinds: { hover: false, toggle: false },
    one: () => payRow('default'),
    matrix: () => grid('type', ['모습'], [['default', [payRow('default')]], ['accent', [payRow('accent')]]], { minCol: 360 }),
  };

  // ── 6. Notices ──
  const boardRow = type => {
    const isNext = type.startsWith('next'), isNone = type.endsWith('none');
    return `<div class="fp fp-blp${isNone ? ' no' : ''}">${isNext ? CHEV_U : CHEV_D}<span class="lb">${isNext ? '다음글' : '이전글'}</span><span class="ti"><span>${isNone ? (isNext ? '다음글이 없습니다.' : '이전글이 없습니다.') : '[우리은행] 우리은행 신용리스크관리부 전문직 채용공고'}</span>${!isNone && isNext ? '<span class="nw">NEW</span>' : ''}</span>${isNone ? '' : '<span class="dt fp-num">2024.08.20</span>'}</div>`;
  };
  const boardSet = () => `<div class="fp fp-bls">${boardRow('next')}${boardRow('prev')}</div>`;
  const downloadFile = hv => `<a href="#" onclick="return false" class="fp fp-df${hv ? ' hv' : ''}">${CLIP}<span>2024_국민연금_지원_공고_안내문.pdf</span><em class="fp-num">987.7 KB</em></a>`;
  const titleInfo = t => {
    if (t === 'only-date') return `<span class="fp fp-cti fp-num">2024.01.02</span>`;
    if (t === 'with-type') return `<span class="fp fp-cti fp-num"><span class="tp">업데이트</span><i></i><span>2024.01.02</span></span>`;
    if (t === 'with-d-day') return `<span class="fp fp-cti fp-num"><span class="tp">채용 중</span><span>2024.01.02~2024.05.12</span><i></i><a href="#" onclick="return false">홈페이지 바로가기</a></span>`;
    if (t === 'used') return `<span class="fp fp-cti fp-num"><span class="tp">사용중</span><span>2024.01.02~2024.02.02</span><i></i><span>2024.01.02</span></span>`;
    return `<span class="fp fp-cti fp-num"><span class="tp gr">미사용</span><span>2024.01.02~2024.02.02</span><i></i><span>2024.01.02</span></span>`;
  };

  EXT['fn-p-board-list-set'] = { kinds: { hover: true, toggle: false }, one: () => boardSet(), matrix: () => grid('종류', ['모습'], [['board-list-set', [boardSet()]]], { wide: true, minW: 640 }) };
  EXT['fn-p-board-list-prevnext'] = {
    kinds: { hover: true, toggle: false },
    one: () => `<div class="fp fp-bls">${boardRow('next')}</div>`,
    matrix: () => grid('type', ['모습'], [
      ['next', [`<div class="fp fp-bls">${boardRow('next')}</div>`]],
      ['next-none', [`<div class="fp fp-bls">${boardRow('next-none')}</div>`]],
      ['prev', [`<div class="fp fp-bls">${boardRow('prev')}</div>`]],
      ['prev-none', [`<div class="fp fp-bls">${boardRow('prev-none')}</div>`]],
    ], { wide: true, minW: 640 }),
  };
  EXT['fn-p-download-file'] = {
    kinds: { hover: true, toggle: false },
    one: () => downloadFile(false),
    matrix: () => grid('state', ['default', 'hover'], [['download-file', [downloadFile(false), downloadFile(true)]]], { minCol: 340 }),
  };
  EXT['fn-p-content-title-info'] = {
    kinds: { hover: false, toggle: false },
    one: () => titleInfo('with-type'),
    matrix: () => grid('type', ['모습'], [
      ['only-date', [titleInfo('only-date')]],
      ['with-type', [titleInfo('with-type')]],
      ['with-d-day', [titleInfo('with-d-day')]],
      ['used', [titleInfo('used')]],
      ['unused', [titleInfo('unused')]],
    ], { minCol: 360 }),
  };

  // ── 7. Banners ──
  const bannerFull = t => `<div class="fp" data-fpbn-wrap style="width:100%"><div class="fp-bn ${t}" data-fpbn><div class="mid"><b>재무 업데이트 안내</b><i></i><span>2024년 3월 잠정실적이 발표되어 자료를 제공해 드립니다.</span></div><div class="rt"><button type="button" data-fpbn-close>오늘 하루 보지 않기</button><button type="button" data-fpbn-close aria-label="배너 닫기">${XIC}</button></div></div><button type="button" class="fp-bn-re" data-fpbn-open hidden>배너가 닫혔습니다 — 다시 보기</button></div>`;
  const lineBanner = hv => `<span class="fp fp-lbc${hv ? ' hv' : ''}"><b>재무 업데이트 안내</b><i></i><span>2024년 3월 잠정실적이 발표되어 자료를 제공해 드립니다.</span></span>`;

  EXT['fn-p-banner-full-width'] = {
    kinds: { hover: true, toggle: true },
    one: () => bannerFull('wine'),
    matrix: () => grid('type', ['모습 (닫기 버튼을 클릭해 보세요)'], [
      ['wine', [bannerFull('wine')]],
      ['black', [bannerFull('black')]],
      ['gray', [bannerFull('gray')]],
    ], { wide: true, minW: 720 }),
  };
  EXT['fn-p-line-banner-content'] = {
    kinds: { hover: true, toggle: false },
    one: () => lineBanner(false),
    matrix: () => grid('state', ['모습'], [['default', [lineBanner(false)]], ['hover', [lineBanner(true)]]], { minCol: 420 }),
  };

  // ── 8. Screen Component Parts ──
  const titleArea = () => `<div class="fp fp-cta"><h4>이용약관 전면개정 안내</h4><div class="mt">${titleInfo('with-type')}</div></div>`;
  const cellSummary = () => `<div class="fp fp-csum"><b>SamsungE&amp;A-On track to achieve strong results as a plant player</b><ul><li>· 전력 수급 불균형 해결을 위한 ESS 수요 증가, 글로벌 정책 지원 및 대규모 투자로 인해 산업 고성장 기대</li><li>· 핵심 고객사와 기술 공동 개발로 2024년 하반기 대용량 수냉식 ESS 냉각시스템(E5S P) 양산 예정</li><li>· 리스크 요인은 1) 내연기관 부문의 높은 매출원가율, 2) 특정 고객사에 편중된 ESS 부문의 매출 구조</li></ul></div>`;
  const stockState = t => `<div class="fp fp-ssc"><div class="t"><span>종가</span>${t === 'sub-title' ? '<i class="dv"></i><span class="sb">액면가 100원</span>' : t === 'type3' ? '<i class="inf" title="전일 정규장 종가 기준입니다.">i</i>' : ''}</div><div class="v fp-num">79,600원</div></div>`;
  const changeCard = () => `<div class="fp fp-chg"><span class="l">${TRI_UP}<span>상향 제시</span></span><b class="fp-num">48개</b></div>`;

  EXT['fn-p-content-title-area'] = { kinds: { hover: false, toggle: false }, one: () => titleArea(), matrix: () => grid('종류', ['모습'], [['content-title-area', [titleArea()]]], { minCol: 460 }) };
  EXT['fn-p-cell-summary'] = { kinds: { hover: false, toggle: false }, one: () => cellSummary(), matrix: () => grid('종류', ['모습'], [['cell-summary', [cellSummary()]]], { wide: true, minW: 620 }) };
  EXT['fn-p-stock-state-card'] = {
    kinds: { hover: false, toggle: false },
    one: () => stockState('sub-title'),
    matrix: () => grid('type', ['모습'], [
      ['sub-title', [stockState('sub-title')]],
      ['default', [stockState('default')]],
      ['type3', [stockState('type3')]],
    ], { minCol: 320 }),
  };
  EXT['fn-p-change-card'] = { kinds: { hover: true, toggle: false }, one: () => changeCard(), matrix: () => grid('종류', ['모습'], [['change-card', [changeCard()]]], { minCol: 340 }) };
  EXT['fn-p-search-none'] = {
    kinds: { hover: false, toggle: false },
    one: () => `<div class="fp fp-sno"><b>일치하는 검색 결과가 없습니다.</b><p>종목명 또는 종목코드를 다시 확인해 주십시오.</p></div>`,
    matrix: () => `<div class="fp fp-sno"><b>일치하는 검색 결과가 없습니다.</b><p>종목명 또는 종목코드를 다시 확인해 주십시오.</p></div>`,
  };

  // ── 공통 상호작용 이벤트 위임 ──
  document.addEventListener('click', e => {
    // recommend-area 카드 클릭 선택
    const rec = e.target.closest('[data-fprec-it]');
    if (rec) {
      rec.closest('[data-fprec]').querySelectorAll('[data-fprec-it]').forEach(x => x.classList.toggle('on', x === rec));
      return;
    }
    // report 읽음 토글
    const rep = e.target.closest('[data-fprep]');
    if (rep) { rep.classList.toggle('rd'); return; }
    // Plan/Day Select Card 선택 토글
    const sel = e.target.closest('[data-fpsel]');
    if (sel) {
      const on = !sel.classList.contains('on');
      sel.classList.toggle('on', on);
      sel.setAttribute('aria-pressed', String(on));
      const ck = sel.querySelector('.ck');
      if (ck) ck.innerHTML = on ? CHK : '';
      return;
    }
    // Card Select 펼침 / 카드 변경
    const csBtn = e.target.closest('[data-fpcs-btn]');
    if (csBtn) {
      const dd = csBtn.closest('[data-fpcs]').querySelector('.dd');
      const open = dd.hidden;
      dd.hidden = !open;
      csBtn.setAttribute('aria-expanded', String(open));
      return;
    }
    const csOpt = e.target.closest('[data-fpcs-opt]');
    if (csOpt) {
      const box = csOpt.closest('[data-fpcs]');
      const [nm, tp] = csOpt.dataset.fpcsOpt.split('|');
      box.querySelector('[data-fpcs-nm]').textContent = nm;
      box.querySelector('[data-fpcs-tp]').textContent = tp;
      box.querySelectorAll('[data-fpcs-opt]').forEach(x => x.classList.toggle('on', x === csOpt));
      box.querySelector('.dd').hidden = true;
      box.querySelector('[data-fpcs-btn]').setAttribute('aria-expanded', 'false');
      return;
    }
    // Calendar 데모 날짜 이동
    const swpBtn = e.target.closest('[data-fpswp] button[data-dir]');
    if (swpBtn) {
      const wrap = swpBtn.closest('[data-fpcal-demo]');
      if (!wrap) return;
      let idx = Math.max(0, Math.min(CAL_DAYS.length - 1, (+wrap.dataset.fpcalDemo || 1) + (+swpBtn.dataset.dir)));
      wrap.dataset.fpcalDemo = idx;
      wrap.querySelector('[data-fpcal-body]').innerHTML = naviCal(idx);
      wrap.querySelector('[data-dir="-1"]').disabled = idx === 0;
      wrap.querySelector('[data-dir="1"]').disabled = idx === CAL_DAYS.length - 1;
      return;
    }
    // Banner 닫기 / 다시 보기
    const bnClose = e.target.closest('[data-fpbn-close]');
    if (bnClose) {
      const w = bnClose.closest('[data-fpbn-wrap]');
      w.querySelector('[data-fpbn]').hidden = true;
      w.querySelector('[data-fpbn-open]').hidden = false;
      return;
    }
    const bnOpen = e.target.closest('[data-fpbn-open]');
    if (bnOpen) {
      const w = bnOpen.closest('[data-fpbn-wrap]');
      w.querySelector('[data-fpbn]').hidden = false;
      bnOpen.hidden = true;
    }
  });

  // 차트 마우스오버 실시간 툴팁 + 가로 누적 막대 상호 하이라이트
  document.addEventListener('mousemove', e => {
    const ch = e.target.closest('[data-fpch]');
    if (!ch) return;
    const tip = ch.querySelector('.ftip');
    const hit = e.target.closest('[data-fptip]');
    if (!hit) { tip.hidden = true; return; }
    let data; try { data = JSON.parse(decodeURIComponent(hit.dataset.fptip)); } catch (err) { return; }
    tip.innerHTML = `<div class="d">${esc(data.d)}</div>` + data.rows.map(([c, k, v]) => `<div class="rw"><span class="k"><i style="background:${c}"></i>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
    tip.hidden = false;
    const r = ch.getBoundingClientRect();
    const lx = Math.min(Math.max(e.clientX - r.left + 14, 10), r.width - tip.offsetWidth - 10);
    const ty = Math.max(e.clientY - r.top - tip.offsetHeight - 12, 8);
    tip.style.left = lx + 'px';
    tip.style.top = ty + 'px';
  });
  document.addEventListener('mouseleave', e => {
    if (e.target && e.target.matches && e.target.matches('[data-fpch]')) {
      const tip = e.target.querySelector('.ftip'); if (tip) tip.hidden = true;
    }
  }, true);
  document.addEventListener('mouseover', e => {
    const seg = e.target.closest('[data-fpseg]');
    if (!seg) return;
    const box = seg.closest('[data-fpstk]'), idx = seg.dataset.fpseg;
    box.querySelectorAll('[data-fpseg]').forEach(x => x.classList.toggle('on', x.dataset.fpseg === idx));
  });
  document.addEventListener('mouseout', e => {
    const box = e.target.closest && e.target.closest('[data-fpstk]');
    if (box && !box.contains(e.relatedTarget)) box.querySelectorAll('[data-fpseg]').forEach(x => x.classList.remove('on'));
  });
})();
