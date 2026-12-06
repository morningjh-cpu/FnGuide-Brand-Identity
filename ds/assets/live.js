// 실제 부품(HTML · CSS) — 피그마 원본 부품의 크기 · 여백 · 글자 · 모서리 · 색 저장값을 그대로 옮김
// 시험: 버튼 6종 (2026-11-30). 기록: plan/phase-6/14-실제-부품.md
// 쓰는 법: WR_LIVE[부품 이름] = { axes, sets?, render(p) } → WR_LIVE_UI.matrix(이름) 가 줄(크기 · 종류) × 칸(상태) 표를 만듦
(function () {
  if (!window.WR) return;
  const sem = WR.semantic;

  // 1) 의미 색 저장값 → CSS 변수 --c-<이름> (라이트 · 다크)
  const vars = mode => sem.map(s => `--c-${s.name}:${s[mode].hex};`).join('');
  // 2) 부품 CSS — 상태: :hover(실제 마우스) 와 .is-hover(표의 hover 칸) 를 같게 씀
  const B = 'bg-btn-', T = 'tx-btn-', D = 'bd-btn-';
  const tone = (cls, k, { border = false } = {}) => `
    .${cls}{background:var(--c-${B}${k});color:var(--c-${T}${k});${border ? `border-color:var(--c-${D}${k});` : ''}}
    .${cls}:not(:disabled):hover,.${cls}.is-hover{background:var(--c-${B}${k}-hover);color:var(--c-${T}${k}-hover);${border ? `border-color:var(--c-${D}${k}-hover);` : ''}}
    .${cls}:disabled{background:var(--c-${B}${k}-disabled);color:var(--c-${T}${k}-disabled);${border ? `border-color:var(--c-${D}${k}-disabled);` : ''}}`;
  const css = `
  :root{${vars('light')}} :root[data-theme="dark"]{${vars('dark')}}
  .wb{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border:1px solid transparent;font-family:inherit;line-height:1;cursor:pointer;user-select:none}
  .wb:disabled{cursor:not-allowed}
  .wb:focus-visible{outline:2px solid var(--c-bd-btn-ot-tertiary);outline-offset:2px}
  .wb svg{flex:none;display:block}
  /* 크기 — 채운 버튼 · 테두리 버튼 공통 */
  .wb-xxs{height:26px;padding:0 10px;border-radius:6px;font-size:12px;font-weight:500;gap:10px}
  .wb-xs{height:30px;padding:0 20px;border-radius:6px;font-size:12px;font-weight:500;gap:10px}
  .wb-sm{height:36px;padding:0 20px;border-radius:6px;font-size:13px;font-weight:500;gap:10px}
  .wb-md{height:38px;padding:0 20px;border-radius:8px;font-size:14px;font-weight:500;gap:10px}
  .wb-lg{height:48px;padding:0 24px;border-radius:8px;font-size:16px;font-weight:600;gap:10px}
  .wb-ot-primary.wb-md{padding:0 18px}
  .wb-fill-tertiary{border-radius:999px}
  .wb-fill-tertiary.wb-sm,.wb-fill-tertiary.wb-md{font-weight:600}
  ${tone('wb-fill-primary', 'fill-primary')}
  ${tone('wb-fill-secondary', 'fill-secondary')}
  ${tone('wb-fill-tertiary', 'fill-tertiary')}
  .wb-fill-tertiary:disabled{background:var(--c-bg-btn-fill-secondary-disabled);color:var(--c-tx-btn-fill-secondary-disabled)}
  ${tone('wb-ot-primary', 'ot-primary', { border: true })}
  /* btn-ot-secondary — 피그마에선 ot-tertiary 저장값을 씀 */
  ${tone('wb-ot-secondary', 'ot-tertiary', { border: true })}
  .wb-ot-secondary.wb-lg{padding:0 20px;font-weight:500;gap:4px}
  .wb-ot-secondary.wb-md{padding:0 24px;border-radius:999px;font-weight:500;gap:4px}
  .wb-ot-secondary.has-icon{gap:8px}
  .wb-ot-secondary .ic-add{--ic-bg:var(--c-bg-icon);--ic-fg:var(--c-ic-tertiary)}
  .wb-ot-secondary:not(:disabled):hover .ic-add,.wb-ot-secondary.is-hover .ic-add{--ic-bg:var(--c-bg-icon-hover);--ic-fg:var(--c-ic-on-color-alpha-85)}
  /* btn-uiform — 검색 · 필터 영역 기능 버튼 */
  .wb-ui{font-size:14px;font-weight:500;gap:4px}
  .wb-ui-add-stock{height:30px;padding:0 14px 0 8px;border-radius:999px;font-size:13px;gap:0}
  ${tone('wb-ui-add-stock', 'ot-primary', { border: true })}
  .wb-ui-screener{height:38px;padding:0 18px;border-radius:999px}
  ${tone('wb-ui-screener', 'ot-secondary', { border: true })}
  .wb-ui-reset-conditions{height:38px;width:120px;padding:0 18px;border-radius:8px;font-weight:400}
  ${tone('wb-ui-reset-conditions', 'ot-secondary', { border: true })}
  .wb-ui-reset-conditions{--ic:var(--c-ic-menu-selected)} .wb-ui-reset-conditions:hover,.wb-ui-reset-conditions.is-hover{--ic:var(--c-ic-menu-selected-hover)}
  .wb-ui-reset-filters{height:32px;padding:0 10px 0 8px;border-radius:4px;font-weight:400;background:none;color:var(--c-tx-text-selected);text-decoration:underline;text-underline-offset:3px;--ic:var(--c-ic-menu-selected)}
  .wb-ui-reset-filters:hover,.wb-ui-reset-filters.is-hover{color:var(--c-tx-text-selected-hover);--ic:var(--c-ic-menu-selected-hover)}
  .wb-ui-btn-login{height:30px;padding:0 10px;border-radius:4px;font-size:12px;background:none;color:var(--c-tx-link);text-underline-offset:3px}
  .wb-ui-btn-login:hover,.wb-ui-btn-login.is-hover{color:var(--c-tx-text-selected-hover);text-decoration:underline}
  /* 입력 — input-base */
  .wi{display:flex;align-items:center;gap:10px;width:100%;max-width:420px;height:46px;padding:0 16px;border:1px solid var(--c-bd-input);border-radius:8px;background:var(--c-bg-input);font-size:15px;color:var(--c-tx-input);box-sizing:border-box}
  .wi.is-focus,.wi:focus-within{background:var(--c-bg-input-focus);border-color:var(--c-bd-input-focus)}
  .wi.is-error{background:var(--c-bg-input-error);border-color:var(--c-bd-input-error)}
  .wi.is-disabled{background:var(--c-bg-input-disabled);border-color:var(--c-bd-input-disabled);color:var(--c-tx-input-disabled)}
  .wi.is-validation{padding-right:12px}
  .wi .v{flex:1;min-width:0;display:flex;align-items:center;font-weight:500;white-space:nowrap;overflow:hidden}
  .wi .ph{font-weight:400;color:var(--c-tx-input-placeholder)}
  .wi .ph2{color:var(--c-tx-placeholder)}
  .wi input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-weight:500;color:inherit;padding:0}
  .wi input::placeholder{font-weight:400;color:var(--c-tx-input-placeholder)}
  .wi .sel{background:var(--c-bg-text-selection)}
  .wi .dots{display:flex;gap:4px} .wi .dots i{width:6px;height:6px;border-radius:50%;background:var(--c-tx-input)} .wi .dots.off i{background:var(--c-tx-disabled)}
  .wi .ib{flex:none;align-self:stretch;display:flex;align-items:center;margin:-1px -12px -1px 0;padding:0 12px;font-size:14px;font-weight:500;color:var(--c-tx-link);background:none;border:0;cursor:pointer;font-family:inherit}
  .wi .ib.off{color:var(--c-tx-disabled);cursor:default}
  .wr-cur{display:inline-block;width:1px;height:18px;background:var(--c-bg-cursor);animation:wrblink 1s steps(1) infinite;flex:none}
  @keyframes wrblink{50%{opacity:0}}
  /* 검색 — service-search-bar · home-search-bar */
  .ws{display:flex;align-items:center;gap:10px;width:100%;border:1px solid var(--c-bd-default);border-radius:999px;background:var(--c-bg-primary);box-sizing:border-box;padding:0 16px;color:var(--c-ic-ui)}
  .ws-main{height:40px;max-width:1000px} .ws-sub{height:36px;max-width:420px}
  .ws-home{height:36px;max-width:520px;background:var(--c-bg-main-searchbar);border-color:transparent} .ws-snb{height:34px;max-width:232px;padding:0 12px 0 16px}
  .ws.chips.ws-main{padding-left:8px} .ws.chips.ws-sub{padding-left:6px}
  .ws.is-focus,.ws:hover,.ws:focus-within{background:var(--c-bg-search-focus);border-color:var(--c-bd-search-focus);color:var(--c-ic-ui-hover)}
  .ws.is-typing,.ws.is-max{color:var(--c-ic-primary)}
  .ws-home.is-typed{background:var(--c-bg-primary);border-color:var(--c-bd-default)}
  .ws .t{flex:1;min-width:0;display:flex;align-items:center;gap:10px;overflow:hidden}
  .ws .ph,.ws input::placeholder{font-size:14px;color:var(--c-tx-select-placeholder);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
  .ws input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:15px;font-weight:500;color:var(--c-tx-primary);padding:0}
  .ws .v{font-size:15px;font-weight:500;color:var(--c-tx-primary);white-space:nowrap;display:flex;align-items:center}
  .ws-home .v,.ws-snb .v,.ws-home input,.ws-snb input{font-size:14px;color:var(--c-tx-text)}
  .ws .wr-cur{height:17px;background:var(--c-ic-primary)}
  .ws .r{flex:none;display:flex;align-items:center;gap:6px} .ws-snb .r{gap:4px}
  .ws .del{color:var(--c-ic-ui)}
  .ws .bar{flex:none;width:1px;height:14px;background:var(--c-divider-vertical)}
  .wk{flex:none;display:inline-flex;align-items:center;gap:2px;height:26px;padding:0 8px 0 10px;border:1px solid var(--c-bd-tag);border-radius:999px;background:var(--c-bg-select);font-size:13px;white-space:nowrap;box-sizing:border-box}
  .wk .l{color:var(--c-tx-select-label)} .wk .s{font-weight:600;color:var(--c-tx-select-selected)} .wk svg{color:var(--c-ic-menu-selected)}
  /* 선택 — checkbox · checkbox-round · radio · switch */
  .wc,.wr,.wcr,.wsw{padding:0;border:0;background:none;cursor:pointer;flex:none;font:inherit}
  .wc:disabled,.wr:disabled,.wcr:disabled,.wsw:disabled{cursor:not-allowed}
  .wc{width:20px;height:20px;display:grid;place-items:center}
  .wc .bx{width:16px;height:16px;box-sizing:border-box;border-radius:2px;--bd:var(--c-bd-primary);box-shadow:inset 0 0 0 1.4px var(--bd);background:var(--c-bg-primary);color:var(--c-ic-inverse)}
  .wc .bx svg{display:block} /* 테두리를 안쪽 그림자(1.4px)로 그려 아이콘(16)이 상자 16px 에 그대로 겹침 — border 로 그리면 화면 배율 1.25 등에서 체크가 1px 아래로 밀림(2026-12-01) */
  .wc:not(:disabled):hover .bx,.wc.is-hover .bx{--bd:var(--c-bd-primary-hover)}
  .wc[data-s=checked] .bx,.wc[data-s=partial] .bx{background:var(--c-bg-ui-select);--bd:var(--c-bg-ui-select)}
  .wc[data-s=checked]:not(:disabled):hover .bx,.wc[data-s=partial]:not(:disabled):hover .bx,.wc.is-hover[data-s=checked] .bx,.wc.is-hover[data-s=partial] .bx{background:var(--c-bg-ui-select-hover);--bd:var(--c-bg-ui-select-hover)}
  .wc:disabled .bx{background:var(--c-bg-disabled)}
  .wc:disabled[data-s=checked] .bx,.wc:disabled[data-s=partial] .bx{background:var(--c-bg-check-selected-disabled);--bd:var(--c-bg-check-selected-disabled)}
  .wcr{width:18px;height:18px;border-radius:50%;box-sizing:border-box;border:1.4px solid var(--c-bd-primary);display:grid;place-items:center;color:var(--c-ic-on-color)}
  .wcr svg{display:none}
  .wcr:not(:disabled):hover,.wcr.is-hover{border-color:var(--c-bd-primary-hover)}
  .wcr[data-s=checked]{background:var(--c-bg-ui-select);border:0} .wcr[data-s=checked] svg{display:block}
  .wcr[data-s=checked]:not(:disabled):hover,.wcr[data-s=checked].is-hover{background:var(--c-bg-ui-select-hover)}
  .wr{width:20px;height:20px;display:grid;place-items:center}
  .wr .dot{width:16px;height:16px;box-sizing:border-box;border-radius:50%;border:1.4px solid var(--c-bd-primary);background:var(--c-bg-primary)}
  .wr:not(:disabled):hover .dot,.wr.is-hover .dot{border-color:var(--c-bd-primary-hover)}
  .wr:disabled .dot{background:none}
  .wr[data-s=selected] .dot{border:4.8px solid var(--c-bg-ui-select);background:none}
  .wr[data-s=selected]:not(:disabled):hover .dot,.wr[data-s=selected].is-hover .dot{border-color:var(--c-bg-ui-select-hover)}
  .wr[data-s=selected]:disabled .dot{border-color:var(--c-bg-check-selected-disabled)}
  .wsw{position:relative;border-radius:999px;background:var(--c-bg-switch-default);box-sizing:border-box;transition:background .15s}
  .wsw .kn{position:absolute;top:50%;transform:translateY(-50%);border-radius:50%;background:var(--c-bg-switch-knob);box-shadow:0 0 0 .5px var(--c-bd-switch-knob),0 1px 2px 0 rgba(0,0,0,.2),0 .1px .3px 0 rgba(0,0,0,.1);transition:left .15s}
  .wsw-xs{width:26px;height:14px} .wsw-xs .kn{width:11px;height:11px;left:2px} .wsw-xs[data-on=true] .kn{left:13px}
  .wsw-md{width:32px;height:18px} .wsw-md .kn{width:12px;height:12px;left:3px} .wsw-md[data-on=true] .kn{left:17px}
  .wsw-lg{width:42px;height:22px} .wsw-lg .kn{width:16px;height:16px;left:2px} .wsw-lg[data-on=true] .kn{left:24px}
  .wsw:not(:disabled):hover,.wsw.is-hover{background:var(--c-bg-switch-hover)}
  .wsw[data-on=true]{background:var(--c-bg-switch-selected)}
  .wsw[data-on=true]:not(:disabled):hover,.wsw[data-on=true].is-hover{background:var(--c-bg-switch-selected-hover)}
  .wsw:disabled{background:var(--c-bg-switch-disabled);box-shadow:inset 0 0 0 .5px var(--c-bd-switch-disabled)} .wsw:disabled .kn{background:var(--c-bg-switch-knob-disabled);box-shadow:0 0 0 .5px var(--c-bd-switch-knob)}
  .wsw[data-on=true]:disabled{background:var(--c-bg-switch-unselected);box-shadow:none} .wsw[data-on=true]:disabled .kn{background:var(--c-bg-switch-knob)}
  /* 세그먼트 */
  .wsg{display:inline-flex;gap:2px;padding:3px;border:1px solid var(--c-bd-segbtn-area);border-radius:999px;background:var(--c-bg-segbtn-area)}
  .wsb{display:inline-flex;align-items:center;justify-content:center;gap:2px;height:26px;padding:0 12px;border:0;border-radius:999px;background:var(--c-bg-segbtn-unselected);color:var(--c-tx-segbtn-unselected);font:inherit;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap}
  .wsb.auto{width:67px;padding:0} .wsb.f15{height:40px;font-size:15px}
  .wsb[aria-pressed=true]{background:var(--c-bg-segbtn-selected);color:var(--c-tx-segbtn-selected)}
  .wsb .n{font-size:13px} .wsb[aria-pressed=true] .n{font-size:12px;font-weight:600}
  /* 선택 상자 — input-select · select-viewcount · box-text-select */
  .wsl{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--c-bd-input);background:var(--c-bg-select);color:var(--c-tx-select);font:inherit;cursor:pointer;white-space:nowrap;box-sizing:border-box}
  .wsl svg{color:var(--c-ic-secondary);flex:none}
  .wsl .lb{color:var(--c-tx-select-label);font-weight:400} .wsl .op{display:inline-flex;align-items:center;gap:10px;font-weight:500}
  .wsl-sm{height:32px;padding:0 12px 0 14px;border-radius:4px;font-size:14px} .wsl-md{height:40px;padding:0 12px 0 14px;border-radius:6px;font-size:15px} .wsl-lg{height:46px;padding:0 10px 0 18px;border-radius:8px;font-size:15px}
  .wsl.t-select.wsl-sm,.wsl.t-select.wsl-md{padding:0 6px 0 12px} .wsl.t-select.wsl-lg{padding:0 10px 0 16px} .wsl.t-select.wsl-sm .op{font-weight:400}
  .wsl:not(.is-sel):hover,.wsl.is-hover{border-color:var(--c-bd-select-hover);background:var(--c-bg-select-hover)} .wsl.t-select.wsl-md:not(.is-sel):hover,.wsl.t-select.wsl-lg:not(.is-sel):hover,.wsl.t-select.wsl-md.is-hover,.wsl.t-select.wsl-lg.is-hover{background:var(--c-bg-select)}
  .wsl:hover .lb,.wsl.is-hover .lb,.wsl.is-sel .lb{color:var(--c-tx-select-caption-hover)} .wsl:hover .op,.wsl.is-hover .op,.wsl.is-sel .op{color:var(--c-tx-select-hover)}
  .wsl.is-sel{background:var(--c-bg-select-selected);border-color:var(--c-bd-select-selected)}
  .wvc{display:inline-flex;align-items:center;gap:2px;height:32px;padding:0 12px 0 14px;border:0;border-radius:999px;background:var(--c-bg-select);color:var(--c-tx-select);font:inherit;font-size:14px;cursor:pointer;--ic:var(--c-ic-select)}
  .wvc svg{color:var(--ic)} .wvc:not(:disabled):hover,.wvc.is-hover{background:var(--c-bg-select-hover);color:var(--c-tx-select-hover);--ic:var(--c-ic-select-hover)}
  .wvc:disabled{background:var(--c-bg-primary);color:var(--c-tx-select-disabled);--ic:var(--c-ic-ui);cursor:not-allowed}
  .wbx{display:inline-flex;align-items:center;gap:10px;height:32px;padding:0 14px 0 16px;border:1px solid var(--c-bd-select);border-radius:999px;background:var(--c-bg-select);color:var(--c-tx-select);font:inherit;font-size:14px;cursor:pointer;white-space:nowrap;box-sizing:border-box;--ic:var(--c-ic-select)}
  .wbx svg{color:var(--ic);flex:none} .wbx .lb{color:var(--c-tx-select-label)} .wbx .lw{display:inline-flex;gap:8px} .wbx .ph{color:var(--c-tx-select-placeholder)}
  .wbx.auto{width:186px;justify-content:space-between} .wbx.g2{gap:2px}
  .wbx:not(:disabled):not(.is-sel):hover,.wbx.is-hover{background:var(--c-bg-select-hover);border-color:var(--c-bd-select-hover);color:var(--c-tx-select-hover);--ic:var(--c-ic-select-hover)}
  .wbx.is-sel{background:var(--c-bg-select-selected);border-color:var(--c-bd-select-selected);color:var(--c-tx-select-selected);font-weight:600;--ic:var(--c-ic-menu-selected)}
  .wbx.is-sel:hover,.wbx.is-sel.is-hover{background:var(--c-bg-select-selected-hover);border-color:var(--c-bd-select-selected-hover);color:var(--c-tx-select-selected-hover)}
  .wbx.is-sel .lb{font-weight:400}
  .wbx:disabled{background:var(--c-bg-select-disabled);border-color:var(--c-bd-select-disabled);color:var(--c-tx-select-disabled);--ic:var(--c-ic-disabled);cursor:not-allowed} .wbx:disabled .lb,.wbx:disabled .ph{color:var(--c-tx-select-disabled)}
  /* 날짜 선택 상자 · 목록 상자 */
  .wbx.dt .dv{font-weight:500} .wbx.dt.lbl{padding:0 12px 0 14px;gap:8px} .wbx.dt .lw{gap:1px;align-items:center} .wbx.dt .op{display:inline-flex;align-items:center;gap:6px} .wbx.dt.fix .op{gap:12px} .wbx.dt.auto{width:244px}
  .wbx.dt.is-sel{font-weight:500} .wbx.dt.is-sel.is-hover,.wbx.dt.is-sel:hover{--ic:var(--c-ic-menu-selected-hover)}
  .wbx.dt:disabled{background:var(--c-bg-select);border-color:var(--c-bd-select)}
  .wli{display:flex;align-items:center;gap:10px;width:120px;height:36px;padding:0 14px;border:1px solid transparent;border-radius:6px;background:none;color:var(--c-tx-text);font:inherit;font-size:14px;text-align:left;cursor:pointer;box-sizing:border-box}
  .wli.bl{padding:0 16px;border-radius:0} .wli.ck{padding:0 10px;gap:8px} .wli .tx{flex:1;white-space:nowrap}
  .wli:not(.is-sel):hover,.wli.is-hover{background:var(--c-bg-primary-hover);border-color:var(--c-bd-ddl-hover)} .wli.bl:not(.is-sel):hover,.wli.bl.is-hover{border-color:transparent}
  .wli.is-sel{background:var(--c-bg-ddl-selected);color:var(--c-tx-ddl-selected);font-weight:500}
  .wli.is-sel:hover,.wli.is-sel.is-hover{background:var(--c-bg-ddl-selected-hover);border-color:var(--c-bd-ddl-selected);color:var(--c-tx-ddl-selected-hover)}
  .wli.bl.is-sel:hover,.wli.bl.is-sel.is-hover{background:var(--c-bg-primary-hover);border-color:transparent;color:var(--c-tx-ddl-selected)}
  .wlb{display:inline-flex;flex-direction:column;gap:1px;padding:6px;border:1px solid var(--c-bd-ddl-box);border-radius:10px;background:var(--c-bg-primary);box-shadow:0 0 10px 2px rgba(0,0,0,.08)}
  .wlb .wli{width:auto;min-width:90px} .wlb .dv{padding:4px 16px} .wlb .dv i{display:block;height:1px;background:var(--c-divider-light)}
  .wsn{display:flex;align-items:center;gap:8px;width:195px;height:36px;padding:0 8px 0 12px;border:1px solid transparent;border-radius:10px;background:var(--c-bg-ddl);color:var(--c-tx-ddl);font:inherit;font-size:14px;text-align:left;cursor:pointer;box-sizing:border-box;--ar:var(--c-ic-ui)}
  .wsn.ck{padding:0 10px} .wsn .tx{flex:1;white-space:nowrap} .wsn .ld{color:var(--c-ic-menu-default);flex:none} .wsn .ar{color:var(--ar);flex:none} .wsn .bu{width:8px;height:8px;border-radius:50%;background:var(--c-cp-dot-red);flex:none;margin-right:-2px}
  .wsn:not(:disabled):not(.is-sel):hover,.wsn.is-hover{border-radius:6px;background:var(--c-bg-ddl-hover);border-color:var(--c-bd-ddl-hover);color:var(--c-tx-ddl-hover);--ar:var(--c-ic-select-hover)}
  .wsn.is-sel{border-radius:6px;background:var(--c-bg-ddl-selected);border-color:var(--c-bd-ddl-selected);color:var(--c-tx-ddl-selected);--ar:var(--c-ic-menu-selected)}
  .wsn.is-sel:hover,.wsn.is-sel.is-hover{background:var(--c-bg-ddl-selected-hover);border-color:var(--c-bd-ddl-selected-hover);color:var(--c-tx-ddl-selected-hover);--ar:var(--c-ic-menu-selected-hover)}
  .wsn:disabled{color:var(--c-tx-ddl-disabled);cursor:not-allowed}
  .wsb2{display:inline-flex;flex-direction:column;gap:6px;padding:6px;border:1px solid var(--c-bd-ddl-box);border-radius:12px;background:var(--c-bg-primary);box-shadow:0 0 10px 2px rgba(0,0,0,.08)}
  .wsb2.p8{padding:8px;gap:10px} .wsb2 .ls{display:flex;flex-direction:column} .wsb2 .wsn{width:auto} .wsb2 .ml{padding:6px 8px 6px 12px;font-size:13px;font-weight:700;color:var(--c-tx-sidemenu-selected)}
  /* with-submenus: 줄에 마우스를 올리거나 초점이 가면 오른쪽에 하위 메뉴(사용자 화면 「설정」 패널, 2026-12-01) */
  .wsbw{display:inline-block;width:392px;text-align:left} .wsbw .srw{position:relative;display:flex;flex-direction:column}
  .wsbw .sm{position:absolute;left:calc(100% + 18px);top:-6px;width:168px;z-index:5;display:none} .wsbw .srw.open>.sm{display:flex}
  .wsbw .srw.open>.wsn{border-radius:6px;background:var(--c-bg-ddl-hover);border-color:var(--c-bd-ddl-hover);color:var(--c-tx-ddl-hover);--ar:var(--c-ic-select-hover)}
  .wsbw .op .ok{color:var(--c-ic-brand);flex:none;visibility:hidden} .wsbw .op.on .ok{visibility:visible} .wsbw .op:not(.on):hover .ok,.wsbw .op:not(.on):focus-visible .ok{visibility:visible;color:var(--c-ic-unselected)} /* 고르지 않은 줄에 마우스를 올리면 회색 체크(피그마 icon/check-mark unselected = ic-unselected) */
  .wsb2 .dv{padding:0 8px} .wsb2 .dv i{display:block;height:1px;background:var(--c-divider-light)} .wsb2 .wb{margin:0 11px}
  /* 태그 · chip */
  .wtg{display:inline-flex;align-items:center;gap:2px;height:32px;padding:0 14px;border:1px solid transparent;border-radius:999px;font:inherit;font-size:13px;color:var(--c-tx-text);white-space:nowrap;cursor:default;box-sizing:border-box;--ic:var(--c-ic-ui)}
  .wtg svg{color:var(--ic);flex:none} .wtg.ic{gap:4px;padding:0 10px 0 14px;cursor:pointer}
  .wtg.sq{border-radius:4px} .wtg.sm{height:30px;padding:0 12px} .wtg.sm.sq{height:28px} .wtg.ic.sm{height:30px;padding:0 10px 0 14px}
  .wtg.ot.sq{padding:0 12px} .wtg.ot.sq.ic{padding:0 10px 0 12px} .wtg.ot.sq.sm{padding:0 10px}
  .wtg.fs{background:var(--c-bg-secondary)} .wtg.fs:hover,.wtg.fs.is-hover{background:var(--c-bg-secondary-hover);--ic:var(--c-ic-ui-hover)}
  .wtg.ot{background:var(--c-bg-primary);border-color:var(--c-bd-tag)} .wtg.ot:hover,.wtg.ot.is-hover{background:var(--c-bg-primary-hover);border-color:var(--c-bd-tag-hover);--ic:var(--c-ic-ui-hover)}
  .wtg.ac{color:var(--c-tx-tag-accent)} .wtg.ac:hover,.wtg.ac.is-hover{background:var(--c-bg-btn-ot-secondary);border-color:var(--c-bd-btn-ot-secondary);--ic:var(--c-ic-menu-hover)}
  .wmk{display:inline-flex;align-items:center;height:19px;padding:1px 6px 0;border-radius:6px;font-size:11px;font-weight:500;box-sizing:border-box;white-space:nowrap}
  .wmk.none{padding:0;background:none!important;border:0!important}
  .wkw{display:inline-flex;align-items:center;gap:2px;height:30px;padding:0 6px 0 8px;border:1px solid transparent;border-radius:4px;font:inherit;font-size:13px;white-space:nowrap;cursor:pointer;background:none;color:var(--c-tx-text);box-sizing:border-box;--ic:var(--c-ic-ui)}
  .wkw svg{color:var(--ic)} .wkw .l{color:var(--c-tx-description)}
  .wkw:hover,.wkw.is-hover{background:var(--c-bg-area-hover);color:var(--c-tx-text-hover);--ic:var(--c-ic-menu-hover)}
  .wkw.sm{height:26px;padding:0 8px 0 10px;border-radius:999px;background:var(--c-bg-select);border-color:var(--c-bd-select);color:var(--c-tx-select)} .wkw.sm .l{color:var(--c-tx-select-label)}
  .wkw.sm:not(.is-sel):hover,.wkw.sm.is-hover{background:var(--c-bg-select-hover);border-color:var(--c-bd-tag-hover);color:var(--c-tx-select-hover);--ic:var(--c-ic-ui-hover)}
  .wkw.sm.is-sel{border-color:var(--c-bd-tag);color:var(--c-tx-select-selected);--ic:var(--c-ic-menu-selected)} .wkw.sm.is-sel .v{font-weight:600}
  .wkw.sm.is-sel:hover,.wkw.sm.is-sel.is-hover{background:var(--c-bg-select-selected);border-color:var(--c-bd-select-selected);color:var(--c-tx-select-selected-hover);--ic:var(--c-ic-menu-selected-hover)}
  .wba{display:inline-flex;align-items:center;gap:4px;height:22px;padding:2px 10px 2px 8px;border-radius:8px;background:var(--c-bg-tag-market-5);box-sizing:border-box;white-space:nowrap}
  .wtba{display:inline-flex;gap:4px;font-size:13px;white-space:nowrap} .wtba b{font-weight:500;color:var(--c-tx-tag-market-3)} .wtba span{color:var(--c-tx-tooltip)}
  .wtl{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 8px 0 12px;border-radius:4px;background:var(--c-bg-secondary);font-size:13px;white-space:nowrap;color:var(--c-tx-text)} .wtl svg{color:var(--c-ic-ui)} .wtl .k{display:inline-flex;gap:4px}
  /* 표 칸 — 칸 너비를 점선으로 보여 줌 */
  .wcl{display:flex;align-items:center;height:32px;box-sizing:border-box;font-size:14px;color:var(--c-tx-text);outline:1px dashed var(--bd-light);white-space:nowrap;gap:4px}
  .wcl.L{justify-content:flex-start;padding:6px 6px 5px 10px} .wcl.C{justify-content:center;padding:6px 0 5px} .wcl.R{justify-content:flex-end;padding:6px 10px 5px 6px}
  .wcl.b{font-weight:600} .wcl.tall{height:auto;padding-top:13px;padding-bottom:12px;flex-direction:column;gap:0}
  .wcl .u{text-decoration:underline;text-underline-offset:3px}
  .wth{display:flex;align-items:center;gap:2px;width:120px;height:32px;background:var(--c-bg-table-th);box-sizing:border-box;font-size:13px;font-weight:500;color:var(--c-tx-th)}
  .wth.l2{height:50px} .wth.L{justify-content:flex-start;padding:0 6px 0 10px} .wth.C{justify-content:center;padding:0 4px} .wth.R{justify-content:flex-end;padding:0 10px 0 6px} .wth.R.o{padding-right:9px}
  .wtt{display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:500;color:var(--c-tx-th)} .wtt.sel{color:var(--c-tx-th-selected)} .wtt .un{font-size:12px;font-weight:400;color:var(--c-tx-unit)}
  .wtt.l2{flex-direction:column;align-items:flex-end;gap:0} .wtt.l2 .r2{display:inline-flex;gap:4px;align-items:center}
  /* 도움말 아이콘 = 피그마 icon/info-circle-fill(default ic-ui-light · hover ic-menu-hover), 사용자 12-01 */
  .winfo{display:block;flex:none;cursor:pointer} .winfo circle{fill:var(--c-ic-ui-light);transition:fill .15s} .winfo:hover circle,.winfo.is-hover circle{fill:var(--c-ic-menu-hover)}
  .word{display:block;color:var(--c-ic-ui-light);flex:none} /* 정렬 없음 = 피그마 icon/ordering-new default(ic-ui-light) */ .word.on{color:var(--c-ic-menu-selected)}
  .wth.o{cursor:pointer} .wth.o:hover .word:not(.on){color:var(--c-ic-ui)}
  .wtr .wtf{cursor:pointer}
  .wtf{display:inline-flex;align-items:center;gap:4px;font-size:14px;color:var(--c-tx-cell)} .wtf.b{font-weight:600} .wtf.h{font-size:13px;font-weight:500;color:var(--c-tx-th)} .wtf.h.b{font-weight:600;color:var(--c-tx-th-accent)}
  .wtf.sel,.wtf.h.sel{color:var(--c-tx-th-selected)} .wtf .un{font-size:12px;font-weight:400;color:var(--c-tx-unit)}
  .wlk{width:28px;height:28px;display:grid;place-items:center;border:0;background:none;cursor:pointer;color:var(--c-ic-select);--fl:none}
  .wlk:hover,.wlk.is-hover{color:var(--c-ic-menu-hover)} .wlk.on{color:var(--c-ic-menu-selected);--fl:var(--c-ic-menu-selected)}
  .wpb{width:30px;height:30px;border:0;border-radius:6px;background:var(--c-bg-btn-default);color:var(--c-tx-btn-unselected);font:inherit;font-size:13px;font-weight:500;cursor:pointer}
  .wpb:not(:disabled):not(.on):hover,.wpb.is-hover{background:var(--c-bg-btn-hover);color:var(--c-tx-link)}
  .wpb.on{background:var(--c-bg-btn-selected);color:var(--c-tx-btn-selected);font-weight:700} .wpb.on:hover,.wpb.on.is-hover{background:var(--c-bg-btn-selected-hover)}
  .wpb:disabled{background:var(--c-bg-btn-disabled);color:var(--c-tx-btn-disabled);cursor:not-allowed}
  .wpg{display:inline-flex;align-items:center;gap:12px} .wpg .ar,.wpg .nl{display:inline-flex} .wpg .nl{gap:6px}
  .wpa{width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:8px;background:none;color:var(--c-ic-menu-default);cursor:pointer} .wpa:disabled{color:var(--c-ic-disabled);cursor:not-allowed}
  .wtr{display:flex;align-items:center;gap:4px;width:290px;height:32px;padding:5px 6px 5px 14px;box-sizing:border-box;background:var(--c-bg-table-th);border-bottom:1px solid var(--c-divider-gap);color:var(--c-ic-quaternary)}
  .wtr.sub{background:var(--c-bg-table-first-col-sub)} .wtr.open{border-bottom-color:var(--c-divider-light)} .wtr.C{justify-content:center;padding:5px 0}
  .wtr button{border:0;background:none;padding:0;display:grid;cursor:pointer;color:inherit}
  .wsc{display:flex;box-sizing:border-box;padding:3px;height:240px} .wsc.bg{background:var(--c-bg-scroll-back);border-left:1px solid var(--c-bd-scroll)} .wsc.bt{border-bottom:1px solid var(--c-bd-scroll)}
  .wscr{width:150px;height:150px;overflow-y:scroll;box-sizing:border-box;border:1px solid var(--c-bd-light);border-radius:8px;background:var(--c-bg-primary);font-size:13px;color:var(--c-tx-text);text-align:left} .wscr p{margin:0;padding:6px 12px} @supports not selector(::-webkit-scrollbar){.wscr{scrollbar-color:var(--c-bg-scroll) transparent}.wscr.t{scrollbar-width:thin}} /* 크롬은 scrollbar-color 가 있으면 아래 모양을 무시해서 파이어폭스에만 */
  .wscr::-webkit-scrollbar{width:16px} .wscr.t::-webkit-scrollbar{width:12px}
  .wscr::-webkit-scrollbar-track{background:transparent;border:0} .wscr.bg::-webkit-scrollbar-track{background:var(--c-bg-scroll-back);border-left:1px solid var(--c-bd-scroll)} .wscr.bt::-webkit-scrollbar-track{border-bottom:1px solid var(--c-bd-scroll)}
  .wscr::-webkit-scrollbar-thumb{background:var(--c-bg-scroll);border-radius:999px;border-style:solid;border-color:transparent;border-width:3px 4.5px;background-clip:padding-box} .wscr.t::-webkit-scrollbar-thumb{border-width:3px 4px}
  .wsc i{display:block;border-radius:999px;background:var(--c-bg-scroll)} .wsc.n{width:16px} .wsc.n i{width:7px;height:90px;margin:0 auto} .wsc.t{width:12px} .wsc.t i{width:4px;height:140px;margin:0 auto}
  .wlt{display:flex;align-items:center;gap:4px;width:100%;max-width:290px;height:32px;padding:6px 6px 5px 10px;box-sizing:border-box;font-size:14px;color:var(--c-tx-text);outline:1px dashed var(--bd-light);white-space:nowrap;cursor:pointer;--ic:var(--c-ic-ui)}
  .wlt.C{justify-content:center} .wlt.R{justify-content:flex-end} .wlt .t{overflow:hidden;text-overflow:ellipsis} .wlt svg{flex:none;color:var(--ic)}
  .wlt:hover .t,.wlt.is-hover .t{color:var(--c-tx-link);text-decoration:underline;text-underline-offset:3px} .wlt:hover,.wlt.is-hover{--ic:var(--c-ic-ui-hover)}
  .wlt.rd .t{color:var(--c-tx-text-read)} .wlt.rd:hover .t,.wlt.rd.is-hover .t{color:var(--c-tx-text-read)}
  .wlk2{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:4px;background:var(--c-bg-tag);color:var(--c-tx-badge);font-size:11px;font-weight:500;flex:none}
  .wem{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
  .wem .m{font-size:14px;color:var(--c-tx-text)} .wem .d{font-size:13px;color:var(--c-tx-description)} .wem.bt{gap:30px} .wem .g{display:flex;flex-direction:column;align-items:center;gap:10px}
  .wec{display:flex;justify-content:center;width:100%;background:var(--c-bg-primary);outline:1px dashed var(--bd-light);box-sizing:border-box}
  /* 모달 · 안내 */
  .wdg{width:460px;max-width:100%;border:1px solid var(--c-bd-primary);border-radius:12px;background:var(--c-bg-primary);box-shadow:0 0 10px 2px rgba(0,0,0,.08);padding-top:13px;overflow:hidden;box-sizing:border-box}
  .wdg .hd{padding:20px 24px 8px;font-size:16px;font-weight:700;color:var(--c-tx-primary)} .wdg .hd.only{padding:20px 24px;font-size:15px;font-weight:600}
  .wdg .bd{padding:8px 24px 20px;font-size:14px;color:var(--c-tx-secondary)}
  .wda{display:flex;flex-direction:column;align-items:flex-end;background:var(--c-bg-primary);width:460px;max-width:100%;box-sizing:border-box}
  .wda.md{padding:16px 24px 24px} .wda.lg{padding:32px 40px} .wda.lg .ba{width:100%} .wda.lg .ba .wb{flex:1}
  .wda .ba{display:flex;gap:10px;align-items:center}
  .wda.sm{background:var(--c-bg-modal-control);border-top:1px solid var(--c-divider-gap);padding:20px 30px 24px;flex-direction:row;justify-content:space-between;align-items:center}
  .wda.sm .ds{font-size:12px;color:var(--c-tx-description)} .wda.sm .ba{margin-left:auto}
  .wmh{display:flex;align-items:center;justify-content:space-between;width:100%;background:var(--c-bg-primary);box-sizing:border-box;color:var(--c-tx-label);font-weight:700}
  .wmh.menu{max-width:942px;padding:30px 30px 16px;font-size:18px} .wmh.filter{max-width:748px;padding:30px 30px 18px;font-size:18px}
  .wmh.popup{max-width:625px;padding:20px 24px 14px;font-size:17px;color:var(--c-tx-primary)} .wmh.confirm{max-width:625px;padding:36px 40px 0;font-size:20px;color:var(--c-tx-primary)}
  .wmh.bb{border-bottom:1px solid var(--c-divider-light)} .wmh button{border:0;background:none;padding:0;display:grid;cursor:pointer;color:var(--c-ic-primary)}
  .wmt{display:inline-flex;align-items:center;gap:4px;border:0;background:none;font:inherit;cursor:pointer;white-space:nowrap}
  .wmt.line{height:42px;padding:10px 0;font-size:15px;font-weight:700;color:var(--c-tx-unselected);box-shadow:inset 0 -2px 0 transparent}
  .wmt.line.on{color:var(--c-tx-text);box-shadow:inset 0 -2px 0 var(--c-bd-strong)}
  .wmt.line .n{min-width:20px;height:20px;border-radius:999px;display:grid;place-items:center;font-size:13px;font-weight:500;background:var(--c-bg-area-default);color:var(--c-tx-unselected)} .wmt.line.on .n{background:var(--c-bg-area-selected);color:var(--c-tx-brand)}
  .wmt.tab{height:33px;padding:8px 14px;border-radius:6px;font-size:14px;font-weight:500;background:var(--c-bg-tab-unselected);color:var(--c-tx-tab-unselected);box-shadow:inset 0 0 0 1px var(--c-bd-tab)}
  .wmt.tab.on{background:var(--c-bg-btn-fill-primary);color:var(--c-tx-btn-fill-primary);font-weight:700;box-shadow:none}
  .wmt.tab .n{min-width:16px;height:16px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:600;background:var(--c-bg-area-default);color:var(--c-tx-unselected)} .wmt.tab.on .n{background:none;box-shadow:inset 0 0 0 1px var(--c-bd-select-selected);color:var(--c-tx-inverse)}
  .wto{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 20px;border-radius:6px;background:var(--c-bg-toast);color:var(--c-tx-inverse);font-size:14px;font-weight:600;white-space:nowrap}
  .wtp{position:relative;display:inline-flex;flex-direction:column;gap:8px;padding:14px 16px;border:1px solid var(--c-bd-tooltip);border-radius:6px;background:var(--c-bg-tooltip);box-shadow:0 3px 12px 0 rgba(0,0,0,.08);font-size:13px;font-weight:500;color:var(--c-tx-tooltip);text-align:left;white-space:nowrap}
  .wtp::before{content:"";position:absolute;width:10px;height:10px;box-sizing:border-box;background:inherit;border:1px solid var(--c-bd-tooltip);transform:rotate(45deg);left:28px} /* 꼬리도 테두리(bd-tooltip), 바깥 두 변만 (사용자: 보더가 빠졌어, 2026-12-01) */
  .wtp.top::before{top:-6px;border-right-color:transparent;border-bottom-color:transparent} .wtp.bottom::before{bottom:-6px;border-left-color:transparent;border-top-color:transparent} .wtp.none::before{display:none} .wtp.center::before{left:calc(50% - 6px)} .wtp.right::before{left:auto;right:28px}
  .wtp .tt{font-weight:700} .wtp .sb{color:var(--c-tx-tooltip-sub)} .wtp .ds{color:var(--c-tx-description);font-weight:500} .wtp .cp{font-weight:400;color:var(--c-tx-caption)}
  .wtp .hr{height:1px;background:var(--c-divider-light)} .wtp .rw{display:flex;align-items:center;gap:8px;justify-content:space-between} .wtp .lb{color:var(--c-tx-label)} .wtp .vl{color:var(--c-tx-primary)} .wtp .un{color:var(--c-tx-unit)}
  /* 콘텐츠 조각 · 탐색 · 요소 */
  .whd{display:inline-flex;align-items:center;font-weight:700;color:var(--c-tx-title);white-space:nowrap}
  .whd svg{color:var(--c-ic-ui)} .whd.h2{font-size:22px;height:40px;margin:0} .whd.h3,.whd.h4,.whd.h5{margin:0} .whd.h3{font-size:17px;height:24px} .whd.h4{font-size:15px}
  .whd.h5{font-size:13px;color:var(--c-tx-sidemenu-category)} .whd.h5 svg{color:var(--c-ic-brand)} .whd.lk{cursor:pointer}
  .whd.h5.lk:hover,.whd.h5.is-hover{color:var(--c-tx-sidemenu-selected)} .whd.h5.lk:hover svg,.whd.h5.is-hover svg{color:currentColor}
  .wtu{display:inline-flex;align-items:center;gap:12px;white-space:nowrap} .wtu .tt{font-size:16px;font-weight:700;color:var(--c-tx-title);display:inline-flex;align-items:center;gap:4px} .wtu .hd{display:inline-flex;align-items:center;gap:10px;height:32px}
  .wtu .u,.wcu .u{font-size:13px;color:var(--c-tx-unit)}
  .wcu{display:inline-flex;align-items:center;gap:20px;white-space:nowrap} .wcu .c{font-size:14px;color:var(--c-tx-count)} .wcu.ba{gap:10px} .wcu .d{font-size:14px;color:var(--c-tx-unit)}
  .wbv{display:inline-block;background:var(--c-divider-vertical)}
  .wln{height:69px;padding:20px;border:0;background:none;font:inherit;font-size:24px;font-weight:600;color:var(--c-tx-linetab-unselected);cursor:pointer;box-shadow:inset 0 -4px 0 transparent}
  .wln:not(:disabled):not(.on):hover,.wln.is-hover{color:var(--c-tx-linetab-hover)} .wln.on{color:var(--c-tx-linetab-selected);box-shadow:inset 0 -4px 0 var(--c-divider-linetab-selected)} .wln:disabled{color:var(--c-tx-linetab-disabled);cursor:not-allowed}
  .wsi{display:inline-flex;padding:2px;border-radius:8px;background:var(--c-bg-segtab-fill-area)}
  .wsb3{height:32px;padding:6px 16px;border:1px solid transparent;border-radius:6px;background:none;font:inherit;font-size:14px;color:var(--c-tx-segtab-fill-unselected);cursor:pointer;white-space:nowrap;box-sizing:border-box}
  .wsb3.on{background:var(--c-bg-segtab-fill-selected);border-color:var(--c-bd-segtab-fill-selected);color:var(--c-tx-segtab-fill-selected);font-weight:600;box-shadow:0 1px 2px 0 rgba(0,0,0,.05)}
  .wtl2{display:inline-flex;align-items:center;gap:4px;font-weight:600;color:var(--c-tx-topmenu-title);white-space:nowrap} .wtl2 svg{color:var(--c-ic-ui)}
  /* 옆 메뉴 — menu/menu-left · menu/menu-right */
  .wmn{display:flex;height:620px;font-size:14px} .wmn.L{height:660px}
  .wmn .rail{width:60px;box-sizing:border-box;padding:14px 0;display:flex;flex-direction:column;align-items:center;gap:7px;background:var(--c-bg-sidemenu-main)}
  .wmn.L .rail{border-right:1px solid var(--c-bd-light)} .wmn.R .rail{border-left:1px solid var(--c-bd-light)}
  .wmn .grp{display:flex;flex-direction:column;align-items:center;gap:14px} .wmn .sp{flex:1} .wmn .dv{width:14px;height:0;border-top:1px solid var(--c-bd-light);margin:4px 0} .wmn .dv.dv2{border-top-color:var(--c-divider-light)}
  .wmi{display:flex;flex-direction:column;align-items:center;gap:3px;border:0;background:none;padding:0;cursor:pointer;font:inherit;font-size:13px;font-weight:500;color:var(--c-tx-sidemenu-default);white-space:nowrap}
  .wmi .bx{width:35px;height:30px;display:grid;place-items:center;border-radius:6px;color:var(--c-ic-menu-default)}
  .wmi:hover .bx,.wmi.is-hover .bx{background:var(--c-bg-snb-icon-hover)} .wmi.on{color:var(--c-tx-snb-selected)} .wmi.on .bx{background:var(--c-bg-snb-icon-selected);color:var(--c-tx-snb-selected)}
  .wmn .pn{display:none;flex-direction:column;box-sizing:border-box;background:var(--c-bg-sidemenu-sub);overflow:auto}
  .wmn.open .pn{display:flex} .wmn.L .pn{width:200px;padding:14px 10px;gap:14px;border-right:1px solid var(--c-bd-subtle)} .wmn.R .pn{width:260px;padding:14px 10px;gap:10px;border-right:1px solid var(--c-bd-subtle)}
  .wmn .pt{font-size:17px;font-weight:600;color:var(--c-tx-sidemenu-title);padding:0 7px;line-height:35px}
  .wmn .sc{display:flex;flex-direction:column;gap:1px} .wmn .ct{padding:5px 8px;font-size:14px;font-weight:700;color:var(--c-tx-sidemenu-category)}
  .wmn .it{display:flex;align-items:center;justify-content:space-between;padding:5px 8px;border-radius:7px;color:var(--c-tx-sidemenu-default);cursor:pointer} .wmn .it:hover{background:var(--c-bg-sidemenu-hover, var(--c-bg-snb-icon-hover))}
  .wmn .hd{display:flex;justify-content:space-between;align-items:flex-start;padding:4px 8px 0} .wmn .hd .t{font-size:17px;font-weight:600;color:var(--c-tx-sidemenu-title)} .wmn .hd small{display:block;font-size:12px;font-weight:500;color:var(--c-tx-label);text-align:right} .wmn .hd small+small{color:var(--c-tx-caption)}
  .wmn .rk{display:flex;align-items:center;gap:6px;padding:3px 4px;border-radius:6px;color:var(--c-tx-text);cursor:pointer} .wmn .rk:hover{color:var(--c-tx-text-hover);background:var(--c-bg-area-hover)} .wmn .rk b{width:14px;font-size:11px;text-align:center}
  .wmn .em{display:flex;flex-direction:column;align-items:center;gap:16px;padding:12px 16px;text-align:center;font-size:13px;color:var(--c-tx-description);white-space:normal}
  .wmn .ad{display:inline-flex;align-items:center;height:44px;padding:0 18px;border:0;border-radius:99px;background:var(--c-bg-btn-add);font:inherit;font-size:13px;font-weight:600;color:var(--c-tx-primary);cursor:pointer}
  /* service-tab · tab · service-sub-tab-btn */
  .wst{width:100%;max-width:1280px} .wst .mr{display:flex;align-items:center;justify-content:space-between;gap:32px;height:44px} .wst.sub .mr{box-shadow:inset 0 -1px 0 var(--c-divider-gap)}
  .wst .tg{display:flex;gap:6px} .wst .rt{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--c-tx-count)}
  .wst .sr{display:flex;flex-wrap:wrap;gap:8px;padding:11px 0 11px 6px;background:var(--c-bg-select-sub)}
  .wtb{display:inline-flex;align-items:center;gap:4px;height:44px;padding:0 8px;border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:var(--c-tx-linetab-unselected);cursor:pointer;white-space:nowrap}
  .wtb:not(.on):hover,.wtb.is-hover{color:var(--c-tx-linetab-hover)} .wtb.on{color:var(--c-tx-linetab-selected);box-shadow:inset 0 -1px 0 var(--c-bd-tab-selected)} .wtb svg{color:var(--c-ic-brand)}
  .wss{height:26px;padding:3px 11px 4px;border:1px solid var(--c-bd-tab);border-radius:4px;background:var(--c-bg-tab-unselected);font:inherit;font-size:13px;color:var(--c-tx-tab-unselected);cursor:pointer;white-space:nowrap;box-sizing:border-box}
  .wss:not(.on):not(:disabled):hover,.wss.is-hover{background:var(--c-bg-tab-unselected-hover);border-color:var(--c-bd-tab-unselected-hover);color:var(--c-tx-tab-unselected-hover)}
  .wss.on{background:var(--c-bg-tab-fill-primary-selected);border-color:transparent;color:var(--c-tx-tab-selected);font-weight:500} .wss:disabled{background:var(--c-bg-tab-disabled);border-color:var(--c-bd-tab-disabled);color:var(--c-tx-tab-disabled);cursor:not-allowed}
  /* 표 */
  .lv-side{display:flex;width:max-content;border:1px solid var(--bd-light);border-radius:12px;overflow:hidden} .lv-side-c{display:flex;flex-direction:column;border-left:1px solid var(--bd-light)} .lv-side-c:first-child{border-left:0} .lv-side-b{padding:16px 24px}
  .lv-grid{display:grid;width:100%;border:1px solid var(--bd-light);border-radius:0;overflow:hidden}
  .lv-h{padding:10px 16px;font-size:14px;font-weight:600;color:var(--tx-tertiary);background:var(--bg-area);font-family:Consolas,'SF Mono','Liberation Mono','돋움',Dotum,ui-monospace,monospace}
  .lv-r{padding:0 16px;display:flex;align-items:center;font-size:14px;color:var(--tx-tertiary);font-family:Consolas,'SF Mono','Liberation Mono','돋움',Dotum,ui-monospace,monospace;border-top:1px solid var(--bd-light)}
  .lv-c{display:flex;align-items:center;justify-content:safe center;padding:20px 16px;border-top:1px solid var(--bd-light)}
  .lv-none{color:var(--tx-secondary);font-size:14px}
  .lv-wide .lv-c{justify-content:safe center}
  `;
  const st = document.createElement('style'); st.id = 'wr-live-css'; st.textContent = css; document.head.appendChild(st);

  // 3) 아이콘(피그마에서 뽑은 SVG, 색은 저장값으로)
  const I = {
    add: '<svg class="ic-add" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><rect width="18" height="18" rx="9" fill="var(--ic-bg)"/><path d="M9.6 8.4H13v1.2H9.6V13H8.4V9.6H5V8.4h3.4V5h1.2z" fill="var(--ic-fg)"/></svg>',
    more: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M11 4v12H9V4zM16 11H4V9h12z" fill="currentColor"/></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.33 8h9.34M8.67 12l4-4M8.67 4l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    reset: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.86 4.36s1.86-.29 3.14-.29c1.28 0 2.56.49 3.54 1.46a5 5 0 1 1-7.07 7.07A4.98 4.98 0 0 1 3 9.13m4.21-2.42L4.86 4.36 7.21 2" stroke="var(--ic)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.5 19.5l-3.63-3.63M17.83 11.17a6.67 6.67 0 1 1-13.33 0 6.67 6.67 0 0 1 13.33 0z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    del: '<svg class="del" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="flex:none"><path fill-rule="evenodd" d="M10 16.8a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6zm3.01-9.81a.64.64 0 0 1 0 .9L10.9 10l2.1 2.11a.64.64 0 1 1-.9.9L10 10.91l-2.11 2.1a.64.64 0 1 1-.9-.9L9.1 10 6.99 7.89a.64.64 0 1 1 .9-.9L10 9.1l2.11-2.11a.64.64 0 0 1 .9 0z" fill="currentColor"/></svg>',
    pw: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="color:var(--c-ic-disabled);flex:none"><path fill-rule="evenodd" d="M17.11 3.78a.63.63 0 0 0-.89-.89L2.89 16.22a.63.63 0 0 0 .89.89l2.37-2.37c1.14.53 2.45.89 3.85.89 2.24 0 4.24-.9 5.68-2.01.72-.55 1.32-1.17 1.74-1.78.41-.59.7-1.24.7-1.84s-.29-1.25-.7-1.84c-.42-.61-1.02-1.23-1.74-1.78-.22-.17-.45-.33-.69-.49l2.12-2.11zm-3.03 3.02-1.47 1.48a3.13 3.13 0 0 1-4.33 4.33l-1.18 1.18c.89.36 1.87.59 2.9.59 1.91 0 3.65-.77 4.92-1.75.64-.49 1.14-1.01 1.47-1.5.35-.5.48-.9.48-1.13s-.13-.63-.48-1.13c-.33-.49-.83-1.01-1.47-1.5-.26-.2-.54-.39-.84-.57zm-4.89 4.89A1.88 1.88 0 0 0 11.69 9.19l-2.5 2.5z" fill="currentColor"/><path d="M10 4.38c.84 0 1.64.12 2.39.34.18.05.24.27.1.4l-.62.63a.27.27 0 0 1-.24.07A6.6 6.6 0 0 0 10 5.63c-1.91 0-3.65.77-4.92 1.75-.64.49-1.14 1.01-1.48 1.5-.35.5-.47.9-.47 1.13s.12.63.47 1.13c.29.41.7.86 1.21 1.28.11.1.12.27.02.38l-.53.53a.25.25 0 0 1-.33.02 7.4 7.4 0 0 1-1.39-1.5c-.41-.59-.7-1.24-.7-1.84s.29-1.25.7-1.84c.42-.61 1.02-1.23 1.74-1.78C5.76 5.27 7.76 4.38 10 4.38zM10 6.88l.22.01c.2.01.27.25.13.39l-.96.95a1.88 1.88 0 0 0-1.16 1.16l-.96.96c-.14.14-.37.07-.39-.13A3.13 3.13 0 0 1 10 6.88z" fill="currentColor"/></svg>',
    eye: '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="color:var(--c-ic-disabled);flex:none"><path fill-rule="evenodd" d="M6.88 10a3.13 3.13 0 1 1 6.25 0 3.13 3.13 0 0 1-6.25 0zM10 8.13a1.88 1.88 0 1 0 0 3.75 1.88 1.88 0 0 0 0-3.75z" fill="currentColor"/><path fill-rule="evenodd" d="M3.6 8.87c-.35.5-.47.9-.47 1.13s.12.62.47 1.13c.34.49.84 1.01 1.48 1.5C6.35 13.61 8.1 14.38 10 14.38s3.65-.77 4.92-1.75c.64-.49 1.14-1.01 1.48-1.5.35-.51.47-.9.47-1.13s-.12-.62-.47-1.13c-.34-.49-.84-1.01-1.48-1.5C13.65 6.39 11.9 5.63 10 5.63s-3.65.76-4.92 1.74c-.64.49-1.14 1.01-1.48 1.5zm.72-2.49C5.76 5.27 7.76 4.38 10 4.38s4.24.89 5.68 2c.72.55 1.32 1.17 1.74 1.78.41.59.7 1.24.7 1.84s-.29 1.25-.7 1.84c-.42.61-1.02 1.23-1.74 1.78-1.44 1.11-3.44 2.01-5.68 2.01s-4.24-.9-5.68-2.01c-.72-.55-1.32-1.17-1.74-1.78-.41-.59-.7-1.24-.7-1.84s.29-1.25.7-1.84c.42-.61 1.02-1.23 1.74-1.78z" fill="currentColor"/></svg>',
    chk: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.11 4.39a.87.87 0 0 1 0 1.22l-6 6a.87.87 0 0 1-1.22 0l-3-3a.87.87 0 1 1 1.22-1.22l2.39 2.38 5.39-5.38a.87.87 0 0 1 1.22 0z" fill="currentColor"/></svg>',
    part: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.13 8c0-.42.39-.76.87-.76h8c.48 0 .87.34.87.76s-.39.76-.87.76H4c-.48 0-.87-.34-.87-.76z" fill="currentColor"/></svg>',
    rchk: '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M13.62 6.21c.28.28.28.73 0 1.01l-4.94 4.94a.71.71 0 0 1-1 0L5.2 9.69a.71.71 0 1 1 1.01-1.01l1.97 1.96 4.43-4.43c.28-.28.73-.28 1.01 0z" fill="currentColor"/></svg>',
    chev: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11 6.5l-3 3-3-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chev32: '<svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M20.33 13.83L16 18.17l-4.33-4.34" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg class="winfo" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 11V7.5M8 5h0" stroke="var(--c-ic-inverse)" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    award: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style="flex:none"><path d="M4 7V4H2c0 2 1 3 2 3zM12 7V4h2c0 2-1 3-2 3z" fill="var(--c-ic-warning)" stroke="var(--c-ic-warning)" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 10v2" stroke="var(--c-ic-warning)" stroke-width="1.6" stroke-linecap="round"/><path d="M8 10c2.21 0 4-1.7 4-3.8V2H4v4.2C4 8.3 5.79 10 8 10zM5 14l.89-1.4h4.02L11 14z" fill="#F8CE6C" stroke="#F8CE6C" stroke-linejoin="round"/></svg>',
    lup: '<svg class="ld" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.33 11.33V4.67H4.67M11.33 4.67l-6.66 6.66" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sup: '<svg class="ld" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 8.67h.67C5.4 8.67 6 9.26 6 10v2c0 .74-.6 1.33-1.33 1.33H4c-.74 0-1.33-.6-1.33-1.33v-2c0-.74.6-1.33 1.33-1.33zM11.33 8.67H12c.74 0 1.33.6 1.33 1.33v2c0 .74-.6 1.33-1.33 1.33h-.67C10.6 13.33 10 12.74 10 12v-2c0-.74.6-1.33 1.33-1.33zM2.67 10V8a5.33 5.33 0 0 1 10.66 0v2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    okm: '<svg class="ok" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12.51 5.1L6.33 10.9 3 7.57" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    larr: '<svg class="ar" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 12l4-4-4-4" stroke="currentColor" stroke-width="1.33" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    // 정렬 아이콘(피그마 ordering-new): 내림 · 올림은 고른 색
    ordD: '<svg class="word on" width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden="true"><path d="M5 3.33v9.34M9 8.67l-4 4M1 8.67l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ordA: '<svg class="word on" width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden="true"><path d="M5 3.33v9.34M9 7.33l-4-4M1 7.33l4-4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ord: '<svg class="word" width="10" height="16" viewBox="0 0 10 16" aria-hidden="true"><path d="M5.46 13.54a.65.65 0 0 1-.92 0l-3-3a.65.65 0 1 1 .92-.92L5 12.16l2.54-2.54a.65.65 0 1 1 .92.92zM4.54 2.46a.65.65 0 0 1 .92 0l3 3a.65.65 0 1 1-.92.92L5 3.84 2.46 6.38a.65.65 0 1 1-.92-.92z" fill="currentColor"/></svg>',
    pr: '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" style="flex:none;color:var(--c-ic-tertiary)"><path d="M3 4.2h6M3 7.8h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    bm: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12.67 14V3.33c0-.73-.6-1.33-1.34-1.33H4.67c-.74 0-1.34.6-1.34 1.33V14L8 11.67z" fill="var(--fl)" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    pf: '<svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path d="M14.2 19.5L9.7 15l4.5-4.5M20.1 19.5L15.6 15l4.5-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pp: '<svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path d="M17.25 19.5L12.75 15l4.5-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pn: '<svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path d="M12.75 19.5L17.25 15l-4.5-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pl: '<svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true"><path d="M15.8 19.5l4.5-4.5-4.5-4.5M9.9 19.5l4.5-4.5-4.5-4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flash: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style="flex:none"><path d="M8.5 1v5H12l-5.5 8V9H3z" fill="#FDD835" stroke="#FFCF67" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ext: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M8.75 1.75h3.5v3.5M12.25 1.75L7.58 6.42M5.83 2.92H4.55c-.98 0-1.47 0-1.84.19-.33.17-.6.44-.77.77-.19.37-.19.86-.19 1.84v3.73c0 .98 0 1.47.19 1.84.17.33.44.6.77.77.37.19.86.19 1.84.19h3.73c.98 0 1.47 0 1.85-.19.33-.17.59-.44.76-.77.19-.37.19-.86.19-1.84V8.17" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    // cell-tree 화살표(피그마 tabledata-icon SVG): 접힘 = 오른쪽(>), 펼침 = 아래(v)
    tl: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.375 4.75L9.625 8l-3.25 3.25" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    td: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.25 6.375L8 9.625 4.75 6.375" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tOk: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="9" fill="#02BF40"/><path d="M6.7 10l2.4 2.4 4.8-4.8" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tErr: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="9" fill="#FF4242"/><path d="M10 6.4V10m0 3.6h0" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/></svg>',
    tWarn: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="9" fill="#FFA000"/><path d="M10 6.4V10m0 3.6h0" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/></svg>',
    arw: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 17l5-5-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chr: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.63 10.75L9.38 8 6.63 5.25" stroke="currentColor" stroke-width="1.27" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    infoO: '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 13.15V9M9 6h.01M16.5 9a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    nw: '<svg width="23" height="12" viewBox="0 0 23 12" aria-hidden="true"><path d="M12.69 2.94h1.36l1.28 5.21h.06l1.36-5.21h1.26l1.37 5.21h.06l1.28-5.21h1.36l-1.99 7.07h-1.26L17.41 5.04h-.06l-1.41 4.97h-1.26zM7.57 2.94h4.6v1.07H8.84v1.93h3.09V7H8.84v1.94h3.35v1.07H7.57zM6.46 10.01H5.33L1.99 5.18h-.06v4.83H.65V2.94H1.8l3.33 4.84h.07V2.94h1.26z" fill="currentColor"/></svg>',
    x7: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  };

  const btn = (cls, label, p, inner) => `<button type="button" class="wb ${cls}${p.state === 'hover' ? ' is-hover' : ''}" ${p.state === 'disabled' ? 'disabled' : ''}>${inner || label}</button>`;
  const SIZES5 = ['xxs', 'xs', 'sm', 'md', 'lg'];
  const STATES3 = ['default', 'hover', 'disabled'];
  const simple = (key, sizes) => ({
    rows: ['size', sizes], cols: ['state', STATES3], card: { size: 'md', state: 'default' },
    render: p => btn(`wb-${key} wb-${p.size}`, 'button', p),
  });

  window.WR_LIVE = {
    'btn-fill-primary': simple('fill-primary', SIZES5),
    'btn-fill-secondary': { ...simple('fill-secondary', ['xxs', 'xs', 'sm']), card: { size: 'sm', state: 'default' } },
    'btn-fill-tertiary': simple('fill-tertiary', SIZES5),
    'btn-ot-primary': simple('ot-primary', SIZES5),
    'btn-ot-secondary': {
      rows: ['size', ['md', 'lg']], cols: ['state', STATES3], sets: ['show-icon', ['false', 'true']], card: { size: 'lg', state: 'default', 'show-icon': 'true' },
      render: p => { const ic = p['show-icon'] === 'true'; return btn(`wb-ot-secondary wb-${p.size}${ic ? ' has-icon' : ''}`, '', p, `${ic ? I.add : ''}<span>리포트 보기</span>`); },
    },
    'btn-uiform': {
      rows: ['type', ['add-stock', 'screener', 'reset-conditions', 'reset-filters', 'btn-login']], cols: ['state', ['default', 'hover']], card: { type: 'add-stock', state: 'default' },
      render: p => {
        const L = { 'add-stock': [I.more, '종목 추가하기'], screener: ['', '리포트 스크리너', I.next], 'reset-conditions': [I.reset, '조건 초기화'], 'reset-filters': [I.reset, '초기화'], 'btn-login': ['', '로그인'] }[p.type];
        return btn(`wb-ui wb-ui-${p.type}`, '', p, `${L[0]}<span>${L[1]}</span>${L[2] || ''}`);
      },
    },
    // ── 입력 ──
    'input-base': {
      rows: ['state', ['default', 'focused', 'typing', 'typing-open', 'drag', 'typed', 'typed-open', 'error', 'error-placeholder', 'disabled', 'validation-default', 'validation-typing', 'validation-typed', 'validation-typed-done', 'validation-error']],
      cols: ['type', ['text-field', 'pw-field', 'code-field']], wide: true, card: { type: 'text-field', state: 'default' },
      render: p => {
        const OK = { 'text-field': 'default disabled focused typing drag typed error error-placeholder', 'pw-field': 'default focused typing typing-open typed disabled error typed-open validation-typed-done', 'code-field': 'validation-default validation-typed validation-typed-done validation-typing validation-error' };
        if (!OK[p.type].split(' ').includes(p.state)) return null;
        const s = p.state, pw = p.type === 'pw-field', code = p.type === 'code-field' || s.startsWith('validation');
        const PH = { 'text-field': '아이디 입력', 'pw-field': '비밀번호 입력', 'code-field': '이용권 코드 10자리를 입력하세요' }[p.type];
        const look = /error/.test(s) ? 'is-error' : s === 'disabled' ? 'is-disabled' : /focused|typing|drag|validation-typed$/.test(s) ? 'is-focus' : '';
        const btnLbl = s === 'validation-typed-done' ? '변경하기' : '중복확인', btnOff = /validation-(default|typed)$/.test(s);
        // 비밀번호 보기 아이콘: open 상태는 눈 뜬 모양(state=show), 나머지는 가린 모양(state=hidden). default 칸은 눌러서 바꿀 수 있음
        const eye = /open/.test(s) ? I.eye : I.pw;
        const tail = (code ? `<button type="button" class="ib${btnOff ? ' off' : ''}" tabindex="-1">${btnLbl}</button>` : '') + (pw && !code ? (s === 'default' ? `<button type="button" class="pwt" aria-label="비밀번호 보기" style="display:flex;background:none;border:0;padding:0;cursor:pointer">${I.pw}</button>` : eye) : '');
        const del = (p.type === 'text-field' && /typing|drag/.test(s)) || /validation-(typing|error)/.test(s) ? I.del.replace('style="flex:none"', 'style="flex:none;color:var(--c-ic-ui)"') : '';
        const cls = `wi ${look}${code ? ' is-validation' : ''}`;
        // default 칸은 실제로 입력됨
        if (s === 'default' || s === 'validation-default') return `<label class="${cls}"><input ${pw ? 'type="password"' : ''} placeholder="${PH}" aria-label="${PH}">${tail}</label>`;
        const dots = off => `<span class="dots${off ? ' off' : ''}">${'<i></i>'.repeat(9)}</span>`;
        const cur = /focused|typing|drag|validation-error/.test(s) ? '<span class="wr-cur"></span>' : '';
        let v;
        if (s === 'focused') v = `<span class="v">${cur}<span class="ph">${PH}</span></span>`;
        else if (pw && /^(typing|typed|disabled|error|validation-typed-done)$/.test(s)) v = `<span class="v">${dots(s === 'validation-typed-done')}${s === 'typing' ? cur : ''}</span>`;
        else if (s === 'drag') v = `<span class="v"><span class="sel">fnguide_01</span>${cur}</span>`;
        else v = `<span class="v${s === 'error-placeholder' ? ' ph2' : ''}">fnguide_01${cur}</span>`;
        return `<div class="${cls}" inert>${v}${del}${tail}</div>`;
      },
    },
    // ── 검색 ──
    'service-search-bar': {
      rows: ['state', ['default', 'hover', 'focused', 'typing', 'typed', 'typed-max']], cols: ['show-chip', ['true', 'false']], sets: ['type', ['main', 'sub']], wide: true,
      card: { type: 'sub', state: 'default', 'show-chip': 'false' },
      render: p => {
        const OK = { 'main/false': 'default focused hover typing typed', 'main/true': 'default typed typed-max focused hover typing', 'sub/false': 'default focused hover typed typing', 'sub/true': 'default typed focused hover typing' };
        const s = p.state; if (!OK[p.type + '/' + p['show-chip']].split(' ').includes(s)) return null;
        // show-chip=true 의 default 는 칩이 아직 없어 false 의 default 와 같은 모습(사용자)
        const main = p.type === 'main', chip = p['show-chip'] === 'true' && s !== 'default';
        const PH = main ? '종목, 작성자, 제목, 제목+본문 검색 (중복 검색 가능, 최대 5개)' : '종목, 종목코드 검색';
        const K = (l, v) => `<span class="wk"><span class="l">${l} ·</span><span class="s">${v}</span>${I.x7}</span>`;
        const list = s === 'typed-max' ? [['종목', '동원'], ['종목', '삼성전자'], ['작성자', '김도훈'], ['제목+본문', '삼성전자와 SK하이닉.'], ['제목', 'CAFEX']] : [['종목', main ? '동원' : '삼성전기']];
        const chips = chip ? list.map(x => K(x[0], x[1])).join('') + '<span class="bar"></span>' : '';
        const look = s === 'typing' ? 'is-focus is-typing' : s === 'typed-max' ? 'is-max' : /hover|focused/.test(s) ? 'is-focus' : '';
        const cls = `ws ws-${p.type}${chip ? ' chips' : ''} ${look}`;
        const right = `<span class="r">${s === 'typing' ? I.del : ''}${I.search}</span>`;
        if (s === 'default') return `<label class="${cls}"><span class="t"><input placeholder="${PH}" aria-label="${PH}"></span>${right}</label>`;
        const text = s === 'typing' ? `<span class="v">${chip ? '삼성전자' : '동원'}<span class="wr-cur"></span></span>` : s === 'typed' && !chip ? '<span class="v">동원</span>' : `<span class="ph">${PH}</span>`;
        return `<div class="${cls}" inert><span class="t">${chips}${text}</span>${right}</div>`;
      },
    },
    'home-search-bar': {
      rows: ['state', ['default', 'hover', 'focused', 'typing', 'typed']], cols: ['type', ['home', 'snb']], wide: true, card: { type: 'home', state: 'default' },
      render: p => {
        const s = p.state, PH = p.type === 'home' ? '리포트를 검색해 보세요.' : '종목명, 종목코드 검색';
        const look = s === 'typing' ? 'is-focus is-typing' : /hover|focused/.test(s) ? 'is-focus' : s === 'typed' ? 'is-typed' : '';
        const cls = `ws ws-${p.type} ${look}`;
        const right = `<span class="r">${s === 'typing' ? I.del : ''}${I.search}</span>`;
        if (s === 'default') return `<label class="${cls}"><span class="t"><input placeholder="${PH}" aria-label="${PH}"></span>${right}</label>`;
        const text = s === 'typing' ? '<span class="v">반도체<span class="wr-cur"></span></span>' : s === 'typed' ? '<span class="v">반도체</span>' : `<span class="ph">${PH}</span>`;
        return `<div class="${cls}" inert><span class="t">${text}</span>${right}</div>`;
      },
    },
    // ── 로고(앱 아이콘) — 그림은 피그마 원본 512px(assets/logos) ──
    'WR-web-icon': { custom: true, card: {}, render: () => '<img src="assets/logos/wr-web-icon.png?v=20261207a" alt="WR-icon" width="64" height="64" style="border-radius:14px">',
      html: () => logoSizes('wr-web-icon', [256, 128, 64, 32], 'square') + favicon() },
    'WR-channel-icon': { custom: true, card: {}, render: () => '<img src="assets/logos/wr-channel-icon.png?v=20261207a" alt="WR-channel-profile" width="64" height="64" style="border-radius:50%">',
      html: () => logoSizes('wr-channel-icon', [256, 128, 64, 40, 32], 'circle') + chatMock() },
    // ── 선택: checkbox · checkbox-round · radio · switch ── (칸: default · hover · disabled, default 칸은 눌러서 바뀜)
    'checkbox': {
      rows: ['state', ['unchecked', 'checked', 'partial']], cols: ['모습', ['default', 'hover', 'disabled']], card: { state: 'checked', 모습: 'default' },
      render: p => `<button type="button" role="checkbox" class="wc${p.모습 === 'hover' ? ' is-hover' : ''}" data-s="${p.state}" ${p.모습 === 'disabled' ? 'disabled' : ''} ${p.모습 === 'default' ? 'data-tg="cb"' : 'tabindex="-1"'} aria-checked="${p.state === 'partial' ? 'mixed' : p.state === 'checked'}" aria-label="checkbox"><span class="bx">${p.state === 'checked' ? I.chk : p.state === 'partial' ? I.part : ''}</span></button>`,
    },
    'checkbox-round': {
      rows: ['type', ['unchecked', 'checked']], cols: ['모습', ['default', 'hover', 'disabled']], card: { type: 'checked', 모습: 'default' },
      render: p => p.type === 'checked' && p.모습 === 'disabled' ? null
        : `<button type="button" role="checkbox" class="wcr${p.모습 === 'hover' ? ' is-hover' : ''}" data-s="${p.type}" ${p.모습 === 'disabled' ? 'disabled' : ''} ${p.모습 === 'default' ? 'data-tg="cr"' : 'tabindex="-1"'} aria-checked="${p.type === 'checked'}" aria-label="checkbox-round">${I.rchk}</button>`,
    },
    'radio': {
      rows: ['state', ['unselected', 'selected']], cols: ['모습', ['default', 'hover', 'disabled']], card: { state: 'selected', 모습: 'default' },
      render: p => `<button type="button" role="radio" class="wr${p.모습 === 'hover' ? ' is-hover' : ''}" data-s="${p.state}" ${p.모습 === 'disabled' ? 'disabled' : ''} ${p.모습 === 'default' ? 'data-tg="rd"' : 'tabindex="-1"'} aria-checked="${p.state === 'selected'}" aria-label="radio"><span class="dot"></span></button>`,
    },
    'switch': {
      rows: ['size', ['xs', 'md', 'lg']], cols: ['state', ['default', 'hover', 'disabled']], sets: ['switch-on', ['false', 'true']], card: { size: 'lg', state: 'default', 'switch-on': 'true' },
      render: p => `<button type="button" role="switch" class="wsw wsw-${p.size}${p.state === 'hover' ? ' is-hover' : ''}" data-on="${p['switch-on']}" ${p.state === 'disabled' ? 'disabled' : ''} ${p.state === 'default' ? 'data-tg="sw"' : 'tabindex="-1"'} aria-checked="${p['switch-on']}" aria-label="switch"><span class="kn"></span></button>`,
    },
    // ── 세그먼트 (누르면 고른 칸이 바뀜) ──
    'segment-filter-fixable': { rows: ['number', ['2', '3', '4', '5', '6']], cols: ['selected', ['1']], wide: true, note: '피그마의 selected=1~6 은 칸을 눌러 바꿔 볼 수 있어요(가로로 다 늘어놓으면 너무 넓어서 1만 보여 줘요).', card: { number: '3', selected: '1' },
      render: p => +p.selected > +p.number ? null : seg(+p.number, +p.selected, 'hug', '') },
    'segment-filter-size': { rows: ['number', ['2', '3', '4', '5', '6']], cols: ['selected', ['1']], wide: true, note: '피그마의 selected=1~6 은 칸을 눌러 바꿔 볼 수 있어요(가로로 다 늘어놓으면 너무 넓어서 1만 보여 줘요).', card: { number: '3', selected: '1' },
      render: p => +p.selected > +p.number ? null : seg(+p.number, +p.selected, 'auto', 'auto') },
    'segment-base-new': { rows: ['종류', ['between=fix · 13', 'between=auto · 13', 'between=auto · 13 · count', 'between=auto · 15']], cols: ['state', ['unselected', 'selected']], card: { 종류: 'between=fix · 13', state: 'selected' },
      render: p => { const k = p.종류, sel = p.state === 'selected'; const cls = (/auto/.test(k) ? ' auto' : '') + (/15/.test(k) ? ' f15' : ''); const lbl = /fix/.test(k) ? 'hug' : 'auto'; return `<button type="button" class="wsb${cls}" aria-pressed="${sel}" tabindex="-1">${lbl}${/count/.test(k) ? '<span class="n">num</span>' : ''}</button>`; } },
    // ── 선택 상자 (default 칸은 누르면 selected 모습으로) ──
    'input-select': {
      rows: ['size', ['sm', 'md', 'lg']], cols: ['state', ['default', 'hover', 'selected']], sets: ['type', ['select-label', 'select']], card: { type: 'select-label', size: 'md', state: 'default' },
      render: p => {
        const ch = p.size === 'lg' ? I.chev32 : I.chev, lab = p.type === 'select-label';
        const inner = lab ? `<span class="lb">조회 서비스</span><span class="op">WiseReport${ch}</span>` : `<span class="op">전체</span>${ch}`;
        return `<button type="button" class="wsl wsl-${p.size} t-${p.type}${p.state === 'hover' ? ' is-hover' : p.state === 'selected' ? ' is-sel' : ''}" ${p.state === 'default' ? 'data-tg="sel"' : 'tabindex="-1"'}>${inner}</button>`;
      },
    },
    'select-viewcount': {
      rows: ['종류', ['select-viewcount']], cols: ['state', ['default', 'hover', 'disabled']], card: { 종류: 'select-viewcount', state: 'default' },
      render: p => `<button type="button" class="wvc${p.state === 'hover' ? ' is-hover' : ''}" ${p.state === 'disabled' ? 'disabled' : p.state === 'hover' ? 'tabindex="-1"' : ''}>15개씩 보기${I.chev}</button>`,
    },
    'box-text-select': {
      rows: ['type', ['filter-auto', 'filter-fix', 'filter-label-auto', 'filter-label-fix', 'filter-placeholder-auto', 'filter-placeholder-fix']], cols: ['state', ['default', 'hover', 'selected', 'selected-hover', 'disabled']],
      card: { type: 'filter-label-fix', state: 'default' }, minCol: 220, // 칸이 좁아 상자가 넘쳐서, 좁은 화면에선 옆으로 밀어 봄
      render: p => {
        const t = p.type, st = p.state, sel = /selected/.test(st);
        const v = /placeholder/.test(t) ? (sel ? '반도체와반도체장비' : '<span class="ph">유형을 선택해 주세요</span>') : /label/.test(t) ? '전체' : '3개월';
        const txt = /label/.test(t) ? `<span class="lw"><span class="lb">제공사</span><span>${v}</span></span>` : `<span>${v}</span>`;
        const cls = `wbx${/auto/.test(t) ? ' auto' : t === 'filter-fix' ? '' : ' g2'}${sel ? ' is-sel' : ''}${/hover/.test(st) ? ' is-hover' : ''}`;
        return `<button type="button" class="${cls}" ${st === 'disabled' ? 'disabled' : st === 'default' ? 'data-tg="box"' : 'tabindex="-1"'}>${txt}${I.chev}</button>`;
      },
    },
    'box-date-select': {
      rows: ['type', ['filter-label', 'filter-fix', 'filter-auto']], cols: ['state', ['default', 'hover', 'selected', 'selected-hover', 'disabled']], card: { type: 'filter-label', state: 'default' }, minCol: 290,
      render: p => {
        const t = p.type, st = p.state, sel = /selected/.test(st);
        const d = t === 'filter-auto' ? '2024.07.01 12:00AM' : '2024.03.30~2024.05.31';
        const body = t === 'filter-label' ? `<span class="lw"><span class="lb">발간일</span>${I.info}</span><span class="op"><span class="dv">${d}</span>${I.chev}</span>`
          : t === 'filter-fix' ? `<span class="op"><span class="dv">${d}</span>${I.chev}</span>` : `<span class="dv">${d}</span>${I.chev}`;
        const cls = `wbx dt ${t === 'filter-label' ? 'lbl' : t === 'filter-fix' ? 'fix' : 'auto'}${sel ? ' is-sel' : ''}${/hover/.test(st) ? ' is-hover' : ''}`;
        return `<button type="button" class="${cls}" ${st === 'disabled' ? 'disabled' : st === 'default' ? 'data-tg="sel"' : 'tabindex="-1"'}>${body}</button>`;
      },
    },
    'contents-list-item': {
      rows: ['type', ['default', 'borderless', 'with-trailingicon', 'with-checkbox']], cols: ['state', ['default', 'hover', 'selected', 'selected-hover']], card: { type: 'default', state: 'selected' },
      render: p => li(p.type, p.state, '통합검색', p.state === 'default'),
    },
    'contents-list-box': {
      rows: ['type', ['selected-value', 'default', 'section-border']], cols: ['모습', ['목록 상자']], card: { type: 'selected-value' },
      render: p => {
        const L = p.type === 'selected-value' ? [['15개씩 보기', 'selected'], ['30개씩 보기'], ['60개씩 보기'], ['100개씩 보기']] // 실제 쓰는 내용: 「N개씩 보기」 목록(사용자 화면, 2026-12-01)
          : p.type === 'default' ? [['김동원', 'hover', 'with-trailingicon'], ['이창민'], ['강다현']] // 실제 쓰는 내용: 작성자 칸 「외 N」을 누르면 뜨는 작성자 목록, 베스트 애널리스트는 트로피(사용자 화면, 2026-12-01)
          : [['menu-01'], ['menu-02'], '-', ['item-01', 'on', 'ck'], ['item-02', 'off', 'ck'], ['item-03', 'off', 'ck']]; // 위 일반 줄 · 구분선 · 아래 체크 줄(사용자 화면, 2026-12-01)
        return `<div class="wlb"${p.type === 'default' ? ' style="min-width:134px"' : ''}>${L.map(x => x === '-' ? '<div class="dv"><i></i></div>' : (x[2] === 'ck' ? li('with-checkbox', x[1] === 'on' ? 'selected' : 'default', x[0], true).replace(' is-sel', '').replace('<button ', `<button data-lck aria-pressed="${x[1] === 'on'}" `) : li(x[2] || 'default', x[1] || 'default', x[0], !x[1]))).join('')}</div>`;
      },
    },
    'snb-menu-list-item': {
      rows: ['type', ['default', 'with-icon', 'with-submenus', 'with-icon-submenus', 'with-checkbox', 'with-checkbox-bullet']], cols: ['state', ['default', 'hover', 'selected', 'selected-hover', 'disabled']], card: { type: 'with-icon-submenus', state: 'default' }, minCol: 215,
      render: p => {
        const t = p.type, st = p.state;
        const ok = st === 'default' || st === 'hover' || (/selected/.test(st) && !/checkbox/.test(t)) || (st === 'disabled' && /^(default|with-icon)$/.test(t));
        return ok ? sn(t, st, /submenus/.test(t) ? '고객지원' : '설정', st === 'default') : null;
      },
    },
    'snb-list-box': {
      rows: ['type', ['default', 'with-submenus', 'with-btn']], cols: ['모습', ['목록 상자']], card: { type: 'with-submenus' },
      render: p => {
        if (p.type === 'default') return `<div class="wsb2 p8" style="width:168px"><div class="ls">${['hover', 0, 0, 0, 0].map((h, i) => sn('default', h || 'default', `menu-0${i + 1}`, !h)).join('')}</div></div>`;
        if (p.type === 'with-submenus') { // 하위 메뉴 내용: 사용자 화면 「설정」 패널 그대로(2026-12-01)
          const sub = ([x, os], i) => `<div class="srw${i === 1 ? ' open' : ''}">${sn('with-submenus', 'default', x, true).replace('<button ', `<button aria-haspopup="true" aria-expanded="${i === 1}" `)}<div class="wsb2 sm" role="group" aria-label="${x}">${os.map((o, k) => `<button type="button" class="wsn op${k === 0 ? ' on' : ''}" data-op aria-pressed="${k === 0}"><span class="tx">${o}</span>${I.okm}</button>`).join('')}</div></div>`;
          return `<div class="wsbw"><div class="wsb2" style="width:208px"><div class="ls"><div class="ml">설정</div>${[['자동 로그아웃 시간', ['1시간', '2시간', '3시간', '4시간']], ['요약 팝업', ['사용', '사용하지 않음']], ['리포트 뷰어', ['여러 개 열기', '하나만 열기']], ['본문 제한 리포트', ['표시', '표시하지 않기']], ['다크모드', ['라이트 모드', '다크모드']]].map(sub).join('')}</div></div></div>`; }
        const grp = (h, xs) => `<div class="ls"><div class="ml">${h}</div>${xs.map(x => sn('default', 'default', x, true)).join('')}</div>`;
        // 실제 쓰는 내용: 왼쪽 메뉴 「내 정보」 패널(사용자 화면, 2026-12-01)
        return `<div class="wsb2" style="width:208px">${grp('내 정보', ['계정 관리', '플랜 관리', '결제 수단 관리', '쿠폰'])}<button type="button" class="wb wb-fill-primary wb-sm">로그아웃</button></div>`;
      },
    },
    // ── 태그 · chip ──
    'tag-basic': {
      rows: ['style · shape · type', ['fill-secondary · round', 'fill-secondary · square', 'outline · round', 'outline · round · accent', 'outline · square']],
      cols: ['size · state', ['md · default', 'md · hover', 'sm · default', 'sm · hover']], sets: ['right-icon', ['true', 'false']], wide: true,
      card: { 'style · shape · type': 'outline · round', 'size · state': 'md · default', 'right-icon': 'true' },
      render: p => {
        const r = p['style · shape · type'], [size, st] = p['size · state'].split(' · '), ic = p['right-icon'] === 'true';
        if (ic && size === 'sm' && r !== 'fill-secondary · square') return null;
        if (/accent/.test(r) && size === 'sm' && ic) return null;
        const cls = `wtg ${/fill/.test(r) ? 'fs' : 'ot'}${/square/.test(r) ? ' sq' : ''}${/accent/.test(r) ? ' ac' : ''}${size === 'sm' ? ' sm' : ''}${ic ? ' ic' : ''}${st === 'hover' ? ' is-hover' : ''}`;
        return `<span class="${cls}">삼성바이오로직스${ic ? I.x7 : ''}</span>`;
      },
    },
    'tag-market': {
      rows: ['type', ['kospi', 'kosdaq', 'konex', 'KOTC', 'unlisted', 'oversea']], cols: ['state', ['default', 'bg-none']], card: { type: 'kospi', state: 'default' },
      render: p => { const i = ['kospi', 'kosdaq', 'konex', 'KOTC', 'unlisted', 'oversea'].indexOf(p.type) + 1, L = ['코스피', '코스닥', '코넥스', 'KOTC', '비상장', '해외'][i - 1];
        return `<span class="wmk${p.state === 'bg-none' ? ' none' : ''}" style="background:var(--c-bg-tag-market-${i});color:var(--c-tx-tag-market-${i});${i === 5 ? 'border:1px solid var(--c-bd-tag-market-5);' : ''}">${L}</span>`; },
    },
    'tag-keywords': {
      rows: ['size', ['md', 'sm']], cols: ['state', ['default', 'hover', 'selected', 'selected-hover']], card: { size: 'sm', state: 'selected' },
      render: p => p.size === 'md' && /selected/.test(p.state) ? null
        : `<span class="wkw ${p.size}${/selected/.test(p.state) ? ' is-sel' : ''}${/hover/.test(p.state) ? ' is-hover' : ''}"><span class="l">분류 ·</span><span class="v">삼성전자</span>${I.x7}</span>`,
    },
    'tag-icon-best-analyst': {
      rows: ['종류', ['tag-icon-best-analyst']], cols: ['모습', ['기본']], card: { 종류: 'tag-icon-best-analyst', 모습: '기본' },
      render: () => `<span class="wba">${I.award}<span class="wtba"><b>2026 조선일보</b><span>- 반도체·전기전자·디스플레이, 특별상</span></span></span>`,
    },
    'tag-label': {
      rows: ['type', ['add', 'except']], cols: ['모습', ['기본']], card: { type: 'add', 모습: '기본' },
      render: p => `<span class="wtl"><span class="k"><span style="color:var(--c-tx-${p.type === 'add' ? 'info' : 'flat'})">${p.type === 'add' ? '포함' : '제외'}</span><span>${p.type === 'add' ? '이경민' : '삼성전자'}</span></span>${I.x7}</span>`,
    },
    'tx-best-analyst': {
      rows: ['종류', ['tx-best-analyst']], cols: ['모습', ['기본']], card: { 종류: 'tx-best-analyst', 모습: '기본' },
      render: () => `<span class="wtba"><b>2026 조선일보</b><span>- 반도체·전기전자·디스플레이, 특별상</span></span>`,
    },
    // ── 표 · 목록: 머리 칸 · 숫자 칸 (점선 = 칸 너비) ──
    'th-text': {
      rows: ['line', ['1', '2']], cols: ['selected · unit', ['false · true', 'false · false', 'true · true', 'true · false']], card: { line: '1', 'selected · unit': 'false · true' },
      render: p => thText(p.line === '2', p['selected · unit'].startsWith('true'), p['selected · unit'].endsWith('true')),
    },
    'th-lines': {
      rows: ['align', ['left', 'center', 'right']], cols: ['ordering · icon', ['false · false', 'true · false', 'false · true', 'true · true']], sets: ['line', ['1', '2']], card: { align: 'right', 'ordering · icon': 'true · false', line: '1' },
      render: p => { const [o, ic] = p['ordering · icon'].split(' · ').map(x => x === 'true'); const A = { left: 'L', center: 'C', right: 'R' }[p.align];
        const tag = o ? 'button' : 'div';
        return `<${tag} ${o ? 'type="button" data-sort="default" aria-label="라벨, 정렬 없음 — 눌러서 정렬 바꾸기"' : ''} class="wth ${A}${p.line === '2' ? ' l2' : ''}${o ? ' o' : ''}" style="border:0;font:inherit">${thText(p.line === '2', false, false)}${ic ? I.info : ''}${o ? I.ord : ''}</${tag}>`; },
    },
    'cell-num': {
      rows: ['num-state', ['default', 'up', 'down', 'flat', 'financial-down', 'link']], cols: ['align · accent', ['right · false', 'right · true', 'center · false', 'center · true']], card: { 'num-state': 'up', 'align · accent': 'right · false' },
      render: p => { const [al, ac] = p['align · accent'].split(' · '); const st = p['num-state'];
        const c = { default: 'tx-text', up: 'tx-increase', down: 'tx-decrease', flat: 'tx-flat', 'financial-down': 'tx-increase', link: 'tx-link' }[st];
        return `<div class="wcl ${al === 'right' ? 'R' : 'C'}${ac === 'true' ? ' b' : ''}" style="width:90px;color:var(--c-${c})"><span class="${st === 'link' ? 'u' : ''}">${st === 'financial-down' ? '-939' : '939'}</span></div>`; },
    },
    'cell-data': {
      rows: ['state · indent · multi', ['default', 'default · indent', 'default · indent · multi', 'cancelled', 'refunded']], cols: ['align · accent', ['left · false', 'left · true', 'center · false', 'center · true', 'right · false', 'right · true']], card: { 'state · indent · multi': 'default', 'align · accent': 'left · false' }, minCol: 150,
      render: p => {
        const [al, ac] = p['align · accent'].split(' · '), r = p['state · indent · multi'];
        const OK = { left: ['default', 'default · indent', 'default · indent · multi'], center: ['default', 'cancelled', 'refunded'], right: ['default', 'default · indent', 'default · indent · multi', 'refunded'] };
        if (!OK[al].includes(r) || (ac === 'true' && (/multi|cancel|refund/.test(r) || (al === 'center' && r !== 'default')))) return null;
        const t = { left: '좌측 정렬', center: '중앙 정렬', right: '우측 정렬' }[al];
        const ind = /indent/.test(r) ? (al === 'left' ? 'padding-left:20px;' : 'padding-right:20px;') : '';
        if (/cancel|refund/.test(r)) return `<div class="wcl C tall" style="width:100px;color:var(--c-tx-tertiary)"><span>${t}</span>${/refund/.test(r) ? '<span style="color:var(--c-tx-th-error)">refunded</span>' : ''}</div>`;
        const body = /multi/.test(r) ? '<span>18,970</span><span style="color:var(--c-tx-caption)">/</span><span style="color:var(--c-tx-decrease)">-110</span>' : `<span>${t}</span>`;
        return `<div class="wcl ${al === 'left' ? 'L' : 'R'}${ac === 'true' ? ' b' : ''}" style="width:${/multi/.test(r) ? 150 : 100}px;${ind}">${body}</div>`;
      },
    },
    'cell-date': {
      rows: ['type · position', ['date · first', 'date · mid', 'date-refund · first']], cols: ['accent', ['false', 'true']], card: { 'type · position': 'date · first', accent: 'false' },
      render: p => { const r = p['type · position'], b = p.accent === 'true'; if (/refund/.test(r) && b) return null;
        if (/refund/.test(r)) return '<div class="wcl C tall" style="width:90px;color:var(--c-tx-secondary)"><span>2026.08.03</span><span style="color:var(--c-tx-th-error)">2026.06.06 환불</span></div>';
        return `<div class="wcl C${b ? ' b' : ''}" style="width:90px;color:var(--c-${/first/.test(r) ? 'tx-secondary' : 'tx-text'})">2026.06.06</div>`; },
    },
    'td-first-text': {
      rows: ['type · state', ['default · default', 'bold · default', 'default · selected', 'bold · selected']], cols: ['info · unit', ['false · false', 'false · true', 'true · true']], sets: ['direction', ['vertical', 'horizontal']], card: { 'type · state': 'default · default', 'info · unit': 'false · true', direction: 'vertical' },
      render: p => { const [ty, st] = p['type · state'].split(' · '), [inf, un] = p['info · unit'].split(' · ').map(x => x === 'true');
        return `<span class="wtf${p.direction === 'horizontal' ? ' h' : ''}${ty === 'bold' ? ' b' : ''}${st === 'selected' ? ' sel' : ''}"><span>라벨</span>${un ? '<span class="un">(단위)</span>' : ''}${inf ? I.info : ''}</span>`; },
    },
    'cell-with-sign': {
      rows: ['state', ['present', 'previous', 'icon', 'not-rated']], cols: ['align', ['left', 'center', 'right']], card: { state: 'present', align: 'left' },
      render: p => { const ok = { left: 'present not-rated', center: 'icon previous', right: 'present previous not-rated' }[p.align].split(' ').includes(p.state); if (!ok) return null;
        const t = p.align === 'right' ? '8,819,000' : 'BUY', A = { left: 'L', center: 'C', right: 'R' }[p.align];
        return `<div class="wcl ${A}" style="width:110px;gap:6px">${/present|icon/.test(p.state) ? I.pr : ''}${/present|previous/.test(p.state) ? `<span>${t}</span>` : ''}</div>`; },
    },
    'cell-like': {
      rows: ['종류', ['cell-like']], cols: ['state', ['default', 'hover', 'selected']], card: { 종류: 'cell-like', state: 'selected' },
      render: p => `<button type="button" class="wlk${p.state === 'hover' ? ' is-hover' : p.state === 'selected' ? ' on' : ''}" ${p.state === 'default' ? 'data-tg="lk"' : 'tabindex="-1"'} aria-label="관심" aria-pressed="${p.state === 'selected'}">${I.bm}</button>`,
    },
    'pagination-btn': {
      rows: ['status', ['unselected', 'selected']], cols: ['state', ['default', 'hover', 'disabled']], card: { status: 'selected', state: 'default' },
      render: p => p.status === 'selected' && p.state === 'disabled' ? null : `<button type="button" class="wpb${p.status === 'selected' ? ' on' : ''}${p.state === 'hover' ? ' is-hover' : ''}" ${p.state === 'disabled' ? 'disabled' : ''}>1</button>`,
    },
    'pagination': {
      rows: ['type', ['first', 'last']], cols: ['모습', ['기본']], card: { type: 'last' }, wide: true,
      render: p => { const n = p.type === 'first' ? 10 : 4, fd = p.type === 'first';
        return `<div class="wpg" data-pg><span class="ar"><button type="button" class="wpa" data-pa="first" ${fd ? 'disabled' : ''} aria-label="처음">${I.pf}</button><button type="button" class="wpa" data-pa="prev" ${fd ? 'disabled' : ''} aria-label="이전">${I.pp}</button></span><span class="nl">${Array.from({ length: n }, (_, i) => `<button type="button" class="wpb${i === 0 ? ' on' : ''}" data-pgn ${i === 0 ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('')}</span><span class="ar"><button type="button" class="wpa" data-pa="next" aria-label="다음">${I.pn}</button><button type="button" class="wpa" data-pa="last" aria-label="끝">${I.pl}</button></span></div>`; },
    },
    'cell-tree': { demoNote: '화살표를 누르면 아래 줄이 펼쳐지고 접혀요.',
      rows: ['depth · tone', ['0depth · default', '1depth · default', '2depth · default', '2depth · sub']], cols: ['type · expanded · align', ['default · left', 'has-children · open · left', 'has-children · closed · left', 'default · center']], wide: true, card: { 'depth · tone': '1depth · default', 'type · expanded · align': 'has-children · open · left' },
      render: p => { const [dp, tone] = p['depth · tone'].split(' · '), c = p['type · expanded · align'], d = +dp[0];
        const has = /has-children/.test(c), C = /center/.test(c), open = /open/.test(c);
        if ((has && (d === 0 || tone === 'sub')) || (C && (d !== 1 || tone === 'sub')) || (tone === 'sub' && c !== 'default · left')) return null;
        const pl = has ? [0, 4, 14][d] : [14, 24, 34][d];
        return `<div class="wtr${tone === 'sub' ? ' sub' : ''}${has && open ? ' open' : ''}${C ? ' C' : ''}" style="${C ? '' : 'padding-left:' + pl + 'px'}">${has ? `<button type="button" data-tr aria-expanded="${open}" aria-label="하위 줄 ${open ? '접기' : '펼치기'}">${open ? I.td : I.tl}</button>` : ''}<span class="wtf"><span>라벨</span></span></div>`; },
      // 실제 쓰임: 화살표를 누르면 아래 줄이 펼쳐지고 접힘. 글자는 눌러도 안 바뀜(사용자 화면, 2026-12-01)
      demo: () => { const row = (t, kids, open) => `<div class="wtr${open ? ' open' : ''}" style="padding-left:4px"><button type="button" data-tr aria-expanded="${open}" aria-label="하위 줄 ${open ? '접기' : '펼치기'}">${open ? I.td : I.tl}</button><span class="wtf"><span>${t}</span></span></div><div class="wtk"${open ? '' : ' hidden'}>${kids.map(k => `<div class="wtr sub" style="padding-left:34px"><span class="wtf"><span>${k}</span></span></div>`).join('')}</div>`;
        const K = ['수정주가(기말)', 'EPS']; // 단위는 뺌(사용자)
        return `<div style="width:290px;border-top:1px solid var(--c-divider-gap)"><div class="wtr" style="padding-left:14px"><span class="wtf h">제품명</span></div>${row('삼성전자', K, true)}${row('WI26 반도체', K, false)}${row('코스피 전기·전자', K, false)}${row('KOSPI', K, false)}</div>`; },
    },
    'scroll-bar': {
      rows: ['type', ['normal', 'thin']], cols: ['bg · border-bt', ['true · false', 'true · true', 'false · false', 'false · true']], card: { type: 'normal', 'bg · border-bt': 'true · false' },
      // 실제로 스크롤되는 상자에 이 막대를 입힘(사용자: 그림 말고 동작되게, 2026-12-01)
      render: p => { const [bg, bt] = p['bg · border-bt'].split(' · ').map(x => x === 'true'); return `<div class="wscr ${p.type === 'thin' ? 't' : 'n'}${bg ? ' bg' : ''}${bt ? ' bt' : ''}" tabindex="0" aria-label="스크롤 예시 상자">${Array.from({ length: 14 }, (_, i) => `<p>목록 줄 ${i + 1}</p>`).join('')}</div>`; },
    },
    'cell-text-link': {
      rows: ['꾸밈', ['none', 'lock-content', 'flash', 'best-analyst', 'stock', 'link']], cols: ['read · state', ['false · default', 'false · hover', 'true · default', 'true · hover']], sets: ['align', ['left', 'center', 'right']], wide: true,
      card: { 꾸밈: 'lock-content', 'read · state': 'false · default', align: 'left' },
      render: p => {
        const k = p.꾸밈, [rd, st] = p['read · state'].split(' · '), al = p.align;
        if (al !== 'left' && k !== 'none' && !(al === 'center' && k === 'link')) return null;
        if (al === 'left' && k === 'link') return null;
        if (k === 'link' && rd === 'true') return null;
        const lead = { 'lock-content': '<span class="wlk2">본문 제한</span>', flash: I.flash, 'best-analyst': I.award, stock: '<span class="wmk" style="background:var(--c-bg-tag-market-1);color:var(--c-tx-tag-market-1)">코스피</span>' }[k] || '';
        const gap = k === 'lock-content' ? 8 : k === 'stock' ? 6 : 4;
        return `<div class="wlt ${{ left: 'L', center: 'C', right: 'R' }[al]}${rd === 'true' ? ' rd' : ''}${st === 'hover' ? ' is-hover' : ''}" style="gap:${gap}px">${lead}<span class="t">${k === 'link' ? '바로가기' : 'AI가 주도하는 생산성'}</span>${k === 'link' ? I.ext : ''}</div>`;
      },
    },
    'message-area': {
      rows: ['sub · button', ['false · false', 'true · false', 'false · true', 'true · true']], cols: ['icon-view', ['false', 'true']], card: { 'sub · button': 'true · false', 'icon-view': 'false' },
      render: p => { const [sub, bt] = p['sub · button'].split(' · ').map(x => x === 'true'), iv = p['icon-view'] === 'true';
        if (sub && iv) return null; if (sub && bt && iv) return null;
        return msg(sub ? '설명' : '', bt, iv, '메시지'); },
    },
    'empty-case': {
      rows: ['type', ['message-description', 'message', 'chart-data', 'table-data']], cols: ['모습', ['빈 화면(크기를 줄여 보여 줌)']], wide: true, card: { type: 'message' },
      render: p => { const M = { 'message-description': ['조건에 맞는 결과가 없어요.', '필터를 바꾸거나 검색어를 확인해 보세요.'], message: ['해당 기간에 예정된 일정이 없어요.', ''], 'chart-data': ['조회되는 데이터가 없어요.', ''], 'table-data': ['조회되는 데이터가 없어요.', ''] }[p.type];
        const big = /message/.test(p.type);
        return `<div class="wec" style="height:${big ? 240 : 180}px;padding-top:${big ? 70 : p.type === 'chart-data' ? 60 : 0}px;${p.type === 'table-data' ? 'align-items:center;' : ''}">${msg(M[1], false, false, M[0])}</div>`; },
    },
    // ── 모달 · 안내 ──
    'dialog': {
      rows: ['type', ['with-body', 'only-header']], cols: ['모습', ['기본']], card: { type: 'with-body' },
      render: p => `<div class="wdg">${p.type === 'with-body' ? '<div class="hd">플랜 구독이 필요한 서비스예요</div><div class="bd">플랜 구독 후 이용할 수 있어요. 서비스를 둘러보시겠어요?</div>' : '<div class="hd only">이용권 구매 후 이용할 수 있는 서비스입니다</div>'}${dAct('confirm', false, false, 'md', ['나중에 볼게요', '네, 둘러볼게요'])}</div>`,
    },
    'dialog-action': {
      rows: ['type · description · reset · size', ['confirm · false · false · md', 'alert · true · false · md', 'confirm · false · false · lg', 'alert · false · false · lg', 'confirm · false · false · sm', 'confirm · true · false · sm', 'confirm · false · true · sm', 'confirm · true · true · sm', 'alert · false · false · sm', 'alert · true · false · sm']],
      cols: ['모습', ['기본']], card: { 'type · description · reset · size': 'confirm · false · false · md' },
      render: p => { const [t, d, r, z] = p['type · description · reset · size'].split(' · ');
        const L = { md: t === 'confirm' ? ['나중에 볼게요', '서비스 둘러보기'] : ['서비스 둘러보기'], lg: t === 'confirm' ? ['취소하기', '네, 즉시 해지 할게요'] : ['변경 하기'], sm: t === 'confirm' ? ['취소', '적용'] : ['적용'] }[z];
        return dAct(t, d === 'true', r === 'true', z, L); },
    },
    'modal-header': {
      rows: ['type', ['menu', 'filter', 'popup', 'confirm']], cols: ['bottom-border', ['false', 'true']], wide: true, card: { type: 'popup', 'bottom-border': 'true' },
      render: p => { const ok = { menu: 'true', filter: 'false true', popup: 'false true', confirm: 'false' }[p.type].split(' ').includes(p['bottom-border']); if (!ok) return null;
        const t = { menu: '전체 메뉴', filter: '제공사', popup: '제공사', confirm: '구독 해지 하시겠어요?' }[p.type];
        return `<div class="wmh ${p.type}${p['bottom-border'] === 'true' ? ' bb' : ''}"><span>${t}</span><button type="button" aria-label="닫기">${I.close}</button></div>`; },
    },
    'modal-tab': {
      rows: ['type', ['line', 'tab']], cols: ['state · count', ['select · true', 'select · false', 'unselect · true', 'unselect · false']], card: { type: 'tab', 'state · count': 'select · true' },
      render: p => { const [st, ct] = p['state · count'].split(' · '), on = st === 'select';
        return `<button type="button" class="wmt ${p.type}${on ? ' on' : ''}" data-mt aria-pressed="${on}">증권사${ct === 'true' ? `<span class="n">${p.type === 'line' && on ? 18 : 8}</span>` : ''}</button>`; },
    },
    'toast': {
      rows: ['type', ['default', 'success', 'error', 'warning']], cols: ['모습', ['기본']], card: { type: 'success' },
      render: p => { const T = { default: ['', '설정 내용이 저장되었습니다.'], success: [I.tOk, '설정 내용이 저장되었습니다.'], error: [I.tErr, '다른 카드를 선택해 주세요.'], warning: [I.tWarn, '최소 1개 이상의 조건을 선택해 주세요.'] }[p.type];
        return `<div class="wto">${T[0]}<span>${T[1]}</span></div>`; },
    },
    'tooltip': {
      rows: ['type', ['default', 'add-title', 'information', 'flash', 'best-analyst', 'target-price', 'heatmap', 'chart-tooltip', 'reports']], cols: ['direction', ['top', 'bottom']], wide: true, card: { type: 'add-title', direction: 'top' },
      render: p => { const ok = { top: 'default information flash best-analyst add-title', bottom: 'default add-title target-price heatmap chart-tooltip reports' }[p.direction].split(' ').includes(p.type); if (!ok) return null;
        return `<div style="padding:8px 0">${tip(p.type, p.direction)}</div>`; },
    },
    'bubble': {
      rows: ['position', ['left', 'center', 'right', 'none']], cols: ['모습', ['기본']], card: { position: 'center' },
      render: p => `<div style="padding:8px 0"><div class="wtp bottom ${p.position}" style="width:270px;height:44px;box-sizing:border-box"></div></div>`,
    },
    // ── 콘텐츠 조각 · 탐색 · 요소 ──
    'heading-title': {
      rows: ['type', ['h2', 'h3', 'h4', 'h4 · sub', 'h5']], cols: ['link · state', ['false · default', 'true · default', 'true · hover']], card: { type: 'h2', 'link · state': 'true · default' },
      render: p => { const t = p.type.split(' ')[0], [lk, st] = p['link · state'].split(' · ');
        if (st === 'hover' && t === 'h4') return null;
        const L = { h2: '실시간 속보', h3: '종목명', h4: '서브 타이틀', h5: '타이틀' }[t];
        return `<span class="whd ${t}${lk === 'true' ? ' lk' : ''}${st === 'hover' ? ' is-hover' : ''}">${L}${lk === 'true' ? (t === 'h5' ? I.chr : I.arw) : ''}</span>`; },
    },
    'title-unit': {
      rows: ['show-title · selector · date-range', ['true · true · true', 'true · true · false', 'true · false · true', 'true · false · false', 'false · true · true', 'false · true · false', 'false · false · true', 'false · false · false']], cols: ['info-icon', ['false', 'true']], card: { 'show-title · selector · date-range': 'true · true · true', 'info-icon': 'false' },
      render: p => { const [t, sel, dr] = p['show-title · selector · date-range'].split(' · ').map(x => x === 'true'), inf = p['info-icon'] === 'true';
        if (inf && (!t || sel)) return null;
        const hd = (t || sel || (!t && !sel && !dr)) ? `<span class="hd">${t ? `<span class="tt">타이틀${inf ? I.info : ''}</span>` : ''}${sel ? '<span class="u">연결</span>' : ''}${!t && !sel && !dr ? '<span class="u">사용 기간이 지난 쿠폰은 자동으로 사라져요</span>' : ''}</span>` : '';
        return `<span class="wtu">${hd}${dr ? '<span class="u">2026.06.27 ~ 2026.06.29 기준</span>' : ''}</span>`; },
    },
    'count-unit': {
      rows: ['report-count · unit · listing-select · base-add', ['true · true · true · false', 'true · false · true · false', 'false · true · true · false', 'false · false · true · false', 'true · true · false · false', 'false · true · false · false', 'true · false · false · false', 'true · true · true · true']], cols: ['모습', ['기본']], card: { 'report-count · unit · listing-select · base-add': 'true · true · true · false' },
      render: p => { const [rc, un, ls, ba] = p['report-count · unit · listing-select · base-add'].split(' · ').map(x => x === 'true');
        if (ba) return `<span class="wcu ba"><span class="c">1,127개</span><i class="wbv" style="width:1px;height:12px"></i><span class="d">2026.06.27 ~ 2026.06.29 기준</span><i class="wbv" style="width:1px;height:12px"></i><span class="d">2026.06.27 ~ 2026.06.29 기준</span></span>`;
        return `<span class="wcu">${rc ? '<span class="c">1,127개</span>' : ''}${un ? '<span class="u">단위: 백만원, 원, %</span>' : ''}${ls ? `<button type="button" class="wvc">15개씩 보기${I.chev}</button>` : ''}</span>`; },
    },
    'linetab': {
      rows: ['종류', ['linetab']], cols: ['state', ['selected', 'unselected', 'hover', 'disabled']], card: { 종류: 'linetab', state: 'selected' },
      render: p => `<button type="button" class="wln${p.state === 'selected' ? ' on' : p.state === 'hover' ? ' is-hover' : ''}" ${p.state === 'disabled' ? 'disabled' : ''}>tab</button>`,
    },
    'tab-service-info-menu': {
      rows: ['종류', ['tab-service-info-menu']], cols: ['모습', ['기본(눌러서 고름)']], wide: true, card: { 종류: 'tab-service-info-menu' },
      render: () => `<div class="wsi" role="group" aria-label="서비스 정보 메뉴">${[1, 2, 3, 4, 5, 6, 7].map(i => `<button type="button" class="wsb3${i === 1 ? ' on' : ''}" data-sb aria-pressed="${i === 1}">Option ${i}</button>`).join('')}</div>`,
    },
    'solid-base': {
      rows: ['Selected', ['True', 'False']], cols: ['모습', ['기본']], card: { Selected: 'True' },
      render: p => `<button type="button" class="wsb3${p.Selected === 'True' ? ' on' : ''}" tabindex="-1">Option 1</button>`,
    },
    'bar-vertical': {
      rows: ['type', ['normal', 'bold']], cols: ['size', ['8', '10', '12', '14', '36']], card: { type: 'normal', size: '36' },
      render: p => p.type === 'bold' && p.size === '36' ? null : `<i class="wbv" style="width:${p.type === 'bold' ? 2 : 1}px;height:${p.size}px"></i>`,
    },
    'title': {
      rows: ['size', ['19', '15']], cols: ['help-icon', ['true', 'false']], card: { size: '19', 'help-icon': 'true' },
      render: p => `<span class="wtl2" style="font-size:${p.size}px">title${p['help-icon'] === 'true' ? I.infoO.replace(/width="18" height="18"/, p.size === '15' ? 'width="16" height="16"' : 'width="18" height="18"') : ''}</span>`,
    },
    // ── 옆 메뉴(레일 아이콘을 누르면 펼침 · 접힘) ──
    // 옆 메뉴 아이콘 단추(사용자 12-01: 그림 → 실제 부품)
    'menu-ui-icon': { rows: ['state', ['default', 'hover', 'selected']], cols: ['모습', ['기본']], card: { state: 'selected' },
      render: p => mItem('전체 메뉴', p.state === 'selected').replace('class="wmi', `class="wmi${p.state === 'hover' ? ' is-hover' : ''}`) },
    'menu/menu-left': {
      rows: ['모습', ['높이를 줄여 보여 줌']], cols: ['state', ['collapsed', 'expand']], wide: true, card: { state: 'collapsed' }, // 사용자(12-01): 좌우로, 줄 제목 칸 없이 촘촘히
      custom: true, customNote: '칸은 state예요. 높이를 줄여 보여 줘요.', html: () => sideRow([['collapsed', sideL(false)], ['expand', sideL(true)]]),
      render: p => sideL(p.state === 'expand'),
    },
    'menu/menu-right': {
      rows: ['모습', ['높이를 줄여 보여 줌']], cols: ['state', ['collapsed', 'expand-menu-feed', 'expand-menu-favorite']], wide: true, card: { state: 'collapsed' }, // 사용자(12-01): 좌우로, 줄 제목 칸 없이 촘촘히
      custom: true, customNote: '칸은 state예요. 높이를 줄여 보여 줘요.', html: () => sideRow([['collapsed', sideR('collapsed')], ['expand-menu-feed', sideR('feed')], ['expand-menu-favorite', sideR('favorite')]]),
      render: p => sideR(p.state.replace('expand-menu-', '')),
    },
    'service-tab': {
      rows: ['sub-tab', ['true', 'false']], cols: ['모습', ['기본(눌러서 고름)']], wide: true, card: { 'sub-tab': 'false' },
      render: p => { const T = ['전체', '기업', '산업', '경제', '주식', '채권', '해외', '파생', '펀드∙ETF', '기타'], S = ['전체', '기업', '기업전략', '신규상장', 'IPO전략', '비상장', 'IR리포트', '스몰캡'];
        return `<div class="wst${p['sub-tab'] === 'true' ? ' sub' : ''}"><div class="mr"><div class="tg">${T.map((t, i) => `<button type="button" class="wtb${i === 1 ? ' on' : ''}" data-grp="t" aria-pressed="${i === 1}">${t}</button>`).join('')}</div><div class="rt"><span>1,127개</span><button type="button" class="wvc">15개씩 보기${I.chev}</button></div></div>${p['sub-tab'] === 'true' ? `<div class="sr">${S.map((t, i) => `<button type="button" class="wss${i === 0 ? ' on' : ''}" data-grp="s">${t}</button>`).join('')}</div>` : ''}</div>`; },
    },
    'tab': {
      rows: ['종류', ['tab']], cols: ['state', ['selected', 'unselected', 'hover', 'with-label', 'label-selected']], card: { 종류: 'tab', state: 'selected' },
      render: p => `<button type="button" class="wtb${/selected/.test(p.state) && p.state !== 'unselected' ? ' on' : ''}${p.state === 'hover' ? ' is-hover' : ''}" tabindex="-1">전체${/label/.test(p.state) ? I.nw : ''}</button>`,
    },
    'service-sub-tab-btn': {
      rows: ['종류', ['service-sub-tab-btn']], cols: ['state', ['selected', 'unselected', 'hover', 'disabled']], card: { 종류: 'service-sub-tab-btn', state: 'selected' },
      render: p => `<button type="button" class="wss${p.state === 'selected' ? ' on' : p.state === 'hover' ? ' is-hover' : ''}" ${p.state === 'disabled' ? 'disabled' : 'tabindex="-1"'}>menu</button>`,
    },
  };

const MI = {"전체 메뉴": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M4.16 3.33H7.50C7.96 3.33 8.33 3.70 8.33 4.16V7.50C8.33 7.96 7.96 8.33 7.50 8.33H4.16C3.70 8.33 3.33 7.96 3.33 7.50V4.16C3.33 3.70 3.70 3.33 4.16 3.33Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/> <path d=\"M12.49 3.33H15.83C16.29 3.33 16.66 3.70 16.66 4.16V7.50C16.66 7.96 16.29 8.33 15.83 8.33H12.49C12.03 8.33 11.66 7.96 11.66 7.50V4.16C11.66 3.70 12.03 3.33 12.49 3.33Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/> <path d=\"M4.16 11.66H7.50C7.96 11.66 8.33 12.03 8.33 12.49V15.83C8.33 16.29 7.96 16.66 7.50 16.66H4.16C3.70 16.66 3.33 16.29 3.33 15.83V12.49C3.33 12.03 3.70 11.66 4.16 11.66Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/> <path d=\"M12.49 11.66H15.83C16.29 11.66 16.66 12.03 16.66 12.49V15.83C16.66 16.29 16.29 16.66 15.83 16.66H12.49C12.03 16.66 11.66 16.29 11.66 15.83V12.49C11.66 12.03 12.03 11.66 12.49 11.66Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></svg>", "즐겨찾기": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M9.99 14.79L4.85 17.49L5.83 11.76L1.67 7.71L7.42 6.87L9.99 1.66L12.56 6.87L18.31 7.71L14.14 11.76L15.13 17.49L9.99 14.79Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></svg>", "리포트": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M16.66 3.60C16.99 3.60 17.26 3.86 17.26 4.20V14.98C17.26 15.41 17.26 15.78 17.24 16.07C17.21 16.38 17.15 16.67 17.00 16.94C16.78 17.34 16.44 17.66 16.03 17.86C15.75 17.99 15.46 18.05 15.14 18.07C14.83 18.10 14.44 18.10 13.98 18.10H6.5C6.16 18.10 5.90 17.83 5.90 17.5C5.90 17.16 6.16 16.90 6.5 16.90H13.98C14.46 16.90 14.79 16.89 15.05 16.87C15.29 16.86 15.42 16.82 15.50 16.78C15.70 16.68 15.85 16.53 15.95 16.36C15.99 16.29 16.02 16.19 16.04 15.97C16.06 15.74 16.06 15.43 16.06 14.98V4.20C16.06 3.86 16.33 3.60 16.66 3.60ZM14.19 1.20C14.35 1.20 14.51 1.26 14.62 1.37C14.73 1.48 14.79 1.64 14.79 1.80V14.80C14.79 15.13 14.53 15.40 14.19 15.40H3.19C2.86 15.40 2.59 15.13 2.59 14.80V1.80C2.59 1.46 2.86 1.20 3.19 1.20H14.19ZM3.79 14.20H13.59V2.40H3.79V14.20ZM11.19 10.90C11.53 10.90 11.79 11.16 11.79 11.5C11.79 11.83 11.53 12.09 11.19 12.09H6.19C5.86 12.09 5.59 11.83 5.59 11.5C5.59 11.16 5.86 10.90 6.19 10.90H11.19ZM11.19 7.90C11.53 7.90 11.79 8.16 11.79 8.5C11.79 8.83 11.53 9.09 11.19 9.09H6.19C5.86 9.09 5.59 8.83 5.59 8.5C5.59 8.16 5.86 7.90 6.19 7.90H11.19ZM11.19 4.90C11.53 4.90 11.79 5.16 11.79 5.5C11.79 5.83 11.53 6.09 11.19 6.09H6.19C5.86 6.09 5.59 5.83 5.59 5.5C5.59 5.16 5.86 4.90 6.19 4.90H11.19Z\" fill=\"currentColor\"/></svg>", "분석": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M10 2.5C5.85 2.5 2.5 5.85 2.5 10C2.5 14.14 5.85 17.5 10 17.5C14.14 17.5 17.5 14.14 17.5 10M10 2.5C14.14 2.5 17.5 5.85 17.5 10M15 15.41L10 10V2.5M17.5 10H10\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></svg>", "탐색": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M16.56 16.56L13.75 13.75M8.12 17.5H5.49C4.44 17.5 3.92 17.5 3.52 17.29C3.17 17.11 2.88 16.82 2.70 16.47C2.5 16.07 2.5 15.55 2.5 14.50V5.50C2.5 4.45 2.5 3.92 2.70 3.52C2.88 3.17 3.17 2.88 3.52 2.70C3.92 2.5 4.45 2.5 5.50 2.5H14.50C15.55 2.5 16.07 2.5 16.47 2.70C16.82 2.88 17.11 3.17 17.29 3.52C17.5 3.92 17.5 4.44 17.5 5.49V8.12M11.40 14.68C9.59 14.68 8.12 13.21 8.12 11.40C8.12 9.59 9.59 8.12 11.40 8.12C13.21 8.12 14.68 9.59 14.68 11.40C14.68 13.21 13.21 14.68 11.40 14.68Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></svg>", "내 관심": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M14.33 17.83L17.12 15.09C17.29 14.93 17.43 14.73 17.52 14.51C17.61 14.29 17.66 14.05 17.66 13.81C17.66 13.57 17.62 13.34 17.52 13.12C17.43 12.90 17.29 12.70 17.12 12.53C16.78 12.19 16.31 12.00 15.82 12.00C15.33 12.00 14.87 12.19 14.52 12.53L14.33 12.71L14.14 12.53C13.80 12.19 13.33 12.00 12.84 12C12.36 11.99 11.89 12.18 11.54 12.52C11.37 12.69 11.23 12.89 11.14 13.11C11.04 13.33 11.00 13.56 11 13.80C10.99 14.04 11.04 14.28 11.13 14.50C11.23 14.72 11.36 14.91 11.53 15.08L14.33 17.83Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/> <path d=\"M7.98 17C3 17 3 17 3 17V2H15.4C15.4 2 15.4 4.96 15.4 8.74\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/> <path d=\"M6.5 12.16H8.23M6.5 8.83H11.7M6.5 5.5H11.7\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></svg>", "사전 예약": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M14.35 3C15.34 3.00 16.18 3.68 16.43 4.63L16.43 4.64L18.93 14.78H18.93C19.26 16.13 18.25 17.47 16.84 17.47H7.46C6.48 17.47 5.61 16.80 5.38 15.83V15.83L3.48 8.13L2.20 15.28C2.14 15.80 2.55 16.27 3.10 16.27H3.51C3.85 16.27 4.11 16.54 4.11 16.87C4.11 17.20 3.85 17.47 3.51 17.47H3.10C1.83 17.47 0.85 16.36 1.01 15.11L1.02 15.08L2.82 5.01C2.89 3.91 3.79 3.00 4.96 3H14.35ZM4.96 4.19C4.46 4.19 4.07 4.58 4.02 5.04C4.02 5.07 4.02 5.10 4.01 5.12C4.01 5.21 4.02 5.30 4.04 5.39L4.04 5.40L6.54 15.54V15.54C6.65 15.97 7.03 16.27 7.46 16.27H16.84C17.45 16.27 17.92 15.68 17.77 15.07L17.77 15.07L15.27 4.93C15.15 4.49 14.77 4.19 14.35 4.19H4.96ZM13.52 7.75C13.75 7.52 14.13 7.52 14.37 7.76C14.60 7.99 14.60 8.37 14.37 8.60L10.83 12.13C10.60 12.36 10.22 12.36 9.98 12.13L8.23 10.37C7.99 10.14 7.99 9.76 8.23 9.52C8.46 9.29 8.84 9.29 9.07 9.52L10.41 10.86L13.52 7.75Z\" fill=\"currentColor\"/></svg>", "설정": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M5.30 4.40C6.28 4.96 7.50 4.25 7.50 3.13C7.50 2.32 8.15 1.66 8.96 1.66H11.03C11.84 1.66 12.50 2.32 12.50 3.13C12.50 4.25 13.72 4.96 14.69 4.40C15.39 3.99 16.29 4.23 16.70 4.93L17.73 6.72C18.14 7.43 17.89 8.32 17.19 8.73C16.22 9.29 16.22 10.70 17.19 11.26C17.89 11.67 18.14 12.56 17.73 13.27L16.70 15.06C16.29 15.76 15.39 16.00 14.69 15.59C13.72 15.03 12.50 15.73 12.50 16.86C12.50 17.67 11.84 18.33 11.03 18.33H8.96C8.15 18.33 7.50 17.67 7.50 16.86C7.50 15.73 6.28 15.03 5.30 15.59C4.60 16.00 3.70 15.76 3.30 15.06L2.26 13.27C1.86 12.56 2.10 11.67 2.80 11.26C3.78 10.70 3.78 9.29 2.80 8.73C2.10 8.32 1.86 7.43 2.26 6.72L3.30 4.93C3.70 4.23 4.60 3.99 5.30 4.40ZM13.33 9.99C13.33 11.84 11.84 13.33 10.00 13.33C8.16 13.33 6.66 11.84 6.66 9.99C6.66 8.15 8.16 6.66 10.00 6.66C11.84 6.66 13.33 8.15 13.33 9.99Z\" stroke-width=\"1.2\" stroke=\"currentColor\"/></svg>", "내 정보": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M15.99 16.95V15.43C15.99 14.63 15.67 13.86 15.10 13.29C14.54 12.73 13.77 12.41 12.96 12.41H6.91C6.11 12.41 5.34 12.73 4.77 13.29C4.20 13.86 3.88 14.63 3.88 15.43V16.95M12.96 6.36C12.96 8.03 11.61 9.38 9.94 9.38C8.27 9.38 6.91 8.03 6.91 6.36C6.91 4.68 8.27 3.33 9.94 3.33C11.61 3.33 12.96 4.68 12.96 6.36Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></svg>", "오늘의 픽": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M12.65 2.5C14.05 2.50 15.01 3.79 15.09 5.18C16.06 5.61 16.69 6.70 16.69 7.86V7.93C17.54 8.46 18.09 9.43 18.09 10.50V14.69C18.09 16.32 16.82 17.69 15.19 17.69H4.80C3.17 17.69 1.90 16.32 1.90 14.69V10.50C1.90 9.51 2.36 8.62 3.09 8.07V7.86C3.09 6.62 3.81 5.46 4.91 5.10C5.01 3.74 5.97 2.50 7.34 2.5H12.65ZM4.80 8.69C3.88 8.69 3.09 9.48 3.09 10.50V14.69C3.09 15.71 3.88 16.5 4.80 16.5H15.19C16.11 16.5 16.90 15.71 16.90 14.69V10.50C16.90 9.48 16.11 8.69 15.19 8.69H4.80ZM5.60 6.19C5.04 6.19 4.44 6.71 4.32 7.54C4.48 7.51 4.64 7.5 4.80 7.5H15.19C15.28 7.5 15.37 7.50 15.47 7.51C15.33 6.69 14.74 6.19 14.19 6.19H5.60ZM7.34 3.69C6.83 3.69 6.26 4.18 6.12 5H13.87C13.73 4.18 13.16 3.69 12.65 3.69H7.34Z\" fill=\"currentColor\"/></svg>", "관심 설정": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M16.34 4.60C15.97 4.23 15.54 3.93 15.06 3.73C14.58 3.53 14.07 3.42 13.55 3.42C13.03 3.42 12.52 3.53 12.04 3.73C11.56 3.93 11.12 4.23 10.76 4.60L9.99 5.38L9.23 4.60C8.49 3.85 7.49 3.42 6.44 3.42C5.40 3.42 4.39 3.85 3.65 4.60C2.91 5.36 2.5 6.38 2.5 7.45C2.5 8.51 2.91 9.54 3.65 10.29L4.41 11.07L9.99 16.76L15.58 11.07L16.34 10.29C16.71 9.92 17.00 9.47 17.19 8.99C17.39 8.50 17.5 7.98 17.5 7.45C17.5 6.92 17.39 6.40 17.19 5.91C17.00 5.42 16.71 4.98 16.34 4.60V4.60Z\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"currentColor\"/></svg>", "서비스 정보": "<svg width=\"20\" height=\"20\" viewBox=\"0 0 20 20\" fill=\"none\" aria-hidden=\"true\"><path d=\"M9.99 1.48C11.84 1.48 13.29 1.48 14.42 1.63C15.56 1.78 16.47 2.10 17.18 2.81C17.89 3.52 18.21 4.43 18.36 5.57C18.51 6.70 18.51 8.15 18.51 10C18.51 11.84 18.51 13.29 18.36 14.42C18.21 15.56 17.89 16.47 17.18 17.18C16.47 17.89 15.56 18.21 14.42 18.36C13.29 18.51 11.84 18.51 9.99 18.51C8.15 18.51 6.70 18.51 5.57 18.36C4.43 18.21 3.52 17.89 2.81 17.18C2.10 16.47 1.78 15.56 1.63 14.42C1.48 13.29 1.48 11.84 1.48 10C1.48 8.15 1.48 6.70 1.63 5.57C1.78 4.43 2.10 3.52 2.81 2.81C3.52 2.10 4.43 1.78 5.57 1.63C6.70 1.48 8.15 1.48 9.99 1.48ZM9.99 2.68C8.11 2.68 6.76 2.68 5.73 2.82C4.72 2.95 4.11 3.21 3.66 3.66C3.21 4.11 2.95 4.72 2.82 5.73C2.68 6.76 2.68 8.11 2.68 10C2.68 11.88 2.68 13.23 2.82 14.26C2.95 15.27 3.21 15.88 3.66 16.33C4.11 16.78 4.72 17.04 5.73 17.17C6.76 17.31 8.11 17.31 9.99 17.31C11.88 17.31 13.23 17.31 14.26 17.17C15.27 17.04 15.88 16.78 16.33 16.33C16.78 15.88 17.03 15.27 17.17 14.26C17.31 13.23 17.31 11.88 17.31 10C17.31 8.11 17.31 6.76 17.17 5.73C17.03 4.72 16.78 4.11 16.33 3.66C15.88 3.21 15.27 2.95 14.26 2.82C13.23 2.68 11.88 2.68 9.99 2.68ZM10 8.88C10.38 8.88 10.70 9.19 10.70 9.58V13.33C10.70 13.71 10.38 14.03 10 14.03C9.61 14.03 9.29 13.71 9.29 13.33V9.58C9.29 9.19 9.61 8.88 10 8.88ZM10 5.76C10.49 5.76 10.90 6.17 10.90 6.66V6.67C10.90 7.17 10.49 7.57 10 7.57C9.50 7.57 9.09 7.17 9.09 6.67V6.66C9.09 6.17 9.50 5.76 10 5.76Z\" fill=\"currentColor\"/></svg>"};
  const mItem = (n, on, key) => `<button type="button" class="wmi${on ? ' on' : ''}" ${key ? `data-mn="${key}" ${key === 'sel' ? `aria-pressed="${on}"` : `aria-expanded="${on}"`}` : ''}><span class="bx">${MI[n] || ''}</span>${n}</button>`;
  // 옆 메뉴 상태들을 좌우로(머리 = state 이름)
  const sideRow = list => `<div class="lv-side">${list.map(([k, h]) => `<div class="lv-side-c"><div class="lv-h">${k}</div><div class="lv-side-b">${h}</div></div>`).join('')}</div>`;
  function sideL(open) {
    const A = ['기업 스냅샷', '비즈니스 현황', '재무제표', '재무비율', '투자지표', '컨센서스', '지분분석', '업종분석', '금감원 공시', '거래소 공시'];
    const it = t => `<div class="it">${t}${I.bm.replace('width="16" height="16"', 'width="14" height="14"')}</div>`;
    return `<div class="wmn L${open ? ' open' : ''}"><div class="rail"><div class="grp">${mItem('전체 메뉴', false)}<span class="dv"></span></div><div class="grp">${['즐겨찾기', '리포트', '분석', '탐색', '내 관심'].map(n => mItem(n, open && n === '분석', n === '분석' ? 'pn' : 'sel')).join('')}</div><div class="sp"></div><div class="grp">${mItem('사전 예약', false)}<span class="dv dv2"></span>${['설정', '내 정보'].map(n => mItem(n, false)).join('')}</div></div>
      <div class="pn"><div class="pt">분석</div><div class="sc"><div class="ct">기업분석</div>${A.map(it).join('')}</div><div class="sc"><div class="ct">섹터분석</div>${it('섹터 동향')}${it('섹터 스냅샷')}</div></div></div>`;
  }
  function sideR(mode) {
    const rk = (i, t) => `<div class="rk"><b>${i}</b>${I.pr}<span>${t}</span></div>`;
    const feed = `<div class="hd"><span class="t">오늘의 픽</span><span><small>2026년 6월 24일 수요일</small><small>10:00 기준</small></span></div>
      <div class="sc"><div class="ct">요즘 많이 찾는 산업</div>${['자동차', '화장품', '증권', '에너지', '반도체와반도체장비'].map((t, i) => rk(i + 1, t)).join('')}</div>
      <div class="sc"><div class="ct">투자자들이 주목하는 종목</div>${['삼성전기', 'SK스퀘어', '티로보틱스', '제일기획', 'LG이노텍'].map((t, i) => rk(i + 1, t)).join('')}</div>`;
    const fav = `<div class="hd"><span class="t">관심 리스트</span><small style="color:var(--c-tx-tertiary)">편집</small></div>
      <div style="padding:10px 8px"><div class="wsg" style="display:flex"><button type="button" class="wsb" style="flex:1" data-seg aria-pressed="true">종목 <span class="n">100</span></button><button type="button" class="wsb" style="flex:1" data-seg aria-pressed="false">애널리스트 <span class="n">10</span></button></div></div>
      <div class="em">관심 있는 종목을 설정해두면 [내 관심 > 관심 리스트]에서 모아 볼 수 있어요.<button type="button" class="ad">${I.more}추가하기</button></div>`;
    const open = mode === 'feed' || mode === 'favorite';
    return `<div class="wmn R${open ? ' open' : ''}" data-mode="${mode}"><div class="pn" data-p="feed" style="${mode === 'favorite' ? 'display:none' : ''}">${feed}</div><div class="pn" data-p="favorite" style="${mode !== 'favorite' ? 'display:none' : ''}">${fav}</div>
      <div class="rail"><div class="grp">${mItem('오늘의 픽', mode === 'feed', 'feed')}${mItem('관심 설정', mode === 'favorite', 'favorite')}</div><div class="sp"></div><div class="grp">${mItem('서비스 정보', false)}</div></div></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-mn]'); if (!b) return;
    const w = b.closest('.wmn'), k = b.dataset.mn;
    if (w.classList.contains('L')) { if (k === 'pn') { const o = !w.classList.contains('open'); w.classList.toggle('open', o); b.classList.toggle('on', o); b.setAttribute('aria-expanded', o); } else { const on = !b.classList.contains('on'); w.querySelectorAll('.wmi').forEach(x => { x.classList.toggle('on', x === b && on); if (x.dataset.mn === 'sel') x.setAttribute('aria-pressed', x === b && on); if (x.dataset.mn === 'pn') x.setAttribute('aria-expanded', false); }); w.classList.remove('open'); } return; }
    const cur = w.dataset.mode, nx = cur === k ? 'collapsed' : k; w.dataset.mode = nx;
    w.classList.toggle('open', nx !== 'collapsed');
    w.querySelectorAll('[data-p]').forEach(pn => { pn.style.display = pn.dataset.p === nx ? '' : 'none'; });
    w.querySelectorAll('[data-mn]').forEach(x => { x.classList.toggle('on', x.dataset.mn === nx); x.setAttribute('aria-expanded', x.dataset.mn === nx); });
  });
  function msg(desc, btn, icon, m) {
    const head = `<div class="g">${icon ? '<img src="assets/components/icon--wise-nodata.png" alt="" style="height:48px;width:auto">' : ''}<span class="m">${m}</span>${desc ? `<span class="d">${desc}</span>` : ''}</div>`;
    return `<div class="wem${btn ? ' bt' : ''}">${head}${btn ? '<button type="button" class="wb wb-fill-primary wb-sm">관심 설정하기</button>' : ''}</div>`;
  }
  function dAct(t, desc, reset, z, L) {
    const sz = z === 'lg' ? 'lg' : z === 'md' ? 'sm' : 'xs';
    const btns = (t === 'confirm' ? `<button type="button" class="wb wb-ot-primary wb-${sz}">${L[0]}</button>` : '') + `<button type="button" class="wb wb-fill-primary wb-${sz}">${L[L.length - 1]}</button>`;
    const rs = reset ? `<button type="button" class="wb wb-ui wb-ui-reset-filters">${I.reset}<span>초기화</span></button>` : '';
    if (z === 'sm') return `<div class="wda sm">${desc ? '<span class="ds">description</span>' : ''}<div class="ba">${rs}${btns}</div></div>`;
    return `<div class="wda ${z}"><div class="ba">${btns}</div></div>`;
  }
  function tip(t, dir) {
    const rw = (l, v, pre) => `<div class="rw"><span class="lb" style="display:inline-flex;align-items:center;gap:6px">${pre || ''}${l}</span><span class="vl">${v}</span></div>`;
    const sq = c => `<i style="width:10px;height:10px;border-radius:2px;background:${c};display:inline-block"></i>`;
    const B = {
      default: '<span>정보를 제공합니다.</span>',
      'add-title': '<span class="tt">타이틀</span><span class="sb">정보를 제공합니다.</span>',
      information: '<span class="tt">타이틀</span><span class="hr"></span><span class="ds">정보를 제공합니다.</span>',
      flash: '<span>빠른 제공을 위해 실시간 업데이트된 리포트예요.<br>지금은 제목, 요약, 분류가 확정되지 않았어요.<br>10분 이내로 확정되어 최종 등록될 예정이에요.</span><span class="cp">*업데이트 과정에서 시차가 발생할 수 있어요.</span>',
      'best-analyst': Array(3).fill('<span class="wtba"><b>2026 조선일보</b><span>- 반도체·전기전자·디스플레이, 특별상</span></span>').join(''),
      'target-price': '<span class="tt">타이틀</span><div class="rw"><span><span class="un">○ 이전</span> <b class="lb" style="font-weight:600">HOLD</b></span><span class="cp">2026.07.04</span></div><div class="rw"><span><span class="un">● 현재</span> <b class="lb" style="font-weight:600">STRONG BUY</b></span><span class="cp">2026.07.11</span></div>',
      heatmap: '<span class="tt">타이틀</span>' + rw('WICS 지수', '11,953.98') + rw('전일 대비 등락률', '+2.01%') + rw('시총 합계', '3,619,872,584백만원') + rw('시장 비중', '60.65%'),
      'chart-tooltip': '<span class="tt">타이틀</span>' + rw('반도체와반도체장비 (소분류)', '4.84', sq('#f0384c')) + rw('IT (상위 대분류)', '2.45', sq('#4c7cf0')) + rw('KOSPI', '1.31', sq('#2fbfc8')) + rw('KOSDAQ', '-2.32', sq('#7bd389')) + rw('ETC', '-2.32', '<i style="width:10px;height:2px;background:#9b6cf0;display:inline-block"></i>'),
      reports: '<span class="tt">타이틀 <span class="un" style="font-weight:400">(주간 발간)</span></span>' + rw('기업 리포트', '15건', sq('#f0384c')) + rw('산업 리포트', '4건', sq('#4c7cf0')) + '<span class="hr"></span>' + rw('합계', '19건'),
    }[t];
    return `<div class="wtp ${dir}">${B}</div>`;
  }
  function thText(two, sel, unit) {
    const un = unit ? '<span class="un">(단위)</span>' : '';
    return two ? `<span class="wtt l2${sel ? ' sel' : ''}"><span>라벨</span><span class="r2"><span>2라벨</span>${un}</span></span>` : `<span class="wtt${sel ? ' sel' : ''}"><span>라벨</span>${un}</span>`;
  }

  // 목록 칸(contents-list-item) · 옆 메뉴 칸(snb-menu-list-item). live = 마우스를 올리면 실제로 바뀌는 칸
  function li(type, st, text, live) {
    const sel = /selected/.test(st), ck = type === 'with-checkbox';
    const cls = `wli${type === 'borderless' ? ' bl' : ''}${ck ? ' ck' : ''}${sel ? ' is-sel' : ''}${/hover/.test(st) ? ' is-hover' : ''}`;
    const box = ck ? `<span class="wc" data-s="${sel ? 'checked' : 'unchecked'}" style="pointer-events:none"><span class="bx">${sel ? I.chk : ''}</span></span>` : '';
    return `<button type="button" class="${cls}" ${live ? '' : 'tabindex="-1"'}>${box}<span class="tx">${text}</span>${type === 'with-trailingicon' ? I.award : ''}</button>`;
  }
  function sn(type, st, text, live) {
    const ck = /checkbox/.test(type), sel = /selected/.test(st);
    const cls = `wsn${ck ? ' ck' : ''}${sel ? ' is-sel' : ''}${/hover/.test(st) ? ' is-hover' : ''}`;
    const lead = type === 'with-icon' ? I.lup : type === 'with-icon-submenus' ? I.sup : '';
    const box = ck ? '<span class="wc" data-s="unchecked" style="pointer-events:none"><span class="bx"></span></span>' : '';
    return `<button type="button" class="${cls}" ${st === 'disabled' ? 'disabled' : live ? '' : 'tabindex="-1"'}>${box}${lead}${type === 'with-checkbox-bullet' ? '<span class="bu"></span>' : ''}<span class="tx">${text}</span>${/submenus/.test(type) ? I.larr : ''}</button>`;
  }

  function seg(n, sel, label, cls) {
    return `<div class="wsg" role="group">${Array.from({ length: n }, (_, i) => `<button type="button" class="wsb${cls ? ' ' + cls : ''}" data-seg aria-pressed="${i + 1 === sel}">${label}</button>`).join('')}</div>`;
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-seg]'); if (!b) return; b.parentElement.querySelectorAll('[data-seg]').forEach(x => x.setAttribute('aria-pressed', x === b)); });

  // 로고 크기 줄 · 쓰임 예시
  function logoSizes(slug, sizes, shape) {
    const r = n => shape === 'circle' ? '50%' : Math.round(n * 0.22) + 'px';
    return `<p class="mb-2 font-mono text-[13px] font-semibold">${shape === 'circle' ? '채팅 프로필 — 원형으로 잘라 써요' : '앱 아이콘 — 모서리 둥근 정사각형'}</p>
      <div class="lv-grid" style="grid-template-columns:repeat(${sizes.length},auto)">${sizes.map(n => `<div class="lv-h text-center">${n}px</div>`).join('')}
      ${sizes.map(n => `<div class="lv-c" style="align-items:flex-end"><img src="assets/logos/${slug}.png?v=20261207a" alt="${n}px" width="${n}" height="${n}" style="border-radius:${r(n)}"></div>`).join('')}</div>`;
  }
  function favicon() {
    const sz = [48, 32, 16];
    return `<p class="mb-2 mt-6 font-mono text-[13px] font-semibold">파비콘 — 브라우저 탭 · 즐겨찾기에 보이는 작은 아이콘</p>
      <div class="lv-grid" style="grid-template-columns:repeat(${sz.length},auto) 2fr">${sz.map(n => `<div class="lv-h text-center">${n}px</div>`).join('')}<div class="lv-h">브라우저 탭에서(16px)</div>
      ${sz.map(n => `<div class="lv-c"><img src="assets/logos/wr-web-icon.png?v=20261207a" alt="${n}px" width="${n}" height="${n}" style="border-radius:${Math.max(2, Math.round(n * 0.18))}px"></div>`).join('')}
      <div class="lv-c" style="justify-content:flex-start"><div style="display:flex;align-items:flex-end;gap:2px;padding:6px 8px 0;background:var(--bd-light);border-radius:10px 10px 0 0;width:100%;max-width:360px">
        <div style="display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;background:var(--bg-primary,#fff);border-radius:8px 8px 0 0;font-size:12px;min-width:0;flex:1"><img src="assets/logos/wr-web-icon.png?v=20261207a" alt="" width="16" height="16" style="border-radius:3px;flex:none"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">와이즈리포트 | 리포트 통합조회</span><span style="margin-left:auto;opacity:.5">×</span></div>
        <div style="width:28px;height:28px;display:grid;place-items:center;opacity:.5">+</div></div></div></div>`;
  }
  function chatMock() {
    return `<p class="mb-2 mt-6 font-mono text-[13px] font-semibold">채팅 창에서 — 40px 원형</p>
      <div class="lv-grid"><div class="lv-c" style="justify-content:flex-start;gap:10px;align-items:flex-start">
        <img src="assets/logos/wr-channel-icon.png?v=20261207a" alt="" width="40" height="40" style="border-radius:50%;flex:none">
        <div><p style="font-size:13px;font-weight:600;margin:0 0 4px">와이즈리포트</p><p style="display:inline-block;margin:0;padding:10px 14px;border-radius:4px 14px 14px 14px;background:var(--bg-area);font-size:14px">안녕하세요. 무엇을 도와드릴까요?</p></div>
      </div></div>`;
  }

  // snb-list-box with-submenus: 줄에 0.15초 머물면 그 줄 하위 메뉴로 바뀜(비스듬히 하위 메뉴로 가다 다른 줄을 스쳐도 안 바뀜), 하위 메뉴에 들어가면 그대로, 키보드 초점은 바로
  let srT;
  const srOpen = r => { if (!r || r.classList.contains('open')) return; r.parentElement.querySelectorAll(':scope > .srw').forEach(x => { x.classList.toggle('open', x === r); x.querySelector(':scope > .wsn').setAttribute('aria-expanded', x === r); }); };
  document.addEventListener('mouseover', e => {
    if (e.target.closest('.wsbw .sm')) { clearTimeout(srT); return; }
    const w = e.target.closest('.wsbw .srw > .wsn'); if (!w) return;
    clearTimeout(srT); srT = setTimeout(() => srOpen(w.parentElement), 150);
  });
  document.addEventListener('focusin', e => { const w = e.target.closest('.wsbw .srw'); if (w) { clearTimeout(srT); srOpen(w); } });
  // 선택 부품 default 칸: 눌러서 바뀜(checkbox · radio · switch)
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-tg]'); if (!b || b.disabled) return;
    const k = b.dataset.tg;
    if (k === 'sel') { b.setAttribute('aria-pressed', b.classList.toggle('is-sel')); return; }
    if (k === 'box') { b.setAttribute('aria-pressed', b.classList.toggle('is-sel')); const ph = b.querySelector('.ph'); if (ph) { b.dataset.ph = ph.outerHTML; ph.outerHTML = '반도체와반도체장비'; } else if (b.dataset.ph) { const sp = [...b.querySelectorAll('span')].pop(); sp.innerHTML = b.dataset.ph; } return; }
    if (k === 'lk') { b.setAttribute('aria-pressed', b.classList.toggle('on')); return; }
    if (k === 'sw') { const on = b.dataset.on !== 'true'; b.dataset.on = on; b.setAttribute('aria-checked', on); return; }
    if (k === 'rd') { b.dataset.s = b.dataset.s === 'selected' ? 'unselected' : 'selected'; b.setAttribute('aria-checked', b.dataset.s === 'selected'); return; }
    if (k === 'cr') { b.dataset.s = b.dataset.s === 'checked' ? 'unchecked' : 'checked'; b.setAttribute('aria-checked', b.dataset.s === 'checked'); return; }
    if (k === 'cb') { const on = b.dataset.s !== 'checked'; b.dataset.s = on ? 'checked' : 'unchecked'; b.setAttribute('aria-checked', on); b.querySelector('.bx').innerHTML = on ? I.chk : ''; }
  });

  document.addEventListener('click', e => {
    // 상위 부품 안의 요소 동작: th-lines 머리 칸을 누르면 정렬(기본 → 내림 → 올림) · th-text 고른 색, cell-tree 의 td-first-text 를 누르면 고른 색
    const so = e.target.closest('[data-sort]'); if (so) { const nx = { default: 'desc', desc: 'asc', asc: 'default' }[so.dataset.sort]; so.dataset.sort = nx; const ic = so.querySelector('.word'); if (ic) ic.outerHTML = nx === 'desc' ? I.ordD : nx === 'asc' ? I.ordA : I.ord; so.querySelector('.wtt').classList.toggle('sel', nx !== 'default'); so.setAttribute('aria-label', '라벨, ' + { default: '정렬 없음', desc: '내림차순', asc: '오름차순' }[nx] + ' — 눌러서 정렬 바꾸기'); return; }
    const tf = e.target.closest('[data-tf]'); if (tf) { tf.setAttribute('aria-pressed', tf.classList.toggle('sel')); return; }
    const gb = e.target.closest('[data-grp]'); if (gb) { gb.parentElement.querySelectorAll(`[data-grp="${gb.dataset.grp}"]`).forEach(x => { x.classList.toggle('on', x === gb); x.setAttribute('aria-pressed', x === gb); }); return; }
    const lck = e.target.closest('[data-lck]'); if (lck) { const c = lck.querySelector('.wc'), on = c.dataset.s !== 'checked'; c.dataset.s = on ? 'checked' : 'unchecked'; c.querySelector('.bx').innerHTML = on ? I.chk : ''; lck.setAttribute('aria-pressed', on); return; }
    const op = e.target.closest('[data-op]'); if (op) { op.parentElement.querySelectorAll('[data-op]').forEach(x => { x.classList.toggle('on', x === op); x.setAttribute('aria-pressed', x === op); }); return; }
    const sb = e.target.closest('[data-sb]'); if (sb) { sb.parentElement.querySelectorAll('[data-sb]').forEach(x => { x.classList.toggle('on', x === sb); x.setAttribute('aria-pressed', x === sb); }); return; }
    const mt = e.target.closest('[data-mt]'); if (mt) { mt.setAttribute('aria-pressed', mt.classList.toggle('on')); return; }
    const pa = e.target.closest('[data-pa]'), n = e.target.closest('[data-pgn]');
    if (pa || n) { const pg = (pa || n).closest('[data-pg]'), B = [...pg.querySelectorAll('[data-pgn]')]; let i = B.findIndex(x => x.classList.contains('on'));
      i = n ? B.indexOf(n) : { first: 0, prev: Math.max(0, i - 1), next: Math.min(B.length - 1, i + 1), last: B.length - 1 }[pa.dataset.pa];
      B.forEach((x, k) => { x.classList.toggle('on', k === i); if (k === i) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
      pg.querySelectorAll('[data-pa="first"],[data-pa="prev"]').forEach(x => { x.disabled = i === 0; }); pg.querySelectorAll('[data-pa="next"],[data-pa="last"]').forEach(x => { x.disabled = i === B.length - 1; }); return; }
    const t = e.target.closest('[data-tr]'); if (t) { const o = t.getAttribute('aria-expanded') !== 'true'; t.setAttribute('aria-expanded', o); t.innerHTML = o ? I.td : I.tl; t.setAttribute('aria-label', '하위 줄 ' + (o ? '접기' : '펼치기')); t.parentElement.classList.toggle('open', o); const k = t.parentElement.nextElementSibling; if (k && k.classList.contains('wtk')) k.hidden = !o; }
  });

  // 비밀번호 보기 단추(default 칸): 눌러서 글자 보이기 ↔ 가리기
  document.addEventListener('click', e => {
    const t = e.target.closest('.wi .pwt'); if (!t) return;
    const inp = t.closest('.wi').querySelector('input'); const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password'; t.innerHTML = show ? I.eye : I.pw; t.setAttribute('aria-label', show ? '비밀번호 가리기' : '비밀번호 보기');
  });

  // 4) 표 만들기: 칸 = 상태, 줄 = 크기(또는 종류), 묶음(sets) 마다 표 하나
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  window.WR_LIVE_UI = {
    has: name => !!window.WR_LIVE[name],
    one: (name, p) => `<div class="wr-live" style="display:contents">${window.WR_LIVE[name].render(p || window.WR_LIVE[name].card)}</div>`, // 12-03: 실제 부품은 Wanted Sans
    matrix(name) {
      const L = window.WR_LIVE[name];
      if (L.custom) return `<div class="wr-live" style="display:contents">${L.html()}</div>`;
      const [rk, rows] = L.rows, [ck, cols] = L.cols;
      const sets = L.sets ? L.sets[1].map(v => ({ [L.sets[0]]: v })) : [{}];
      return sets.map(fix => {
        const title = Object.keys(fix).length ? `<p class="mb-2 mt-6 font-mono text-[13px] font-semibold first:mt-0">${esc(Object.entries(fix).map(([k, v]) => `${k}=${v}`).join(' · '))}</p>` : '';
        let h = `<div class="lv-grid${L.wide ? ' lv-wide' : ''}" style="${L.minCol ? `min-width:${(L.wide ? 180 : 140) + cols.length * L.minCol}px;` : ''}grid-template-columns:${L.wide ? 180 : 140}px repeat(${cols.length}, minmax(${L.minCol || 0}px,1fr))"><div class="lv-h">${esc(rk)} \\ ${esc(ck)}</div>${cols.map(c => `<div class="lv-h text-center">${esc(c)}</div>`).join('')}`;
        for (const r of rows) {
          const xs = cols.map(c => L.render({ ...fix, [rk]: r, [ck]: c }));
          if (xs.every(x => x == null)) continue; // 이 표에 아예 없는 줄은 뺌(예: sub 의 typed-max)
          h += `<div class="lv-r">${esc(r)}</div>` + xs.map(x => `<div class="lv-c">${x == null ? '<span class="lv-none">—</span>' : x}</div>`).join('');
        }
        return title + h + '</div>';
      }).join('');
    },
  };
})();
