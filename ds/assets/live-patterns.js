// 페이지 부품 · popover 실제 부품(HTML · CSS) — live.js 뒤에 읽음. 같은 WR_LIVE 등록 방식 · 의미 색 변수(--c-…)를 씀
// 피그마 「📘 부품 설명」 4. 입력 / popover · 8. 페이지 부품 문서의 크기 · 여백 · 글자 · 색 저장값을 옮김. 기록: plan/phase-6/17
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SH = { md: '0 0 10px 2px rgba(0,0,0,.08)', lg: '0 0 4px 0 rgba(0,0,0,.05),0 4px 8px 0 rgba(0,0,0,.05),0 6px 12px 0 rgba(0,0,0,.08)' };
  const I = {
    left: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    right: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sm: '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5 6 7.5l3-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    updn: '<svg width="10" height="14" viewBox="0 0 10 14" aria-hidden="true"><path d="M5 1 9 5.5H1zM5 13 1 8.5h8z" fill="currentColor"/></svg>',
    chk: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.11 4.39a.87.87 0 0 1 0 1.22l-6 6a.87.87 0 0 1-1.22 0l-3-3a.87.87 0 1 1 1.22-1.22l2.39 2.38 5.39-5.38a.87.87 0 0 1 1.22 0z" fill="currentColor"/></svg>',
    trophy: '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v1h2v2a3 3 0 0 1-3 3h-.2A3.5 3.5 0 0 1 8.5 9.9V12H11v2H5v-2h2.5V9.9A3.5 3.5 0 0 1 5.2 8H5a3 3 0 0 1-3-3V3h2zm0 2H3v1a2 2 0 0 0 1 1.7zm8 0v2.7A2 2 0 0 0 13 5V4z" fill="#f5a524"/></svg>',
  };
  const css = `
  /* popover 공통 판 · 아래 단추 */
  .wpo{display:inline-flex;flex-direction:column;box-sizing:border-box;border:1px solid var(--c-bd-ddl-box);border-radius:8px;background:var(--c-bg-primary);text-align:left;font-size:14px;color:var(--c-tx-text)}
  .wpo .ft{display:flex;justify-content:center;gap:10px} .wpo .ln{height:1px;background:var(--c-divider-gap)}
  .wpob{height:30px;min-width:78px;padding:0 20px;box-sizing:border-box;border-radius:6px;font:inherit;font-size:12px;font-weight:500;cursor:pointer;white-space:nowrap}
  .wpob.ot{border:1px solid var(--c-bd-btn-ot-primary);background:var(--c-bg-btn-ot-primary);color:var(--c-tx-btn-ot-primary)} .wpob.ot:hover{background:var(--c-bg-btn-ot-primary-hover)}
  .wpob.fl{border:0;background:var(--c-bg-btn-fill-primary);color:var(--c-tx-btn-fill-primary)} .wpob.fl:hover{background:var(--c-bg-btn-fill-primary-hover)}
  /* 날짜 입력 칸(dropdown-input) */
  .wdi{display:inline-flex;align-items:center;justify-content:center;gap:4px;height:34px;padding:0 10px;box-sizing:border-box;border:1px solid var(--c-bd-light);border-radius:4px;background:var(--c-bg-primary);font-size:14px;color:var(--c-tx-primary);white-space:nowrap;cursor:text}
  .wdi.on{border-color:var(--c-tx-sidemenu-selected)} .wdi.fx{justify-content:flex-end;width:80px} .wdi .u{color:var(--c-tx-primary)}
  /* 달력 */
  .wca{width:281px;padding:16px;gap:12px;box-shadow:${SH.lg}}
  .wca .di{display:flex;align-items:center;justify-content:center;gap:8px} .wca .di .wdi{width:120px}
  .wca .ym{display:flex;align-items:center;justify-content:space-between;height:31px;padding:0 6px}
  .wca .ym button{border:0;background:none;padding:4px;color:var(--c-ic-tertiary);cursor:pointer;display:grid} .wca .ym button:hover{color:var(--c-ic-primary)}
  .wca .ym .t{display:flex;gap:40px;font-size:14px;font-weight:600;align-items:center} .wca .ym .t span{display:inline-flex;align-items:center;gap:6px} .wca .ym .t svg{color:var(--c-ic-primary)}
  .wca .cwk,.wca .cdy{display:grid;grid-template-columns:repeat(7,1fr)} .wca .cwk span{height:28px;display:grid;place-items:center;font-size:13px}
  .wca .cdy{row-gap:2px} .wca .cdy button{height:33px;border:0;background:none;font:inherit;font-size:13px;font-weight:600;color:var(--c-tx-text);cursor:pointer}
  .wca .cdy button:hover:not(:disabled):not(.sel){background:var(--c-bg-calendar-range)} .wca .cdy button:disabled{color:var(--c-tx-disabled);font-weight:400;cursor:default}
  .wca .cdy button.in{background:var(--c-bg-calendar-range)} .wca .cdy button.sel{background:var(--c-bg-btn-fill-primary);color:var(--c-tx-inverse);border-radius:2px}
  .wca.mo{width:auto;gap:12px} .wca .mg{display:grid;grid-template-columns:repeat(3,52px);gap:8px}
  /* 달·쪽수 단추(calendar-m-btn) */
  .wmb{height:32px;min-width:52px;padding:0 8px;box-sizing:border-box;border:1px solid var(--c-bd-btn-ot-primary);border-radius:3px;background:var(--c-bg-primary);font:inherit;font-size:13px;color:var(--c-tx-primary);cursor:pointer;white-space:nowrap}
  .wmb:not(:disabled):not(.on):hover,.wmb.is-hover{border-color:var(--c-bd-btn-ot-primary-hover);background:var(--c-bg-btn-ot-primary-hover)}
  .wmb.on{border-color:transparent;background:var(--c-bg-btn-fill-primary);color:var(--c-tx-btn-fill-primary)} .wmb:disabled{color:var(--c-tx-disabled);cursor:default}
  /* 쪽수 고르기 */
  .wpc{width:273px;padding:20px 0;gap:14px;box-shadow:${SH.md}} .wpc .bd{padding:0 16px;display:flex;flex-direction:column;gap:8px}
  .wpc .tl{font-size:13px;color:var(--c-tx-label);padding-bottom:2px} .wpc .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .wpc .dir{display:flex;align-items:center;justify-content:center;gap:8px;padding:6px;border-radius:6px;background:var(--c-bg-secondary)} .wpc .dir[hidden]{display:none}
  /* 달 고르기 줄 */
  .wms{display:inline-flex;align-items:center;gap:20px} .wms .sw{display:flex}
  .wms .sw button{width:26px;height:26px;display:grid;place-items:center;border:1px solid var(--c-bd-tab-unselected);background:var(--c-bg-primary);color:var(--c-ic-menu-default);cursor:pointer;padding:0} .wms .sw button:first-child{border-radius:4px 0 0 4px;border-right:0} .wms .sw button:last-child{border-radius:0 4px 4px 0}
  .wms .sw button:hover{color:var(--c-ic-primary)} .wms .m{display:inline-flex;align-items:center;gap:8px;font-size:18px;font-weight:700;color:var(--c-tx-text)}
  .wms .m i{display:grid;place-items:center;width:16px;height:16px;border:.7px solid var(--c-bd-tab);border-radius:2px;color:var(--c-ic-menu-default)} .wms .n{font-size:13px;color:var(--c-tx-count)}
  .wms .td{height:26px;padding:0 10px;border:1px solid var(--c-bd-btn-ot-primary);border-radius:6px;background:var(--c-bg-btn-ot-primary);font:inherit;font-size:12px;font-weight:500;color:var(--c-tx-btn-ot-primary);cursor:pointer}
  /* 검색 펼침 목록 */
  .wsd{width:623px;max-width:100%;padding:8px 0;box-shadow:${SH.md}} .wsr{display:flex;align-items:center;gap:10px;height:30px;padding:0 13px;font-size:14px;font-weight:500;color:var(--c-tx-text);cursor:pointer;white-space:nowrap}
  .wsr:hover,.wsr.is-hover{background:var(--c-bg-row-hover)} .wsr .kw b{font-weight:500;color:var(--c-tx-brand)} .wsr .kw{flex:1 0 auto;min-width:32px}
  .wsr .tg{display:inline-grid;place-items:center;width:54px;height:22px;border-radius:4px;background:var(--c-bg-tag-brand);font-size:11px;color:var(--c-tx-link);flex:none}
  .wsr .cd{font-size:12px;color:var(--c-tx-ticker);flex:none} .wsr .ba{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 10px 0 8px;border-radius:8px;background:var(--c-bg-tag-market-5);font-size:12px;flex:0 1 auto;min-width:0;overflow:hidden} .wsr .ba span{overflow:hidden;text-overflow:ellipsis}
  .wsr .ba b{color:var(--c-tx-tag-market-3);font-weight:500} .wsr .ba span{color:var(--c-tx-description)} .wsr.no{font-size:13px;color:var(--c-tx-description);cursor:default} .wsr.no:hover{background:none}
  /* 일정 종류 고르기 */
  .wse{width:252px;padding:20px 0;gap:14px;box-shadow:${SH.md}} .wse .bd{padding:0 16px;display:grid;grid-template-columns:1fr 1fr}
  .wse .it{display:flex;align-items:center;gap:8px;height:36px;padding:0 10px;border:0;border-radius:10px;background:var(--c-bg-ddl);font:inherit;font-size:14px;color:var(--c-tx-ddl);cursor:pointer;text-align:left;white-space:nowrap} .wse .it:hover{background:var(--c-bg-ddl-hover)}
  .wse .it.all{grid-column:1/-1;font-weight:600} .wse .dot{width:6px;height:6px;border-radius:50%;flex:none}
  .wse .wc{pointer-events:none}
  `;
  const st = document.createElement('style'); st.id = 'wr-live-patterns-css'; st.textContent = css; document.head.appendChild(st);

  const btns = () => `<div class="ft"><button type="button" class="wpob ot">취소</button><button type="button" class="wpob fl">적용하기</button></div>`;
  // 달력: 2024년 10월 기준(오늘 = 13일, 그 뒤 날짜는 고를 수 없음 — 피그마 견본과 같음)
  const Y = 2024, M = 10, TODAY = 13;
  function days(sel, a, b) {
    const first = new Date(Y, M - 1, 1).getDay(), last = new Date(Y, M, 0).getDate(), prevLast = new Date(Y, M - 1, 0).getDate();
    let h = '';
    for (let i = 0; i < 42; i++) {
      const d = i - first + 1;
      if (d < 1) h += `<button type="button" disabled>${prevLast + d}</button>`;
      else if (d > last) h += `<button type="button" disabled>${d - last}</button>`;
      else { const cls = (d === sel || d === a || d === b) ? 'sel' : (a && b && d > a && d < b) ? 'in' : ''; h += `<button type="button" data-cd="${d}" class="${cls}" ${d > TODAY ? 'disabled' : ''} aria-pressed="${cls === 'sel'}">${d}</button>`; }
    }
    return h;
  }
  const pad = n => String(n).padStart(2, '0'), dstr = d => `${Y}-${pad(M)}-${pad(d)}`;
  function calendar(type) {
    if (type === 'calendar-month') {
      const ms = Array.from({ length: 12 }, (_, i) => i + 1);
      return `<div class="wpo wca mo" data-cm><div class="ym"><button type="button" aria-label="이전 해">${I.left}</button><div class="t" style="gap:0">2026년</div><button type="button" aria-label="다음 해">${I.right}</button></div><div class="mg">${ms.map(m => `<button type="button" class="wmb${m === 7 ? ' on' : ''}" data-cmm ${m > 10 || m === 3 ? 'disabled' : ''} aria-pressed="${m === 7}">${m}월</button>`).join('')}</div></div>`;
    }
    const range = type === 'range';
    return `<div class="wpo wca" data-cal="${type}" data-a="${range ? 10 : ''}" data-b="${range ? 13 : ''}" data-s="${range ? '' : 13}">
      <div class="di">${range ? `<span class="wdi on" data-ia>${dstr(10)}</span><span>-</span><span class="wdi" data-ib>${dstr(13)}</span>` : `<span class="wdi on" data-ia>${dstr(13)}</span>`}</div>
      <div class="ym"><button type="button" aria-label="이전 달">${I.left}</button><div class="t"><span>${Y}년 ${I.updn}</span><span>${M}월</span></div><button type="button" aria-label="다음 달">${I.right}</button></div>
      <div><div class="cwk">${'일월화수목금토'.split('').map(d => `<span>${d}</span>`).join('')}</div><div class="cdy">${range ? days(0, 10, 13) : days(13)}</div></div>
      ${btns()}</div>`;
  }
  function pageCount(direct) {
    const O = ['페이지 전체', '5p~10p', '10p~20p', '20p~30p', '50p 이상', '직접입력'];
    const on = direct ? 5 : 0;
    return `<div class="wpo wpc" data-pc><div class="bd"><div class="tl">페이지수</div><div class="gr">${O.map((o, i) => `<button type="button" class="wmb${i === on ? ' on' : ''}" data-pco="${i}" aria-pressed="${i === on}">${o}</button>`).join('')}</div>
      <div class="dir" ${direct ? '' : 'hidden'}><span class="wdi fx on">1 <span class="u">p</span></span><span>-</span><span class="wdi fx">1 <span class="u">p</span></span></div></div><div class="ln"></div>${btns()}</div>`;
  }
  const monthly = () => `<div class="wms" data-ms="2025-1"><div class="sw"><button type="button" data-msd="-1" aria-label="이전 달">${I.left}</button><button type="button" data-msd="1" aria-label="다음 달">${I.right}</button></div><span class="m"><span data-msl>2025.01</span><i>${I.sm}</i></span><span class="n">n건</span><button type="button" class="td" data-msd="0">오늘</button></div>`;
  const srow = (type, tag, ba, hover) => {
    if (type === 'none-keyword') return `<div class="wsr no">일치하는 검색 결과가 없습니다.</div>`;
    if (type === 'more-btn') return `<div class="wsr${hover ? ' is-hover' : ''}">더보기</div>`;
    const kw = tag ? '산업' : '<b>동원</b>산업';
    return `<div class="wsr${hover ? ' is-hover' : ''}">${tag ? '<span class="tg">종목명</span>' : ''}<span class="kw">${kw}</span>${type === 'sub-text' ? `<span class="cd">028050${tag ? ' · 코스피' : ''}</span>` : ''}${ba ? `<span class="ba">${I.trophy}<b>2026 조선일보</b><span>- 반도체·전기전자·디스플레이</span></span>` : ''}</div>`;
  };
  const EV = [['유상증자', 'cp-dot-yellow'], ['무상증자', 'cp-dot-yellow'], ['합병/분할', 'cp-dot-teal'], ['감자', 'cp-dot-teal'], ['액면변경', 'cp-dot-unselected'], ['배당', 'cp-dot-purple'], ['상호변경', 'cp-dot-red']];
  const box = on => `<span class="wc" data-s="${on ? 'checked' : 'unchecked'}"><span class="bx">${on ? I.chk : ''}</span></span>`;
  const selectEvent = () => `<div class="wpo wse" data-se><div class="bd"><button type="button" class="it all" data-sea aria-pressed="false">${box(false)}전체 선택</button>${EV.map(([n, c]) => `<button type="button" class="it" data-sei aria-pressed="false">${box(false)}<span class="dot" style="background:var(--c-${c})"></span>${n}</button>`).join('')}</div><div class="ln"></div>${btns()}</div>`;

  Object.assign(L, {
    'calendar': { rows: ['type', ['range', 'date', 'calendar-month']], cols: ['모습', ['날짜를 눌러 보세요']], card: { type: 'date' }, wide: true,
      render: p => calendar(p.type) },
    'select-page-count': { rows: ['type', ['default', 'direct-input']], cols: ['모습', ['칸을 눌러 보세요']], card: { type: 'default' },
      render: p => pageCount(p.type === 'direct-input') },
    'monthly-select': { rows: ['종류', ['monthly-select']], cols: ['모습', ['화살표 · 오늘을 눌러 보세요']], card: { 종류: 'monthly-select' },
      render: () => monthly() },
    'search-dropdown-list': { rows: ['type · tag · best-analyst', ['sub-text', 'sub-text · tag', 'sub-text · tag · best-analyst', 'none-sub', 'none-sub · tag', 'more-btn', 'none-keyword']], cols: ['state', ['default', 'hover']], card: { 'type · tag · best-analyst': 'sub-text · tag', state: 'default' }, wide: true, minCol: 330,
      render: p => { const [t, ...f] = p['type · tag · best-analyst'].split(' · '); if (t === 'none-keyword' && p.state === 'hover') return null; return `<div style="width:100%;max-width:620px">${srow(t, f.includes('tag'), f.includes('best-analyst'), p.state === 'hover')}</div>`; }, }, // 판 전체 모습은 searchbar-keyword-new 에 있어 실제 쓰임은 뺌(사용자: 내용이 겹치지 않게, 12-01)
    'select-event': { rows: ['종류', ['select-event']], cols: ['모습', ['체크를 눌러 보세요']], card: { 종류: 'select-event' },
      render: () => selectEvent() },
    'calendar-m-btn': { rows: ['종류', ['calendar-m-btn']], cols: ['state', ['default', 'hover', 'selected', 'disabled']], card: { 종류: 'calendar-m-btn', state: 'selected' },
      render: p => `<button type="button" class="wmb${p.state === 'selected' ? ' on' : p.state === 'hover' ? ' is-hover' : ''}" ${p.state === 'disabled' ? 'disabled' : 'tabindex="-1"'}>1월</button>` },
    'dropdown-input': { rows: ['type', ['date', 'fix-text']], cols: ['state', ['unselected', 'selected']], card: { type: 'date', state: 'selected' },
      render: p => p.type === 'date' ? `<span class="wdi${p.state === 'selected' ? ' on' : ''}" style="width:98px">2024-03-10</span>` : `<span class="wdi fx${p.state === 'selected' ? ' on' : ''}">1 <span class="u">p</span></span>` },
  });

  // 누르기
  document.addEventListener('click', e => {
    const cd = e.target.closest('[data-cd]');
    if (cd) {
      const cal = cd.closest('[data-cal]'), d = +cd.dataset.cd, dy = cal.querySelector('.cdy');
      if (cal.dataset.cal === 'date') { cal.dataset.s = d; dy.innerHTML = days(d); cal.querySelector('[data-ia]').textContent = dstr(d); return; }
      let a = +cal.dataset.a || 0, b = +cal.dataset.b || 0;
      if (!a || b) { a = d; b = 0; } else if (d < a) { b = a; a = d; } else b = d;
      cal.dataset.a = a; cal.dataset.b = b || ''; dy.innerHTML = days(0, a, b);
      cal.querySelector('[data-ia]').textContent = dstr(a); cal.querySelector('[data-ib]').textContent = b ? dstr(b) : '-';
      cal.querySelector('[data-ia]').classList.toggle('on', !b); cal.querySelector('[data-ib]').classList.toggle('on', !!b); return;
    }
    const cm = e.target.closest('[data-cmm]'); if (cm) { cm.parentElement.querySelectorAll('[data-cmm]').forEach(x => { x.classList.toggle('on', x === cm); x.setAttribute('aria-pressed', x === cm); }); return; }
    const pc = e.target.closest('[data-pco]');
    if (pc) { const w = pc.closest('[data-pc]'); w.querySelectorAll('[data-pco]').forEach(x => { x.classList.toggle('on', x === pc); x.setAttribute('aria-pressed', x === pc); }); w.querySelector('.dir').hidden = pc.dataset.pco !== '5'; return; }
    const md = e.target.closest('[data-msd]');
    if (md) { const w = md.closest('[data-ms]'); let [y, m] = w.dataset.ms.split('-').map(Number); const k = +md.dataset.msd; if (k === 0) { y = 2025; m = 1; } else { m += k; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } } w.dataset.ms = `${y}-${m}`; w.querySelector('[data-msl]').textContent = `${y}.${pad(m)}`; return; }
    const sa = e.target.closest('[data-sea]'), si = e.target.closest('[data-sei]');
    if (sa || si) {
      const w = (sa || si).closest('[data-se]'), all = w.querySelector('[data-sea]'), items = [...w.querySelectorAll('[data-sei]')];
      const set = (b, on) => { b.setAttribute('aria-pressed', on); const c = b.querySelector('.wc'); c.dataset.s = on ? 'checked' : 'unchecked'; c.querySelector('.bx').innerHTML = on ? I.chk : ''; };
      if (sa) { const on = all.getAttribute('aria-pressed') !== 'true'; set(all, on); items.forEach(x => set(x, on)); }
      else { set(si, si.getAttribute('aria-pressed') !== 'true'); set(all, items.every(x => x.getAttribute('aria-pressed') === 'true')); }
    }
  });
})();

// ── 2단계: 메인(Patterns › 메인) — home-card · home-service-ready-area · membership-blur-area + 요소 (2026-12-01) ──
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const tri = (up, s = 10) => `<svg width="${s}" height="${Math.round(s * .6)}" viewBox="0 0 10 6" aria-hidden="true"><path d="${up ? 'M5 0l5 6H0z' : 'M5 6 0 0h10z'}" fill="currentColor"/></svg>`;
  const chev = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const lock = '<svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="7" y="20" width="34" height="23" rx="3" stroke="currentColor" stroke-width="3"/><path d="M15 20v-6a9 9 0 0 1 18 0v6" stroke="currentColor" stroke-width="3"/><path d="M24 28v7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  const bolt = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 1.5 3.5 9h4l-1 5.5 6-7.5h-4z" fill="var(--c-ic-caution)" stroke="var(--c-ic-warning)" stroke-width=".8" stroke-linejoin="round"/></svg>';
  const trophy = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v1h2v2a3 3 0 0 1-3 3h-.2A3.5 3.5 0 0 1 8.5 9.9V12H11v2H5v-2h2.5V9.9A3.5 3.5 0 0 1 5.2 8H5a3 3 0 0 1-3-3V3h2zm0 2H3v1a2 2 0 0 0 1 1.7zm8 0v2.7A2 2 0 0 0 13 5V4z" fill="var(--c-ic-warning)"/></svg>';
  const css = `
  .wud{display:inline-flex;align-items:center;gap:4px;font-weight:600;white-space:nowrap} .wud.t{font-weight:500}
  .wud.up{color:var(--c-tx-increase)} .wud.dn{color:var(--c-tx-decrease)} .wud.fl{color:var(--c-tx-flat)} .wud.up svg{color:var(--c-ic-increase)} .wud.dn svg{color:var(--c-ic-decrease)}
  .wstg{display:inline-flex;align-items:center;justify-content:center;gap:5px;border-radius:4px;white-space:nowrap}
  .wstg.ms{height:24px;padding:0 6px;font-size:13px;font-weight:500} .wstg.rp{height:22px;padding:0 8px;font-size:11px;font-weight:500;background:var(--c-bg-tag);color:var(--c-tx-badge)} .wstg.ic{width:16px;height:16px;padding:0}
  .wstg.sr{width:54px;height:22px;font-size:11px;font-weight:500}
  .wsym{display:inline-grid;place-items:center;border-radius:999px;color:#fff;font-weight:600;flex:none}
  .whl{display:flex;align-items:center;gap:12px;border-radius:6px;cursor:pointer;box-sizing:border-box}
  .whl.rp{width:400px;max-width:100%;height:40px;padding:0 8px} .whl.sy{width:262px;padding:10px 6px 10px 4px}
  .whl:hover,.whl.is-hover{background:var(--c-bg-ui-hover)} .whl.sy:hover,.whl.sy.is-hover{border-radius:10px}
  .whl .tk{font-size:14px;font-weight:500;color:var(--c-tx-link);white-space:nowrap} .whl .ti{flex:1;min-width:0;font-size:15px;color:var(--c-tx-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis} .whl .dt{font-size:14px;color:var(--c-tx-date);white-space:nowrap}
  .whl .nm{flex:1;font-size:13px;line-height:1.45;color:var(--c-tx-cell)}
  .wrn{display:inline-flex;align-items:center;gap:8px;font-size:15px;color:var(--c-tx-text);white-space:nowrap} .wrn:hover .ti,.wrn.is-hover .ti{color:var(--c-tx-text-hover);text-decoration:underline} .wrn{cursor:pointer}
  .wau{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:var(--c-tx-text-light);white-space:nowrap} .wau b{font-weight:600} .wau i{width:2px;height:2px;border-radius:50%;background:var(--c-ic-ui)} .wau .d{margin-left:auto;padding-left:16px;font-size:13px;color:var(--c-tx-description)}
  .whh{display:inline-flex;align-items:center;gap:5px;font-size:14px;color:var(--c-tx-text-light)}
  .wttp{display:inline-flex;align-items:center;gap:4px;font-size:20px;font-weight:600;color:var(--c-tx-primary)} .wttp.up svg{color:var(--c-ic-increase)} .wttp.dn svg{color:var(--c-ic-decrease)}
  .whc{display:flex;flex-direction:column;gap:12px;box-sizing:border-box;border:1px solid var(--c-bd-main-card);border-radius:14px;background:var(--c-bg-primary);text-align:left;cursor:pointer}
  .whc:hover,.whc.is-hover{border-color:var(--c-bd-card-hover)} .whc.on{background:var(--c-bg-card-hover);border-color:var(--c-bd-card-hover)}
  .whc.etf{width:298px;padding:22px 18px 20px} .whc.tp{width:305px;padding:22px 20px 18px}
  .whc .hd{display:flex;align-items:center;gap:2px;font-size:16px;font-weight:600;color:var(--c-tx-text)} .whc .hd svg{color:var(--c-ic-tertiary)}
  .whc .sb{display:flex;justify-content:space-between;font-size:13px;color:var(--c-tx-label)} .whc .sb b{font-weight:600;color:var(--c-tx-tertiary)} .whc .sb .r{color:var(--c-tx-description)} .whc .sb .r .wud{font-size:16px;margin-left:6px}
  .whc .ln{height:1px;background:var(--c-divider-light)} .whc .ls{display:flex;flex-direction:column;gap:4px;margin:0 -4px}
  .whc .tp1{display:flex;gap:20px;align-items:flex-start} .whc .tp1 .nm{flex:1;display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:500;color:var(--c-tx-text)}
  .whr{display:flex;flex-direction:column;align-items:center;gap:20px;padding:5px 8px;border-radius:8px;text-align:center;background:rgba(255,255,255,.6);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}
  .whr.m{gap:40px} .whr .lk{display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--c-ic-secondary)} .whr.m .lk{gap:16px}
  .whr .t1{font-size:16px;font-weight:600;color:var(--c-tx-primary)} .whr .t2{margin-top:8px;font-size:13px;color:var(--c-tx-description)}
  .whr .bt{display:flex;gap:10px} .whr button{height:36px;padding:0 20px;border-radius:6px;font:inherit;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap}
  .whr .sc{border:0;background:var(--c-bg-btn-fill-secondary);color:var(--c-tx-btn-fill-secondary)} .whr .ot{width:120px;border:1px solid var(--c-bd-btn-ot-primary);background:var(--c-bg-btn-ot-primary);color:var(--c-tx-btn-ot-primary)} .whr .fl{width:120px;border:0;background:var(--c-bg-btn-fill-primary);color:var(--c-tx-btn-fill-primary)}
  .wbub{display:inline-grid;place-items:center;border-radius:999px;text-align:center;line-height:1.2;font-weight:500}
  .wbg{position:relative;width:100%;overflow:hidden;border-radius:8px;background:var(--c-bg-primary)} .wbg .fake{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;padding:24px;filter:blur(2px);opacity:.7}
  .wbg .fake i{display:block;height:110px;border-radius:10px;border:1px solid var(--c-bd-main-card);background:linear-gradient(var(--c-bg-secondary) 0 18px,transparent 18px 32px,var(--c-bg-secondary) 32px 44px,transparent 44px)}
  .wbg .veil{position:absolute;inset:0;display:grid;place-items:center} .wbg.ready .veil{background:rgba(255,255,255,.9)} .wbg.mem .veil{background:linear-gradient(transparent,var(--c-bg-primary) 45%)}
  [data-theme=dark] .wbg.ready .veil{background:rgba(20,20,20,.88)} [data-theme=dark] .whr{background:rgba(31,33,38,.6)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const ud = (type, data, size) => { const v = data === 'up' ? (type === 'text' ? '+1.23%' : '1.23%') : data === 'down' ? (type === 'text' ? '-1.23%' : '1.23%') : '1.23%'; return `<span class="wud ${{ up: 'up', down: 'dn', flat: 'fl' }[data]}${type === 'text' ? ' t' : ''}" style="font-size:${size}px">${type === 'icon' && data !== 'flat' ? tri(data === 'up', size > 14 ? 10 : 8) : ''}${v}</span>`; };
  const ST = { using: ['ms', '이용 중', 'bg-success', 'tx-info'], reservation: ['ms', '해지 예정', 'bg-success', 'tx-info'], 'cancel-holding': ['ms', '취소 요청 중', 'bg-warning', 'tx-warning'], cancel: ['ms', '취소 완료', 'bg-tag', 'tx-caption'], 'lock-content': ['rp', '본문 제한'], flash: ['ic', bolt], award: ['ic', trophy], 'tag-stock': ['sr', '종목명', 'bg-tag-brand', 'tx-link'], 'tag-author': ['sr', '작성자', 'bg-search-tag-author', 'tx-search-tag-author'], 'tag-subject': ['sr', '제목', 'bg-search-tag-subject', 'tx-search-tag-subject'], 'tag-subject-contents': ['sr', '제목·본문', 'bg-search-tag-subject', 'tx-search-tag-subject'] };
  const stag = k => { const [c, t, bg, tx] = ST[k]; return `<span class="wstg ${c}" ${bg ? `style="background:var(--c-${bg});color:var(--c-${tx})"` : ''}>${t}</span>`; };
  const etfSym = '<span class="wsym" style="width:28px;height:28px;font-size:15px;background:#1454ff">K</span>';
  const item = (type, hover) => type === 'report-list'
    ? `<div class="whl rp${hover ? ' is-hover' : ''}"><span class="tk">삼성전자</span><span class="ti">삼성전자-풀스텍 내재화의 우위</span><span class="dt">2026.11.11</span></div>`
    : `<div class="whl sy${hover ? ' is-hover' : ''}">${etfSym}<span class="nm">KODEX 삼성전자SK하이닉스<br>채권혼합50</span>${ud('text', 'up', 13)}</div>`;
  const rname = (t, hover) => `<span class="wrn${hover ? ' is-hover' : ''}">${t === 'lock-contents' ? stag('lock-content') : t === 'best-analyst' ? trophy : t === 'flash' ? bolt : ''}<span class="ti">삼성전자-풀스텍 내재화의 우위</span></span>`;
  const author = date => `<span class="wau" style="width:265px"><b>홍길동</b><i></i><span>미래에셋증권</span>${date ? '<span class="d">2026.06.15</span>' : ''}</span>`;
  const house = s => `<span class="whh">${s ? '<span class="wsym" style="width:24px;height:24px;background:#ef8200;font-size:9px">M</span>' : ''}미래에셋증권</span>`;
  const ttp = up => `<span class="wttp ${up ? 'up' : 'dn'}">${tri(up, 10)}90,000</span>`;
  const sym = nd => nd ? '<span class="wsym" style="width:42px;height:42px;border-radius:4px;background:var(--c-ic-ui-bold);font-size:16px;line-height:1">W</span>' : '<span class="wsym" style="width:42px;height:42px;background:#005891;font-size:9px">posco</span>';
  const etfCard = s => `<div class="whc etf${s === 'hover' ? ' is-hover' : ''}"><div class="hd">SK하이닉스${chev}</div><div class="sb"><span>포함된 ETF · <b>10개</b></span><span class="r">7일 수익률${ud('text', 'up', 16).replace('+1.23%', '+3.23%')}</span></div><div class="ln"></div><div class="ls">${item('symbol-list') + item('symbol-list') + item('symbol-list')}</div></div>`;
  const tpCard = s => `<div class="whc tp${s === 'hover' ? ' is-hover' : s === 'active' ? ' on' : ''}" data-hc><div class="tp1"><div class="nm">포스코인터내셔널${ttp(true)}</div>${sym(false)}</div>${author(true)}</div>`;
  const ready = type => type === 'white'
    ? `<div class="whr" style="width:158px"><div class="lk">${lock}<div><div class="t1">준비중인 콘텐츠예요</div><div class="t2">추후 업데이트될 예정이에요.</div></div></div><button type="button" class="sc">서비스 살펴보기</button></div>`
    : `<div class="whr m" style="width:366px"><div class="lk">${lock}<div><div class="t1">회원가입 후 이어서 볼 수 있어요.</div><div class="t2">무료 회원가입 후 기업 정보 전체를 볼 수 있어요. 지금 가입하시겠어요?</div></div></div><div class="bt"><button type="button" class="ot">로그인</button><button type="button" class="fl">회원가입</button></div></div>`;
  const BUB = { 'bubble-01': [130, '01', '삼성전자', 16, 600], 'bubble-02': [110, '02', 'SK스퀘어', 15], 'bubble-03': [110, '03', 'SK스퀘어', 15], 'bubble-04': [95, '04', '현대차', 14], 'bubble-05': [95, '05', '현대차', 14], 'bubble-etc-s': [80, 'etc', 'NAVER', 13], 'bubble-etc-xs': [65, 'etc', 'LG이노텍', 11] };
  const bub = t => { const [s, k, n, f, w] = BUB[t]; return `<span class="wbub" style="width:${s}px;height:${s}px;background:var(--c-bubble-bg-${k});color:var(--c-bubble-tx-${k});font-size:${f}px;${w ? 'font-weight:' + w : ''}">${n}<br>${f}px</span>`; };
  const fake = '<div class="fake">' + '<i></i>'.repeat(8) + '</div>';

  Object.assign(L, {
    // home-card 는 사이트 묶음(data/patterns.js merge) — 두 피그마 부품 표를 차례로 보여 줌
    'home-card-etf-holdings': { rows: ['종류', ['etf-holdings']], cols: ['state', ['default', 'hover']], card: { 종류: 'etf-holdings', state: 'default' }, minCol: 320, render: p => etfCard(p.state) },
    'home-card-target-price': { rows: ['종류', ['target-price']], cols: ['state', ['default', 'hover', 'active']], card: { 종류: 'target-price', state: 'default' }, minCol: 320, render: p => tpCard(p.state) },
    'home-service-ready-area': { rows: ['종류', ['home-service-ready-area']], cols: ['모습', ['준비 중 안내']], card: { 종류: 'home-service-ready-area' }, wide: true,
      render: () => `<div class="wbg ready" style="min-width:560px">${fake}<div class="veil">${ready('white')}</div></div>` },
    'membership-blur-area': { rows: ['종류', ['membership-blur-area']], cols: ['모습', ['로그인 전 가림']], card: { 종류: 'membership-blur-area' }, wide: true,
      render: () => `<div class="wbg mem" style="min-width:560px;height:300px">${fake}<div class="veil">${ready('membership-service')}</div></div>` },
    'home-list-item': { rows: ['type', ['report-list', 'symbol-list']], cols: ['state', ['default', 'hover']], card: { type: 'symbol-list', state: 'default' }, minCol: 300, render: p => item(p.type, p.state === 'hover') },
    'home-report-name': { rows: ['type', ['default', 'lock-contents', 'best-analyst', 'flash']], cols: ['state', ['default', 'hover']], card: { type: 'lock-contents', state: 'default' }, render: p => rname(p.type, p.state === 'hover') },
    'home-tx-author-area': { rows: ['date', ['false', 'true']], cols: ['모습', ['기본']], card: { date: 'true' }, render: p => author(p.date === 'true') },
    'home-house-list-item': { rows: ['symbol', ['true', 'false']], cols: ['모습', ['기본']], card: { symbol: 'true' }, render: p => house(p.symbol === 'true') },
    'home-tx-target-price': { rows: ['type', ['up', 'down']], cols: ['모습', ['기본']], card: { type: 'up' }, render: p => ttp(p.type === 'up') },
    'symbol-box': { rows: ['state', ['default', 'no-data']], cols: ['모습', ['기본']], card: { state: 'default' }, render: p => sym(p.state === 'no-data') },
    'tx-updown-data': { rows: ['type · data', ['icon · up', 'icon · down', 'icon · flat', 'text · up', 'text · down', 'text · flat']], cols: ['size', ['16', '15', '14', '13']], card: { 'type · data': 'icon · up', size: '16' },
      render: p => { const [t, d] = p['type · data'].split(' · '); if (t === 'icon' && p.size === '13') return null; return ud(t, d, +p.size); } },
    'service-tag': { rows: ['type · state', ['membership · using', 'membership · reservation', 'membership · cancel-holding', 'membership · cancel', 'report · lock-content', 'report · flash', 'report · award', 'search · tag-stock', 'search · tag-author', 'search · tag-subject', 'search · tag-subject-contents']], cols: ['모습', ['기본']], card: { 'type · state': 'membership · using' },
      render: p => stag(p['type · state'].split(' · ')[1]) },
    'flash': { rows: ['size', ['16']], cols: ['모습', ['기본']], card: { size: '16' }, render: () => bolt },
    'home-service-ready': { rows: ['type', ['white', 'membership-service']], cols: ['모습', ['유리 카드(흐린 바탕 위)']], card: { type: 'white' }, wide: true,
      render: p => `<div class="wbg ready" style="width:${p.type === 'white' ? 260 : 440}px;height:${p.type === 'white' ? 230 : 250}px">${fake}<div class="veil" style="background:transparent">${ready(p.type)}</div></div>` },
    'home-chart-bubble': { rows: ['type', Object.keys(BUB)], cols: ['모습', ['기본']], card: { type: 'bubble-02' }, render: p => bub(p.type) },
  });
  document.addEventListener('click', e => { const c = e.target.closest('[data-hc]'); if (c) c.classList.toggle('on'); });
})();

// ── 3단계: 리포트(Patterns › 리포트) — 필터 · 검색 · 요약 · 표 + 요소 (2026-12-01). 공통 부품(box-date-select · box-text-select · checkbox · service-tab 모양)은 live.js 것을 그대로 불러 씀 ──
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const one = (n, p) => L[n] ? L[n].render(p) : '';
  const chk = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.11 4.39a.87.87 0 0 1 0 1.22l-6 6a.87.87 0 0 1-1.22 0l-3-3a.87.87 0 1 1 1.22-1.22l2.39 2.38 5.39-5.38a.87.87 0 0 1 1.22 0z" fill="currentColor"/></svg>';
  const ar = d => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="${d === 'r' ? 'M6.4 4.8 9.6 8l-3.2 3.2' : d === 'd' ? 'M4.8 6.4 8 9.6l3.2-3.2' : 'M4.8 9.6 8 6.4l3.2 3.2'}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const x10 = '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2.5 2.5l5 5m0-5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
  const srch = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.6"/><path d="m13.5 13.5 3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const reset = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.6M3 3v3h3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const bm = on => `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5h8v11l-4-2.8-4 2.8z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`;
  const box = on => `<span class="wc" data-s="${on ? 'checked' : 'unchecked'}" style="pointer-events:none"><span class="bx">${on ? chk : ''}</span></span>`;
  const css = `
  .wfi{display:flex;flex-wrap:wrap;align-items:center;gap:8px} .wfi .rs{display:inline-flex;align-items:center;gap:4px;border:0;background:none;font:inherit;font-size:13px;color:var(--c-tx-select-label);cursor:pointer;text-decoration:underline;text-underline-offset:3px}
  .wcf{display:inline-flex;align-items:center;gap:4px;border:0;background:none;padding:0;font:inherit;font-size:14px;color:var(--c-tx-text-selected);cursor:pointer;text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
  .wcf:hover,.wcf.is-hover{color:var(--c-tx-text-selected-hover)} .wcf svg{color:var(--c-ic-menu-selected)}
  .wmcl{display:inline-flex;align-items:center;gap:8px;border:0;background:none;padding:0;font:inherit;font-size:14px;color:var(--c-tx-primary);cursor:pointer;white-space:nowrap} .wmcl.b{font-weight:600} .wmcl .ex{color:var(--c-ic-ui);display:grid}
  .wmcl{display:flex;flex-direction:column;gap:6px} .wmcl .kid{display:flex;flex-direction:column;gap:6px;padding-left:44px} .wmcl .kid[hidden]{display:none}
  .wsf{display:flex;align-items:center;gap:12px;width:100%;max-width:900px} .wsf .ip{flex:1;display:flex;align-items:center;height:38px;padding:0 16px;border:1px solid var(--c-bd-select);border-radius:999px;font-size:14px;color:var(--c-tx-placeholder)} .wsf .ip span{flex:1} .wsf .ip svg{color:var(--c-ic-ui)}
  .wsf .sc{display:inline-flex;align-items:center;gap:4px;height:38px;padding:0 18px;border:1px solid var(--c-bd-card-hover);border-radius:999px;background:var(--c-bg-ui-hover);font:inherit;font-size:14px;font-weight:600;color:var(--c-tx-brand);white-space:nowrap;cursor:pointer}
  .wsp{width:390px;max-width:100%;box-sizing:border-box;padding:20px;border:1px solid var(--c-bd-ddl-box);border-radius:8px;background:var(--c-bg-primary);box-shadow:0 0 10px 2px rgba(0,0,0,.08);text-align:left;display:flex;flex-direction:column;gap:24px}
  .wsp .hd{display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--c-tx-text)} .wsp .hd button{border:0;background:none;font:inherit;font-size:13px;font-weight:400;color:var(--c-tx-caption);cursor:pointer}
  .wsp .em{margin-top:8px;font-size:13px;color:var(--c-tx-description)} .wsp .cs{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px}
  .wsp .ch{display:inline-flex;align-items:center;gap:4px;height:26px;padding:0 8px 0 10px;border:1px solid var(--c-bd-tag);border-radius:999px;background:var(--c-bg-primary);font-size:13px;color:var(--c-tx-text);white-space:nowrap} .wsp .ch .l{color:var(--c-tx-select-label)} .wsp .ch button{border:0;background:none;padding:0;display:grid;color:var(--c-ic-ui);cursor:pointer}
  .wsp .kw{height:30px;padding:0 10px;border:1px solid var(--c-bd-tag);border-radius:4px;background:var(--c-bg-primary);font:inherit;font-size:13px;color:var(--c-tx-text);cursor:pointer} .wsp .kw:hover{background:var(--c-bg-select)}
  .wkr{width:390px;max-width:100%;box-sizing:border-box;padding:8px;border:1px solid var(--c-bd-ddl-box);border-radius:8px;background:var(--c-bg-primary);box-shadow:0 0 10px 2px rgba(0,0,0,.08);text-align:left}
  .wkr .rw{display:flex;align-items:center;gap:10px;height:30px;padding:0 6px;border-radius:4px;font-size:14px;color:var(--c-tx-text);cursor:pointer;white-space:nowrap} .wkr .rw:hover,.wkr .rw.is-hover{background:var(--c-bg-row-hover)} .wkr .rw .k{flex:1} .wkr .rw .k b{font-weight:500;color:var(--c-tx-brand)} .wkr .rw .cd{font-size:12px;color:var(--c-tx-ticker)}
  .wkr .tg{display:inline-grid;place-items:center;width:54px;height:22px;border-radius:4px;font-size:11px;flex:none} .wkr .dv{height:1px;margin:6px;background:var(--c-divider-gap)} .wkr .no{padding:12px 6px} .wkr .no b{display:block;font-size:13px;color:var(--c-tx-text)} .wkr .no span{display:block;margin-top:8px;font-size:12px;color:var(--c-tx-description)}
  .wrnm{width:100%;max-width:900px;box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--c-bg-report-viewer);text-align:left} .wrnm .t{flex:1} .wrnm .t b{display:block;font-size:14px;font-weight:700;color:var(--c-tx-inverse)}
  .wrnm .t span{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;font-size:11px;color:var(--c-tx-report-description)} .wrnm .t span i{width:1px;height:10px;align-self:center;background:var(--c-tx-report-description);opacity:.5}
  .wbm{border:0;background:none;padding:2px;display:grid;color:var(--c-ic-unselected);cursor:pointer} .wbm:hover,.wbm.is-hover{color:var(--c-ic-flash)} .wbm.on{color:var(--c-ic-flash)} .wrnm .wbm{color:var(--c-ic-secondary)} .wrnm .wbm.on{color:var(--c-ic-flash)}
  .wlli{display:flex;align-items:center;gap:12px;width:444px;max-width:100%;height:33px;border-bottom:1px solid var(--c-divider-gap);font-size:13px;color:var(--c-tx-text);white-space:nowrap} .wlli span{flex:1;overflow:hidden;text-overflow:ellipsis} .wlli em{font-style:normal;color:var(--c-tx-date)}
  .wsmi{font-size:12px;color:var(--c-tx-body)} .wrul{position:relative;width:42px;height:200px} .wrul i{position:absolute;left:10px;top:0;bottom:0;width:1px;background:var(--c-tx-error)} .wrul b{position:absolute;left:0;right:12px;bottom:0;height:1px;background:var(--c-tx-error)}
  .wstp{width:560px;max-width:100%;box-sizing:border-box;padding:12px 16px;border:1px solid var(--c-bd-tooltip-summary);border-radius:6px;background:var(--c-bg-primary);box-shadow:0 0 1px 0 rgba(0,0,0,.03),0 1px 4px 0 rgba(0,0,0,.03),0 0 8px -2px rgba(0,0,0,.03);text-align:left}
  .wstp li,.wcs li{position:relative;padding-left:12px;font-size:12px;line-height:1.7;color:var(--c-tx-text);list-style:none} .wstp li::before,.wcs li::before{content:'';position:absolute;left:2px;top:.75em;width:3px;height:3px;border-radius:50%;background:var(--c-ic-ui-bold)}
  .wcs{width:545px;max-width:100%;text-align:left} .wcs .h{display:flex;gap:8px;align-items:center;margin-bottom:6px;font-size:14px;font-weight:600;color:var(--c-tx-text)} .wcs .h a{font-weight:500;color:var(--c-tx-link)} .wcs .h em{font-style:normal;font-weight:400;font-size:13px;color:var(--c-tx-link)} .wcs ul{margin:0;padding:0} .wcs li{color:var(--c-tx-body)} .wcs.bz li{font-size:14px}
  .wrt{width:100%;min-width:760px;border-collapse:collapse;font-size:13px;text-align:left} .wrt th{height:36px;padding:0 10px;background:var(--c-bg-table-th);border-top:1px solid var(--c-bd-light);border-bottom:1px solid var(--c-divider-light);font-weight:500;color:var(--c-tx-th);white-space:nowrap}
  .wrt td{height:40px;padding:0 10px;border-bottom:1px solid var(--c-divider-gap);color:var(--c-tx-cell);white-space:nowrap} .wrt tr:hover td{background:var(--c-bg-row-hover)} .wrt .n{text-align:right} .wrt .ti{max-width:280px;overflow:hidden;text-overflow:ellipsis;color:var(--c-tx-text)}
  .wrt .tk{color:var(--c-tx-link);font-weight:500} .wrt .op{font-weight:600;color:var(--c-tx-increase)} .wrt .mk{display:inline-grid;place-items:center;height:18px;padding:0 4px;border-radius:2px;font-size:11px;background:var(--c-bg-tag-market-1);color:var(--c-tx-tag-market-1);margin-right:6px}
  .wscd{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--c-tx-ticker)} .wscd i{width:1px;height:10px;background:var(--c-divider-vertical)} .wscd.pv{padding:2px 6px;border:1px solid var(--c-bd-tag);border-radius:4px;background:var(--c-bg-code)}
  .wst .rt>*{white-space:nowrap;flex:none}
  .wnl{font:800 9px/1 inherit;letter-spacing:-.02em;color:var(--c-ic-brand)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // 필터 줄 — 날짜 · 기간 단추 · 글자 고르기 상자는 공통 부품 그대로
  const segT = ['1일', '7일', '1개월', '3개월', '1년', '직접입력'];
  const filterItems = rs => `<div class="wfi">${one('box-date-select', { type: 'filter-label', state: 'default' })}<div class="wsg" role="group">${segT.map((t, i) => `<button type="button" class="wsb" data-seg aria-pressed="${i === 0}">${t}</button>`).join('')}</div>${['산업', '제공사', '페이지수'].map(l => one('box-text-select', { type: 'filter-label-auto', state: 'default' }).replace('제공사', l)).join('')}${rs ? `<button type="button" class="rs">${reset}초기화</button>` : ''}</div>`;
  const fold = (icon, f, hover) => `<button type="button" class="wcf${hover ? ' is-hover' : ''}" data-cf="${f}">조건 선택 ${f ? '접기' : '펼치기'}${icon ? ar(f ? 'u' : 'd') : ar(f ? 'u' : 'd')}</button>`;
  const mcl = t => { const sub = t === '3d-sub'; return `<button type="button" class="wmcl${t === '1d-bold' ? ' b' : ''}" data-mcl>${/2d/.test(t) ? `<span class="ex">${ar(t === '2d-fold' ? 'd' : 'u')}</span>` : ''}${box(sub)}${sub ? '에너지 시설 및 서비스' : '에너지'}</button>`; };
  const middle = open => `<div class="wmcl" data-mt><button type="button" class="wmcl" data-mto aria-expanded="${open}"><span class="ex">${ar(open ? 'u' : 'd')}</span>${box(false)}에너지</button><div class="kid" ${open ? '' : 'hidden'}>${mcl('3d-sub')}${mcl('3d-sub')}</div></div>`;
  const searchField = () => `<div class="wsf"><div class="ip"><span>종목, 작성자, 제목, 제목+본문 검색 (중복 검색 가능, 최대 5개)</span>${srch}</div><button type="button" class="sc">리포트 스크리너 →</button></div>`;
  const HIS = ['삼성전자', 'SK하이닉스', 'SK스퀘어', 'OCI', '구글', '한전KPS', 'LG디스플레이'], POP = ['구글', '엔비디아', 'AI생태계', '금리인상', '삼성전자'];
  const histBlock = d => `<div><div class="hd">최근 검색어${d ? '<button type="button" data-hx>전체 삭제</button>' : ''}</div>${d ? `<div class="cs">${HIS.map(h => `<span class="ch"><span class="l">종목 ·</span>${h}<button type="button" data-hc aria-label="${h} 지우기">${x10}</button></span>`).join('')}</div>` : '<div class="em">최근 검색한 내용이 없어요.</div>'}</div>`;
  const popBlock = () => `<div><div class="hd">인기 키워드</div><div class="cs">${POP.map(k => `<button type="button" class="kw">${k}</button>`).join('')}</div></div>`;
  const focusPanel = (kw, d) => `<div class="wsp" data-sp>${histBlock(d)}${kw ? popBlock() : ''}</div>`;
  const TG = { s: ['종목명', 'bg-tag-brand', 'tx-link'], a: ['작성자', 'bg-search-tag-author', 'tx-search-tag-author'], t: ['제목', 'bg-search-tag-subject', 'tx-search-tag-subject'], b: ['제목·본문', 'bg-search-tag-subject', 'tx-search-tag-subject'] };
  const tg = k => `<span class="tg" style="background:var(--c-${TG[k][1]});color:var(--c-${TG[k][2]})">${TG[k][0]}</span>`;
  const kr = (k, name, code, hv) => `<div class="rw${hv ? ' is-hover' : ''}">${k ? tg(k) : ''}<span class="k">${name}</span>${code ? '<span class="cd">028050 · 코스피</span>' : ''}</div>`;
  const STK = ['<b>동원</b>산업', '<b>동원</b>시스템즈', '<b>동원</b>개발', '<b>동원</b>금속', '<b>동원</b>수산'];
  const kwPanel = t => {
    if (t === 'no-data') return `<div class="wkr"><div class="no"><b>일치하는 검색 결과가 없어요.</b><span>입력한 검색어를 확인해 주세요.</span></div></div>`;
    if (t === 'no-data-title-body') return `<div class="wkr"><div class="no"><b>일치하는 검색 결과가 없어요.</b><span>입력한 검색어를 확인해 주세요.</span></div><div class="dv"></div>${kr('t', 'tkatjd')}${kr('b', 'tkatjd')}</div>`;
    if (t === 'compact-stock') return `<div class="wkr">${STK.map((s, i) => kr('', s, 1, i === 0)).join('')}</div>`;
    const rows = STK.map((s, i) => kr('s', s, 1, i === 0)).join('') + (t === 'all' ? ['김<b>동원</b>', '최<b>동원</b>'].map(a => kr('a', a, 1)).join('') : '');
    return `<div class="wkr">${rows}<div class="dv"></div>${kr('t', '<b>동원</b>그룹')}${kr('b', '<b>동원</b>몰')}</div>`;
  };
  const reportName = () => `<div class="wrnm"><div class="t"><b>단기 수익성 변동, 장기 성장성은 유효</b><span>이마트<i></i>소매(유통)<i></i>삼성증권<i></i>오동환, 유혜림<i></i>2026.07.31 16:00</span></div><button type="button" class="wbm" data-bm aria-pressed="false" aria-label="북마크">${bm(false)}</button></div>`;
  const BUL = ['전력 수급 불균형 해결을 위한 ESS 수요 증가, 글로벌 정책 지원 및 대규모 투자로 인해 산업 고성장 기대', '핵심 고객사와 기술 공동 개발로 2024년 하반기 대용량 수냉식 ESS 냉각시스템 (ESS P) 양산 예정', '리스크 요인은 1) 내연기관 부문의 높은 매출원가율, 2) 특정 고객사에 편중된 ESS 부문의 매출 구조'];
  const SUMB = ['2026년 이익 및 배당 조기 정상화 전망, AI 데이터센터 이익이 본사 배당으로 연결되면서 주가 상승 기대감 높아질 전망', 'AI 결합 요금제 출시로 ARPU 상승 기대감 높아질 것, 밸류에이션 감안 시 한 단계 높은 주가 형성 전망', '2026년 높은 이익 성장 전망, 자사주 매입 본격화되면서 수급 개선 전망'];
  const cellSum = t => t === 'business' ? `<div class="wcs bz"><ul>${SUMB.slice(0, 2).map(b => `<li>${b}</li>`).join('')}</ul></div>` : `<div class="wcs"><div class="h">${t === 'comp' ? '<a>삼성전자</a><em>005930</em>' : ''}너무 싸다고, 이제는 말할 수 있다</div><ul>${SUMB.map(b => `<li>${b}</li>`).join('')}</ul></div>`;
  const ROWS = [['2026.06.06', '삼성전자', '2분기 반도체 바닥 확인, 하반기 회복 본격화', '이은지', '하나증권', 'BUY', '98,000', 18], ['2026.06.06', 'SK하이닉스', 'HBM 점유율 확대가 실적을 끌어올린다', '김민수', 'KB증권', 'BUY', '260,000', 12], ['2026.06.05', 'NAVER', '광고 회복과 AI 서비스 수익화', '박지훈', '삼성증권', 'BUY', '240,000', 9], ['2026.06.05', '현대차', '하이브리드 비중 확대로 수익성 방어', '최유진', '미래에셋증권', 'BUY', '310,000', 15], ['2026.06.04', 'LG에너지솔루션', 'ESS 수주가 다음 성장의 축', '정다은', 'NH투자증권', 'HOLD', '420,000', 21]];
  const table = kind => {
    const H = kind === 'company' ? ['발간일', '종목명', '제목', '작성자', '제공사', '투자의견', '목표주가', 'EPS', '페이지'] : kind === 'hot' ? ['순위', '발간일', '분류', '제목', '작성자', '제공사', '투자의견', '목표주가', '조회'] : ['발간일', '분류', '제목', '작성자', '제공사', '투자의견', '목표주가', '페이지'];
    const body = ROWS.map((r, i) => { const [d, s, t, a, h, o, p, pg] = r; const cells = kind === 'company' ? [d, `<span class="tk">${s}</span>`, t, a, h, o, p, (pg * 410).toLocaleString(), pg] : kind === 'hot' ? [i + 1, d, `<span class="mk">기업</span>${s}`, t, a, h, o, p, (980 - i * 97).toLocaleString()] : [d, `<span class="mk">기업</span>${s}`, t, a, h, o, p, pg]; return `<tr>${cells.map((c, k) => { const hk = H[k]; const cls = hk === '제목' ? 'ti' : hk === '투자의견' ? 'op' : /목표주가|EPS|페이지|조회|순위/.test(hk) ? 'n' : ''; return `<td class="${cls}">${c}</td>`; }).join('')}</tr>`; }).join('');
    return `<div style="width:100%;overflow-x:auto"><table class="wrt"><thead><tr>${H.map(h => `<th class="${/목표주가|EPS|페이지|조회|순위/.test(h) ? 'n' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
  };
  const svcMain = type => { const T = ['전체', '기업', '산업', '경제', '주식', '채권', '해외', '파생', '펀드∙ETF', '기타']; const rt = type === 'date-range' ? '<span>2026.06.27 ~ 2026.06.29 기준</span><span>1,127개</span><button type="button" class="wvc">15개씩 보기</button>' : type === 'listing' ? '<span>50개</span>' : type === 'list-view' ? '<span>1,127개</span><button type="button" class="wvc">15개씩 보기</button>' : '<span>1,127개</span>'; return `<div class="wst"><div class="mr"><div class="tg">${T.map((t, i) => `<button type="button" class="wtb${i === 0 ? ' on' : ''}" data-grp="t" aria-pressed="${i === 0}">${t}</button>`).join('')}</div><div class="rt">${rt}</div></div></div>`; };
  const mainMenu = () => svcMain('default').replace(/<div class="rt">.*?<\/div><\/div><\/div>$/, '</div></div>');
  const subMenu = () => { const S = ['전체', '기업', '기업전략', '신규상장', 'IPO전략', '비상장', 'IR리포트', '스몰캡']; return `<div class="wst sub"><div class="sr">${S.map((t, i) => `<button type="button" class="wss${i === 0 ? ' on' : ''}" data-grp="s" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></div>`; };
  const ddFocus = t => `<div class="wsp">${t === 'popular' ? popBlock() : histBlock(t === 'history')}</div>`;
  const code = t => t === 'code-2' ? '<span class="wscd">581105<i></i>11084</span>' : t === 'provider' ? '<span class="wscd pv">028050</span>' : '<span class="wscd">028050</span>';

  Object.assign(L, {
    'filter-items': { rows: ['reset', ['true', 'false']], cols: ['모습', ['기간 단추를 눌러 보세요']], card: { reset: 'true' }, wide: true, render: p => filterItems(p.reset === 'true') },
    'condition-folding': { rows: ['icon · fold', ['true · false', 'true · true', 'false · false', 'false · true']], cols: ['state', ['default', 'hover']], card: { 'icon · fold': 'true · false', state: 'default' },
      render: p => { const [ic, f] = p['icon · fold'].split(' · '); return fold(ic === 'true', f === 'true', p.state === 'hover'); } },
    'modal-check-label': { rows: ['type', ['1d-bold', '1d-regular', '2d-fold', '2d-unfold', '3d-sub']], cols: ['모습', ['눌러서 체크']], card: { type: '1d-bold' }, render: p => mcl(p.type) },
    'search-field': { rows: ['종류', ['search-field']], cols: ['모습', ['기본']], card: { 종류: 'search-field' }, wide: true, render: () => searchField() },
    'searchbar-focus': { rows: ['type · data', ['history · false', 'history · true', 'history-keyword · false', 'history-keyword · true']], cols: ['모습', ['× 로 검색어 지우기']], card: { 'type · data': 'history-keyword · true' }, wide: true,
      render: p => { const [t, d] = p['type · data'].split(' · '); return focusPanel(t === 'history-keyword', d === 'true'); } },
    'searchbar-keyword-new': { rows: ['type', ['all', 'stock-keyword', 'no-data-title-body', 'no-data', 'compact-stock']], cols: ['모습', ['기본']], card: { type: 'stock-keyword' }, wide: true, render: p => kwPanel(p.type) },
    'report-name': { rows: ['종류', ['report-name']], cols: ['모습', ['북마크를 눌러 보세요']], card: { 종류: 'report-name' }, wide: true, render: () => reportName() },
    'label-list-item': { rows: ['종류', ['label-list-item']], cols: ['모습', ['기본']], card: { 종류: 'label-list-item' }, render: () => '<div class="wlli"><span>반도체 및 관련장비-무어의 법칙은 죽었다-한계에 부딪힌 무어의 법칙</span><em>2026.06.10</em></div>' },
    'summary-item': { rows: ['종류', ['summary-item']], cols: ['모습', ['기본']], card: { 종류: 'summary-item' }, render: () => '<span class="wsmi">· 최근 3개월 동안 증권사에서 발표된 추정치를 기준으로 한 컨센서스입니다.</span>' },
    'ruler': { rows: ['종류', ['ruler']], cols: ['모습', ['기본(실제 높이 610)']], card: { 종류: 'ruler' }, render: () => '<span class="wrul"><i></i><b></b></span>' },
    'summary-tooltip': { rows: ['종류', ['summary-tooltip']], cols: ['모습', ['기본']], card: { 종류: 'summary-tooltip' }, wide: true, render: () => `<ul class="wstp">${BUL.map(b => `<li>${b}</li>`).join('')}</ul>` },
    'table-default-all': { rows: ['종류', ['all']], cols: ['모습', ['예시 데이터(줄에 마우스를 올려 보세요)']], card: { 종류: 'all' }, wide: true, render: () => table('all') },
    'table-default-company': { rows: ['종류', ['company']], cols: ['모습', ['예시 데이터']], card: { 종류: 'company' }, wide: true, render: () => table('company') },
    'table-default-hot': { rows: ['종류', ['hot']], cols: ['모습', ['예시 데이터']], card: { 종류: 'hot' }, wide: true, render: () => table('hot') },
    'middle-type': { rows: ['open', ['true', 'false']], cols: ['모습', ['화살표 · 체크를 눌러 보세요']], card: { open: 'true' }, render: p => middle(p.open === 'true') },
    'service-main': { rows: ['type', ['list-view', 'listing', 'date-range']], cols: ['모습', ['탭을 눌러 보세요']], card: { type: 'list-view' }, wide: true, render: p => svcMain(p.type) },
    'main-menu': { rows: ['종류', ['main-menu']], cols: ['모습', ['탭을 눌러 보세요']], card: { 종류: 'main-menu' }, wide: true, render: () => mainMenu() },
    'sub-menu': { rows: ['종류', ['sub-menu']], cols: ['모습', ['탭을 눌러 보세요']], card: { 종류: 'sub-menu' }, wide: true, render: () => subMenu() },
    'img/new-label': { rows: ['종류', ['img/new-label']], cols: ['모습', ['기본']], card: { 종류: 'img/new-label' }, render: () => '<span class="wnl">NEW</span>' },
    'dropdown-focus-type': { rows: ['type', ['none', 'history', 'popular']], cols: ['모습', ['기본']], card: { type: 'history' }, wide: true, render: p => ddFocus(p.type) },
    'search-code-new': { rows: ['type', ['code-2', 'code-1', 'provider']], cols: ['모습', ['기본']], card: { type: 'code-2' }, render: p => code(p.type) },
    'bookmark': { rows: ['종류', ['bookmark']], cols: ['state', ['default', 'hover', 'selected']], card: { 종류: 'bookmark', state: 'selected' },
      render: p => `<button type="button" class="wbm${p.state === 'hover' ? ' is-hover' : p.state === 'selected' ? ' on' : ''}" ${p.state === 'default' ? 'data-bm' : 'tabindex="-1"'} aria-pressed="${p.state === 'selected'}" aria-label="북마크">${bm(p.state === 'selected')}</button>` },
    'cell-summary': { rows: ['종류', ['cell-summary']], cols: ['모습', ['기본']], card: { 종류: 'cell-summary' }, wide: true, render: () => cellSum('report') },
    'cell-summary-comp': { rows: ['종류', ['cell-summary-comp']], cols: ['모습', ['기본']], card: { 종류: 'cell-summary-comp' }, wide: true, render: () => cellSum('comp') },
    'cell-summary-business': { rows: ['종류', ['cell-summary-business']], cols: ['모습', ['기본']], card: { 종류: 'cell-summary-business' }, wide: true, render: () => cellSum('business') },
    'sub-part/2': { rows: ['종류', ['sub-part/2']], cols: ['모습', ['눌러서 체크']], card: { 종류: 'sub-part/2' }, render: () => mcl('3d-sub') },
  });

  document.addEventListener('click', e => {
    const cf = e.target.closest('[data-cf]'); if (cf) { const f = cf.dataset.cf !== 'true'; cf.dataset.cf = f; cf.innerHTML = `조건 선택 ${f ? '접기' : '펼치기'}${ar(f ? 'u' : 'd')}`; return; }
    const mo = e.target.closest('[data-mto]');
    if (mo && e.target.closest('.ex')) { const o = mo.getAttribute('aria-expanded') !== 'true'; mo.setAttribute('aria-expanded', o); mo.querySelector('.ex').innerHTML = ar(o ? 'u' : 'd'); mo.parentElement.querySelector('.kid').hidden = !o; return; }
    const ml = e.target.closest('[data-mcl],[data-mto]');
    if (ml) { const c = ml.querySelector('.wc'), on = c.dataset.s !== 'checked'; c.dataset.s = on ? 'checked' : 'unchecked'; c.querySelector('.bx').innerHTML = on ? chk : ''; const mt = ml.closest('[data-mt]'); if (mt && ml.matches('[data-mto]')) mt.querySelectorAll('.kid .wc').forEach(k => { k.dataset.s = on ? 'checked' : 'unchecked'; k.querySelector('.bx').innerHTML = on ? chk : ''; }); return; }
    const hc = e.target.closest('[data-hc]'); if (hc) { const cs = hc.closest('.cs'); hc.parentElement.remove(); if (!cs.children.length) cs.outerHTML = '<div class="em">최근 검색한 내용이 없어요.</div>'; return; }
    const hx = e.target.closest('[data-hx]'); if (hx) { const blk = hx.closest('.hd').parentElement; const cs = blk.querySelector('.cs'); if (cs) cs.outerHTML = '<div class="em">최근 검색한 내용이 없어요.</div>'; hx.remove(); return; }
    const b = e.target.closest('[data-bm]'); if (b) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); b.innerHTML = bm(on); }
  });
})();

// ── 4~6단계: 리포트 스크리너 · 시장 시그널 · 기업분석 · 섹터 · 종목 발굴 · ETF (2026-12-01) ──
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const one = (n, p) => L[n] ? L[n].render(p) : '';
  const info = '<svg class="winfo" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 11V7.5M8 5h0" stroke="var(--c-ic-inverse)" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const srch = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1.6"/><path d="m13.5 13.5 3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const back = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16 10H4m5-5-5 5 5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const css = `
  .wci{width:360px;box-sizing:border-box;padding:16px 20px;border:1px solid var(--c-bd-light);border-radius:8px;background:var(--c-bg-area);text-align:left;font-size:13px;color:var(--c-tx-text)}
  .wci.on{border-color:var(--c-bd-card-hover);background:var(--c-bg-card-hover)} .wci .t{margin-bottom:10px;font-size:14px;font-weight:500} .wci.on .t{color:var(--c-tx-brand)}
  .wci .r{display:flex;align-items:center;gap:6px;min-height:31px;white-space:nowrap} .wci .r .l{width:88px;flex:none;color:var(--c-tx-label)} .wci .r .l::before{content:'· ';color:var(--c-ic-ui)}
  .wci .r .o{display:inline-flex;align-items:center;gap:6px;min-width:84px} .wci .wc{flex:none}
  .wsp2{display:inline-flex;align-items:center;justify-content:center;gap:2px;width:${'42px'};height:26px;box-sizing:border-box;border:1px solid var(--c-bd-input);border-radius:4px;background:var(--c-bg-primary);font-size:14px;color:var(--c-tx-primary)}
  .wsp2 input{width:28px;border:0;background:none;font:inherit;text-align:center;color:inherit;outline:none;-moz-appearance:textfield} .wsp2 input::-webkit-inner-spin-button{opacity:1;height:18px}
  .wsp2:focus-within,.wsp2.on{border-color:var(--c-bd-input-focus);background:var(--c-bg-input-focus)} .wsp2.w{width:56px} .wsp2.w input{width:44px}
  .wbl{font-size:13px;color:var(--c-tx-label);white-space:nowrap} .wbl::before{content:'· ';color:var(--c-ic-ui)}
  .wbk{display:inline-flex;align-items:center;gap:8px;border:0;background:none;padding:0;font:inherit;font-size:15px;font-weight:500;color:var(--c-tx-text);cursor:pointer} .wbk svg{color:var(--c-ic-ui-bold)} .wbk:hover,.wbk.is-hover{color:var(--c-tx-brand)} .wbk:hover svg,.wbk.is-hover svg{color:var(--c-ic-brand)}
  .wcn{display:flex;align-items:baseline;gap:10px;white-space:nowrap} .wcn b{font-size:20px;font-weight:700;color:var(--c-tx-primary)} .wcn span{display:inline-flex;gap:8px;font-size:12px;color:var(--c-tx-description)} .wcn i{width:1px;height:10px;align-self:center;background:var(--c-divider-vertical)}
  .wch{width:100%;min-width:640px;box-sizing:border-box;padding:20px 24px;border:1px solid var(--c-bd-light);border-radius:10px;background:var(--c-bg-primary);text-align:left}
  .wch .hd{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600;color:var(--c-tx-text)} .wch .hd em{margin-left:6px;font-style:normal;font-weight:400;font-size:12px;color:var(--c-tx-description)}
  .wch svg text{font-family:inherit;font-size:10px;fill:var(--c-tx-description)} .wch svg .g{stroke:var(--c-divider-gap)} .wch svg .z{stroke:var(--c-divider-light)}
  .wch .bar{cursor:pointer} .wch .bar:hover rect{opacity:.75} .wch .lg{display:flex;justify-content:center;gap:24px;margin-top:6px;font-size:11px;color:var(--c-tx-text)} .wch .lg span{display:inline-flex;align-items:center;gap:6px}
  .wch .tip{position:absolute;pointer-events:none;padding:10px 12px;border:1px solid var(--c-bd-light);border-radius:8px;background:var(--c-bg-primary);box-shadow:0 0 10px 2px rgba(0,0,0,.08);font-size:12px;white-space:nowrap} .wch .tip[hidden]{display:none} .wch .tip b{display:block;margin-bottom:6px}
  .wsg2{display:flex;gap:16px;flex-wrap:wrap} .wsg2>*{flex:1;min-width:300px}
  .wtd{width:100%;min-width:900px;border-collapse:collapse;font-size:13px;text-align:left} .wtd th{height:32px;padding:0 10px;border-bottom:1px solid var(--c-divider-light);font-weight:500;color:var(--c-tx-th);white-space:nowrap} .wtd th.s{color:var(--c-tx-th-selected)}
  .wtd td{height:34px;padding:0 10px;border-bottom:1px solid var(--c-divider-gap);color:var(--c-tx-cell);white-space:nowrap} .wtd tr:hover td{background:var(--c-bg-row-hover)} .wtd .n{text-align:right} .wtd .up{color:var(--c-ic-increase);font-size:9px} .wtd .mk{display:inline-grid;place-items:center;height:18px;padding:0 5px;margin-right:6px;border-radius:2px;font-size:11px;background:var(--c-bg-tag-market-1);color:var(--c-tx-tag-market-1)}
  .wtd .ft td{border:0;padding-top:10px;font-size:11px;color:var(--c-tx-description);white-space:normal}
  .wdn{display:inline-flex;width:110px;height:8px;border-radius:2px;overflow:hidden} .wdn i{display:block;height:100%}
  .wud2{display:inline-block;width:16px;height:66px;border-radius:2px}
  .wcs2{width:100%;max-width:1000px;text-align:left} .wcs2 .sr{display:flex;align-items:center;gap:8px;width:320px;max-width:100%;margin:0 auto 16px;height:36px;padding:0 16px;border:1px solid var(--c-bd-select);border-radius:999px;font-size:13px;color:var(--c-tx-placeholder)} .wcs2 .sr span{flex:1} .wcs2 .sr svg{color:var(--c-ic-ui)}
  .wcf2{display:flex;align-items:center;gap:20px;padding:18px 20px;border:1px solid var(--c-bd-light);border-radius:10px;background:var(--c-bg-primary);box-shadow:0 0 10px 2px rgba(0,0,0,.08)} .wcf2.c{padding:10px 14px;gap:14px}
  .wcf2 .lg2{display:grid;place-items:center;width:48px;height:48px;border-radius:4px;background:#1428a0;color:#fff;font-size:8px;font-weight:700;flex:none} .wcf2.c .lg2{width:34px;height:34px}
  .wcf2 .nm b{font-size:20px;font-weight:700;color:var(--c-tx-primary)} .wcf2 .nm .s{display:inline-flex;gap:8px;margin-left:10px;font-size:12px;color:var(--c-tx-description);vertical-align:3px} .wcf2 .nm .m{margin-top:8px;display:flex;gap:8px;font-size:12px;color:var(--c-tx-description)} .wcf2 i.v{width:1px;height:10px;align-self:center;background:var(--c-divider-vertical);display:inline-block}
  .wcf2 .ks{margin-left:auto;display:flex} .wcf2 .k{padding:0 20px;border-left:1px solid var(--c-divider-gap)} .wcf2 .k span{display:flex;align-items:center;gap:4px;font-size:12px;color:var(--c-tx-label)} .wcf2 .k b{display:block;margin-top:4px;font-size:15px;color:var(--c-tx-primary)}
  .wcf2.c .kk{display:flex;gap:12px;align-items:center;font-size:12px;color:var(--c-tx-label)} .wcf2.c .kk b{color:var(--c-tx-primary)} .wcf2.c .sr2{margin-left:auto;display:flex;align-items:center;gap:8px;width:190px;height:32px;padding:0 12px;border:1px solid var(--c-bd-select);border-radius:999px;font-size:12px;color:var(--c-tx-placeholder)} .wcf2.c .sr2 span{flex:1}
  .wmf text{font-size:12px;fill:var(--c-tx-label);font-family:inherit} .wmf .ax{stroke:var(--c-divider-light)} .wmf .rg{fill:none;stroke:var(--c-divider-light)} .wmf .dt{fill:var(--c-ic-brand);fill-opacity:.15;stroke:var(--c-ic-brand);stroke-width:1.5}
  .wai{display:inline-flex;align-items:center;height:32px;padding:0 14px;border-radius:999px;font-size:14px;font-weight:500} .wai.up{background:var(--c-bg-tag-market-5, #fff0f3);color:var(--c-tx-increase)} .wai.dn{background:var(--c-bg-ui-hover);color:var(--c-tx-decrease)}
  .wcc{width:362px;box-sizing:border-box;padding:20px 24px;border:1px solid var(--c-bd-light);border-radius:10px;background:var(--c-bg-secondary);text-align:left} .wcc .l{font-size:13px;color:var(--c-tx-label)} .wcc .v{margin-top:10px;display:flex;align-items:baseline;gap:8px;font-size:18px;font-weight:700;color:var(--c-tx-primary)} .wcc .v i{font-style:normal;font-weight:400;color:var(--c-divider-vertical)} .wcc .v span{font-size:13px;font-weight:500;color:var(--c-tx-increase)} .wcc .v em{font-style:normal;font-size:13px;font-weight:400;color:var(--c-tx-description)}
  .wcfl{width:290px;box-sizing:border-box;padding:16px;border-radius:6px;text-align:left;cursor:pointer} .wcfl:hover,.wcfl.is-hover{background:var(--c-bg-secondary)} .wcfl.on{background:var(--c-bg-secondary)} .wcfl.on b{color:var(--c-tx-brand)} .wcfl b{display:block;font-size:14px;font-weight:500;color:var(--c-tx-text)} .wcfl span{display:block;margin-top:8px;font-size:13px;color:var(--c-tx-description)} .wcfl.no{text-align:center;font-size:13px;color:var(--c-tx-description);cursor:default} .wcfl.no:hover{background:none}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ── 스크리너 조건 ──
  const spin = (v, on, w) => `<span class="wsp2${w ? ' w' : ''}${on ? ' on' : ''}"><input type="number" value="${v}" aria-label="숫자"></span>`;
  const cb = (on, label) => `<label class="o">${one('checkbox', { state: on ? 'checked' : 'unchecked', 모습: 'default' })}${label || ''}</label>`;
  const sw = (on, label) => `<span class="o">${one('switch', { size: 'xs', state: 'default', 'switch-on': String(on) })}${label}</span>`;
  const CI = {
    'rarity': ['희소성이 높은 종목 리포트', on => [`${cb(on)}최초·직전 리포트 발간 이후 ${spin(6, on)} 개월 이상 경과한 종목`, `${cb(on)}최근 6개월 내 발간 건수 ${spin(2, on)} 건 이하 종목`, on ? `${cb(on)}스몰캡(시가총액 300위 미만) 종목` : `${cb(on)}시가총액 ${spin(1000, on, 1)} 억원 이하 스몰캡 종목`]],
    'interest': ['시장의 관심이 높은 종목 리포트', on => [`${cb(on)}최근 1주일 이내 발간 건수 ${spin(5, on)} 건 이상인 종목`, `${cb(on)}최근 ${spin(5, on)} 일 이내 조회수 100회 이상인 리포트`, `${cb(on)}전체 사용자 관심 등록수 Top 10 종목`]],
    'estimate': ['추정치가 변화한 종목 리포트', on => ['투자의견 변화', '목표주가 변화', 'EPS 추정 변화'].map(l => `<span class="l">${l}</span>${sw(on, '상향')}${sw(false, '하향')}`)],
    'consensus': ['컨센서스가 경신된 종목 리포트', on => [`<span class="l">목표주가 경신</span>${sw(on, '최고가')}${sw(false, '최저가')}`, `<span class="l">EPS 추정 경신</span>${sw(false, '최고가')}${sw(false, '최저가')}`, `${cb(on)}목표주가 괴리율 ${spin(30, on)} % 이상 종목`]],
    'investor': ['투자주체별 순매수 · 순매도가 높은 종목 리포트', on => [`<span class="l">투자주체</span>${cb(on, '기관')}${cb(on, '외국인')}`, `<span class="l">매수 · 매도</span>${sw(on, '순매수')}${sw(false, '순매도')}`, `<span class="l">상세 조건</span>상위 ${spin(10, on)} % 이상`]],
    'price': ['단기 주가 등락이 큰 종목 리포트', on => [`<span class="l">비교 시점</span>${sw(on, '전일대비')}${sw(false, '일주일전 대비')}`, `<span class="l">등락 구분</span>${sw(on, '상승')}${sw(false, '하락')}`, `<span class="l">상세 조건</span>${spin(10, on)} % 이상`]],
  };
  const condItem = (k, on) => `<div class="wci${on ? ' on' : ''}"><div class="t">${CI[k][0]}</div>${CI[k][1](on).map(r => `<div class="r">${r}</div>`).join('')}</div>`;

  // ── 시장 시그널 ──
  const BRK = [['DS투자증권', 19.72], ['다올투자증권', 18.72], ['메리츠증권', 15.01], ['유진투자증권', 7.78], ['미래에셋증권', 6.97], ['삼성증권', 4.85], ['NH투자증권', 4.42], ['BNK투자증권', 4.21], ['하나증권', 3.24], ['KB증권', 2.24], ['현대차증권', 1.74], ['키움증권', -0.84], ['미래에셋증권', -0.84], ['iM증권', -0.84]];
  function barChart(data, w = 1000, h = 260) {
    const top = 30, bot = 40, left = 40, ch = h - top - bot, max = 30, min = -10, y = v => top + (max - v) / (max - min) * ch, bw = (w - left) / data.length;
    let g = ''; for (let v = min; v <= max; v += 10) g += `<line class="${v === 0 ? 'z' : 'g'}" x1="${left}" x2="${w}" y1="${y(v)}" y2="${y(v)}"/><text x="${left - 6}" y="${y(v) + 3}" text-anchor="end">${v.toFixed(2)}</text>`;
    const bars = data.map(([n, v], i) => { const x = left + i * bw + bw / 2, y0 = y(0), yv = y(v); return `<g class="bar" data-tipv="${n} ${v > 0 ? '+' : ''}${v}건"><rect x="${x - 7}" y="${Math.min(y0, yv)}" width="14" height="${Math.max(2, Math.abs(yv - y0))}" fill="var(--c-ic-${v >= 0 ? 'increase' : 'decrease'}-chart)"/><text x="${x}" y="${v >= 0 ? yv - 6 : yv + 12}" text-anchor="middle" style="fill:var(--c-tx-${v >= 0 ? 'increase' : 'decrease'}-chart)">${v}</text><text x="${x}" y="${h - 14}" text-anchor="middle">${n}</text></g>`; }).join('');
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="display:block">${g}<text x="${left - 6}" y="16" text-anchor="end">(건)</text>${bars}</svg>`;
  }
  const chartBox = (title, data, wdt) => `<div class="wch" style="position:relative" data-chart><div class="hd">${title}${info}<em>2026.06.27 ~ 2026.06.29 기준</em></div>${barChart(data, wdt)}<div class="tip" hidden></div></div>`;
  const TROW = [['2026.06.06', 'LX인터내셔널', '2분기부터 세 자리 수 이익 성장 시작', '유재선', 1], ['2026.06.06', '반도체와반도체장비', '매력적인 가격대, 매수 기회', '이준호', 0], ['2026.06.06', '크래프트', '매력적인 가격대, 매수 기회', '이준호', 1], ['2026.06.05', '반도체와반도체장비', '매력적인 가격대, 매수 기회', '이준호', 0], ['2026.06.05', 'LX인터내셔널', '2분기부터 세 자리 수 이익 성장 시작', '유재선', 1]];
  const sigTable = k => { const H = ['발간일', '종목/분류명', '제목', '작성자', '제공사', `이전 ${k}`, '', `현재 ${k}`, '변동률 (%)', '페이지수'];
    return `<div style="width:100%;overflow-x:auto"><table class="wtd"><thead><tr>${H.map((h, i) => `<th class="${i === 0 ? 's' : ''} ${i >= 5 ? 'n' : ''}">${h}${i === 0 ? ' ↓' : ''}</th>`).join('')}</tr></thead><tbody>${TROW.map(([d, s, t, a, m]) => `<tr><td>${d}</td><td>${m ? '<span class="mk">코스피</span>' : ''}${s}</td><td>${t}</td><td>${a}</td><td>하나증권</td><td class="n">250,000</td><td class="n"><span class="up">▲</span></td><td class="n">290,000</td><td class="n">19.72</td><td class="n">1</td></tr>`).join('')}<tr class="ft"><td colspan="10">· 목표주가 · 투자의견 · EPS 의 상 · 하향은 최근 1년 안에 발간된 리포트를 기준으로 비교해요.</td></tr></tbody></table></div>`; };
  const dnUp = () => '<span class="wdn" title="상향 75% · 하향 25%"><i style="width:75%;background:var(--c-ic-increase)"></i><i style="width:25%;background:var(--c-ic-decrease)"></i></span>';

  // ── 기업분석 · 섹터 · 종목 발굴 · ETF ──
  const compInfo = compact => compact
    ? `<div class="wcf2 c"><span class="lg2">SAMSUNG</span><span class="nm"><b>삼성전자</b><span class="s">005930 · 코스피</span></span><span class="kk"><i class="v"></i>PER <b>23.45</b> PBR <b>4.45</b><i class="v"></i>현금배당수익률 <b>0.59%</b></span><span class="sr2"><span>다른 종목 검색</span>${srch}</span></div>`
    : `<div class="wcf2"><span class="lg2">SAMSUNG</span><div class="nm"><div><b>삼성전자</b><span class="s">005930<i class="v"></i>12월 결산</span></div><div class="m">KOSPI<i class="v"></i>코스피 전기·전자<i class="v"></i>WI26 반도체<i class="v"></i>K200<i class="v"></i>NXT</div></div><div class="ks">${[['PER', '23.45'], ['PER (Fwd.12M)', '3.45'], ['업종 PER', '36.45'], ['PBR', '4.45'], ['현금배당수익률', '0.59 %']].map(([k, v]) => `<div class="k"><span>${k}${info}</span><b>${v}</b></div>`).join('')}</div></div>`;
  const compSearch = compact => `<div class="wcs2">${compact ? '' : `<div class="sr"><span>종목, 종목코드 검색</span>${srch}</div>`}${compInfo(compact)}</div>`;
  const AX = ['베타', '변동성', '밸류', '거래도', '기업규모', '단기 Return', '모멘텀', '거시경제 민감도', '기업투자', '성장성', '수익건전성', '배당성'];
  const VAL = [.7, .45, .6, .3, .85, .5, .65, .4, .55, .75, .6, .35];
  function multi(data) { const cx = 150, cy = 130, R = 100, pt = (i, r) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 12; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const ring = r => `<polygon class="rg" points="${AX.map((_, i) => pt(i, r).join(',')).join(' ')}"/>`;
    return `<svg class="wmf" viewBox="0 0 300 262" width="300">${[1, .66, .33].map(k => ring(R * k)).join('')}${AX.map((_, i) => `<line class="ax" x1="${cx}" y1="${cy}" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}"/>`).join('')}${data ? `<polygon class="dt" points="${data.map((v, i) => pt(i, R * v).join(',')).join(' ')}"/>` : ''}${AX.map((t, i) => { const [x, y] = pt(i, R + 18); return `<text x="${x}" y="${y + 4}" text-anchor="middle">${t.length > 6 ? t.slice(0, 4) : t}</text>`; }).join('')}</svg>`; }
  const MON = ['2025.10', '2025.11', '2025.12', '2026.01', '2026.02', '2026.03', '2026.04', '2026.05', '2026.06', '2026.07', '2026.08', '2026.09'], VOL = [980, 940, 770, 1000, 1240, 1380, 1340, 1371, 1600, 1950, 1790, 950], AMT = [16, 16.2, 15, 17.8, 19.3, 20.6, 21.8, 29, 32.5, 34.5, 28, 20.5];
  function combo() { const w = 1000, h = 250, l = 40, r = 60, t = 20, b = 30, cw = (w - l - r) / 12, ch = h - t - b, yv = v => t + ch - v / 2266 * ch, ya = v => t + ch - (v - 10) / 40 * ch;
    let g = ''; [0, 566, 1133, 1699, 2266].forEach((v, i) => { g += `<line class="g" x1="${l}" x2="${w - r}" y1="${yv(v)}" y2="${yv(v)}"/><text x="${l - 6}" y="${yv(v) + 3}" text-anchor="end">${v.toLocaleString()}</text><text x="${w - r + 6}" y="${yv(v) + 3}">${(10000 + i * 10000).toLocaleString()}</text>`; });
    const bars = MON.map((m, i) => `<g class="bar" data-tipv="${m} · 월간평균거래량 ${VOL[i].toLocaleString()}천주 · 월간평균거래대금 ${(AMT[i] * 1000).toLocaleString()}백만원"><rect x="${l + i * cw + cw / 2 - 9}" y="${yv(VOL[i])}" width="18" height="${t + ch - yv(VOL[i])}" fill="var(--c-ic-decrease-chart)" fill-opacity=".75"/><text x="${l + i * cw + cw / 2}" y="${h - 10}" text-anchor="middle">${m}</text></g>`).join('');
    const line = `<polyline fill="none" stroke="var(--c-ic-increase-chart)" stroke-width="1.5" points="${MON.map((_, i) => `${l + i * cw + cw / 2},${ya(AMT[i])}`).join(' ')}"/>`;
    return `<div class="wch" style="position:relative" data-chart><svg viewBox="0 0 ${w} ${h}" width="100%" style="display:block"><text x="${l - 6}" y="12" text-anchor="end">(천주)</text><text x="${w - r + 6}" y="12">(백만원)</text>${g}${bars}${line}</svg><div class="lg"><span><i style="width:10px;height:10px;background:var(--c-ic-decrease-chart)"></i>월간평균거래량</span><span><i style="width:14px;height:2px;background:var(--c-ic-increase-chart)"></i>월간평균거래대금</span></div><div class="tip" hidden></div></div>`; }
  const ana = up => `<span class="wai ${up ? 'up' : 'dn'}">${up ? '금융 +2.55%' : '건강관리 -3.76%'}</span>`;
  const cur = chg => `<div class="wcc"><div class="l">유상증자</div><div class="v">49.81조${chg ? '<i>/</i><span>+1,220원</span><em>(4.68%)</em>' : ''}</div></div>`;
  const cfl = st => st === 'empty' ? '<div class="wcfl no">기관투자자가 없어요.</div>' : `<div class="wcfl${st === 'hover' ? ' is-hover' : st === 'selected' ? ' on' : ''}" data-cfl><b>삼성자산운용</b><span>48종목 · 최다 보유 - KB발해인프라</span></div>`;

  Object.assign(L, {
    'condition-item': { rows: ['type', Object.keys(CI)], cols: ['active', ['false', 'true']], card: { type: 'estimate', active: 'true' }, minCol: 380, wide: true, render: p => condItem(p.type, p.active === 'true') },
    'condition-item-all': { rows: ['active', ['false', 'true']], cols: ['모습', ['조건 판 묶음']], card: { active: 'true' }, wide: true, render: p => `<div class="wsg2">${['rarity', 'interest', 'estimate'].map(k => condItem(k, p.active === 'true')).join('')}</div>` },
    'input-spinner': { rows: ['state', ['default', 'focus']], cols: ['모습', ['숫자를 바꿔 보세요']], card: { state: 'default' }, render: p => spin(3, p.state === 'focus') },
    'input-item': { rows: ['종류', ['input-item']], cols: ['모습', ['기본']], card: { 종류: 'input-item' }, render: () => spin(5, false) },
    'check-select-item': { rows: ['종류', ['check-select-item']], cols: ['모습', ['눌러서 체크']], card: { 종류: 'check-select-item' }, render: () => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px">${one('checkbox', { state: 'unchecked', 모습: 'default' })}기관</span>` },
    'bullet-label': { rows: ['종류', ['bullet-label']], cols: ['모습', ['기본']], card: { 종류: 'bullet-label' }, render: () => '<span class="wbl">투자의견 변화</span>' },
    'switch-item': { rows: ['종류', ['switch-item']], cols: ['모습', ['눌러서 켜고 끄기']], card: { 종류: 'switch-item' }, render: () => `<span style="display:inline-flex;align-items:center;gap:6px;font-size:13px">${one('switch', { size: 'xs', state: 'default', 'switch-on': 'true' })}상향</span>` },
    'back-btn': { rows: ['state', ['default', 'hover']], cols: ['모습', ['기본']], card: { state: 'default' }, render: p => `<button type="button" class="wbk${p.state === 'hover' ? ' is-hover' : ''}">${back}이전 페이지 이동</button>` },
    'corp-name': { rows: ['종류', ['corp-name']], cols: ['모습', ['기본']], card: { 종류: 'corp-name' }, render: () => '<span class="wcn"><b>삼성전자</b><span>005930<i></i>KOSPI 전기전자<i></i>반도체와반도체장비</span></span>' },
    'm-chart-box-2': { rows: ['종류', ['m-chart-box-2']], cols: ['모습', ['막대에 마우스를 올려 보세요']], card: { 종류: 'm-chart-box-2' }, wide: true, render: () => `<div class="wsg2">${chartBox('투자의견 상향', BRK.slice(0, 7), 520)}${chartBox('투자의견 하향', BRK.slice(7), 520)}</div>` },
    'm-chart-box-3': { rows: ['종류', ['m-chart-box-3']], cols: ['모습', ['막대에 마우스를 올려 보세요']], card: { 종류: 'm-chart-box-3' }, wide: true, render: () => chartBox('제공사별 투자의견 추정 변동 현황', BRK) },
    'table-default-1': { rows: ['종류', ['목표주가']], cols: ['모습', ['예시 데이터']], card: { 종류: '목표주가' }, wide: true, render: () => sigTable('목표주가') },
    'table-default-2': { rows: ['종류', ['EPS']], cols: ['모습', ['예시 데이터']], card: { 종류: 'EPS' }, wide: true, render: () => sigTable('EPS') },
    'table-default-3': { rows: ['종류', ['투자의견']], cols: ['모습', ['예시 데이터']], card: { 종류: '투자의견' }, wide: true, render: () => sigTable('투자의견') },
    'up': { rows: ['종류', ['up']], cols: ['모습', ['gradient-increase']], card: { 종류: 'up' }, render: () => '<span class="wud2" style="background:linear-gradient(0deg, rgba(246,139,167,0) 20%, rgba(248,174,193,0.7) 83%)"></span>' },
    'down': { rows: ['종류', ['down']], cols: ['모습', ['gradient-decrease']], card: { 종류: 'down' }, render: () => '<span class="wud2" style="background:linear-gradient(0deg, rgba(88,117,237,0) 20%, rgba(146,165,241,0.7) 100%)"></span>' },
    'bar/cell-dow-nup': { rows: ['종류', ['bar/cell-dow-nup']], cols: ['모습', ['상향 · 하향 비율']], card: { 종류: 'bar/cell-dow-nup' }, render: () => dnUp() },
    'comp-search': { rows: ['type', ['default', 'compact']], cols: ['모습', ['기본']], card: { type: 'default' }, wide: true, render: p => compSearch(p.type === 'compact') },
    'comp-info': { rows: ['type', ['stock', 'compact']], cols: ['모습', ['기본']], card: { type: 'stock' }, wide: true, render: p => compInfo(p.type === 'compact') },
    'bg-multifactor': { rows: ['종류', ['bg-multifactor']], cols: ['모습', ['예시 값']], card: { 종류: 'bg-multifactor' }, render: () => multi(VAL) },
    '12-polygon': { rows: ['종류', ['12-polygon']], cols: ['모습', ['눈금']], card: { 종류: '12-polygon' }, render: () => multi(null) },
    'analysis-info': { rows: ['type', ['up', 'down']], cols: ['모습', ['기본']], card: { type: 'up' }, render: p => ana(p.type === 'up') },
    'current-card': { rows: ['type', ['default', 'with-change']], cols: ['모습', ['기본']], card: { type: 'with-change' }, render: p => cur(p.type === 'with-change') },
    'cf-list-sub': { rows: ['state', ['default', 'hover', 'selected', 'empty']], cols: ['모습', ['기본']], card: { state: 'selected' }, render: p => cfl(p.state) },
    'chart/combo-sparse': { rows: ['종류', ['chart/combo-sparse']], cols: ['모습', ['막대에 마우스를 올려 보세요']], card: { 종류: 'chart/combo-sparse' }, wide: true, render: () => combo() },
  });

  // 차트 막대 마우스 → 말풍선
  document.addEventListener('mousemove', e => {
    const box = e.target.closest('[data-chart]'); if (!box) return; const tip = box.querySelector('.tip'); const b = e.target.closest('.bar');
    if (!b) { tip.hidden = true; return; } const r = box.getBoundingClientRect(); tip.hidden = false; tip.innerHTML = b.dataset.tipv.split(' · ').map((s, i) => i ? `<div>${s}</div>` : `<b>${s}</b>`).join('');
    tip.style.left = Math.min(e.clientX - r.left + 12, r.width - tip.offsetWidth - 8) + 'px'; tip.style.top = (e.clientY - r.top - tip.offsetHeight - 10) + 'px';
  });
  document.addEventListener('click', e => { const c = e.target.closest('[data-cfl]'); if (c) { c.parentElement.closest('.lv-grid') ? c.classList.toggle('on') : 0; } });
})();

// 7단계 부가정보: 달력 칸 · 일정 칩 · 주간 일정 칩 · 상장 단계 표시 + 요소(event-chip · date · swiper · bullet-icon). 피그마 08 부가정보 값
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const C6 = ['red', 'green', 'purple', 'blue', 'teal', 'yellow'];
  const CL = { red: 'IPO', green: '유상증자', purple: '경제', blue: 'EB', teal: 'FB', yellow: 'SB' };
  const chipCss = C6.map(c => `.wcm.${c}{background:var(--c-cp-bg-${c})} .wcm.${c} .d{background:var(--c-cp-dot-${c})} .wcm.${c} .l{color:var(--c-cp-tx-${c})}
  .wcm.${c}:hover,.wcm.${c}.is-hover{background:var(--c-cp-bg-${c}-hover)}`).join('\n');
  const EC = ['purple', 'blue', 'teal', 'red', 'violet', 'green', 'yellow'];
  const ecCss = EC.map(c => `.wevc.${c}{background:var(--c-cp-bg-${c});color:var(--c-cp-tx-${c === 'teal' ? 'green' : c})} .wevc.${c}:hover,.wevc.${c}.is-hover{background:var(--c-cp-bg-${c}-hover)}`).join('\n');
  // 주간 일정 칩: 종류 → 색 (액면변경은 회색 판)
  const WK = [['배당', 'purple', '배당'], ['상호변경', 'red', '상호변경'], ['유상/무상 증자', 'yellow', '유상증자(3자배정)'], ['실적', 'green', '실적발표 · 09:00'], ['합병/분할 감자', 'teal', '합병/분할'], ['IR', 'blue', '경영현황 · 08:00'], ['액면변경', 'gray', '액면변경']];
  const wkCss = WK.filter(w => w[1] !== 'gray').map(([, c]) => `.wew.${c}{background:var(--c-cp-bg-${c}-light);border-color:var(--c-cp-dot-${c}-light)} .wew.${c} b{color:var(--c-cp-tx-${c})}
  .wew.${c}:hover,.wew.${c}.is-hover{background:var(--c-cp-bg-${c});border-color:var(--c-cp-dot-${c})}`).join('\n');
  // 상장 단계(service-tag-schedule)
  const ST = {
    'scheduled-for-listing': ['상장 예정', '2026.08.01 ~ 2026.08.12', 'background:var(--c-cp-bg-yellow-light)', 'cp-dot-yellow', 'tx-warning', 'tx-secondary'],
    forecast: ['수요예측', '2026.07.11 ~ 2026.07.30', 'background:var(--c-cp-bg-unselected);border:1px dashed var(--c-cp-dot-unselected)', 'cp-dot-unselected', 'tx-tag', 'tx-secondary'],
    'listing-in-progress': ['상장 진행중', '2026.08.07 ~ 2026.08.12', 'background:var(--c-cp-bg-yellow)', 'cp-dot-yellow', 'cp-tx-yellow', 'tx-secondary'],
    'pending-listing': ['상장 대기', '2026.08.12 ~ 2026.08.16', 'background:var(--c-cp-bg-red)', 'cp-dot-red', 'tx-increase', 'tx-secondary'],
    'pending-listing-2': ['납입', '2026.08.15', 'background:var(--c-cp-bg-red-hover)', 'line-bg-01', 'cp-tx-red', 'tx-text-mid'],
    'listing-completed': ['상장 완료', '2026.08.17', 'background:var(--c-cp-bg-violet-hover)', 'cp-tx-violet', 'cp-tx-violet', 'tx-text-mid'],
    unselect: ['unselect', '', 'background:var(--c-cp-bg-unselected);border:1px solid var(--c-bd-uiform)', 'cp-dot-unselected', 'tx-disabled', 'tx-secondary'],
  };
  const css = `
  /* 일정 칩(cal-main-chip) — 눌러서 켜고 끔 */
  .wcm{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;box-sizing:border-box;border:0;border-radius:999px;font:inherit;font-size:13px;color:var(--c-tx-secondary);cursor:pointer;white-space:nowrap}
  .wcm .d{width:8px;height:8px;border-radius:50%;flex:none} .wcm:hover .n,.wcm.is-hover .n{color:var(--c-tx-text-mid)}
  ${chipCss}
  .wcm.off{background:var(--c-cp-bg-unselected)} .wcm.off .d{background:var(--c-cp-dot-unselected)} .wcm.off .l,.wcm.off .n{color:var(--c-tx-unselected)}
  .wcm.off:hover,.wcm.off.is-hover{background:var(--c-cp-bg-unselected-hover)} .wcm.off:hover .n,.wcm.off.is-hover .n{color:var(--c-tx-count)}
  /* 주간 일정 칩(event-chip-weekly) */
  .wew{display:flex;flex-direction:column;gap:6px;width:161px;padding:10px 12px;box-sizing:border-box;border:1px solid;border-radius:10px;text-align:left;cursor:pointer}
  .wew .sn{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0} .wew b{font-size:14px;font-weight:500;line-height:18px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .wew .e{font-size:13px;color:var(--c-tx-tag);white-space:nowrap} .wew:hover .e,.wew.is-hover .e{color:var(--c-tx-text-mid)}
  ${wkCss}
  .wew.gray{background:var(--c-bg-info-list);border-color:var(--c-bd-bold)} .wew.gray b{color:var(--c-tx-secondary)}
  .wew.gray:hover,.wew.gray.is-hover{background:var(--c-bg-secondary);border-color:var(--c-bd-bold-hover)} .wew.gray:hover b,.wew.gray.is-hover b{color:var(--c-tx-text-mid)}
  /* 상장 단계(service-tag-schedule) */
  .wsts{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 16px;box-sizing:border-box;border-radius:999px;font-size:13px;font-weight:500;white-space:nowrap}
  .wsts .d,.wbi{width:8px;height:8px;border-radius:50%;flex:none;display:inline-block}
  /* 달력 칸(cal-cell) · 날짜(date) · 이벤트 칩(event-chip) */
  .wclc{display:flex;flex-direction:column;width:178px;height:140px;padding:8px;box-sizing:border-box;border-right:1px solid var(--c-bd-primary);border-bottom:1px solid var(--c-bd-primary);background:var(--c-bg-primary)}
  .wclc.dis{background:var(--c-bg-calendar-range)} .wclc .da{display:flex;justify-content:flex-end} .wclc .ca{display:flex;flex-direction:column;gap:3px;padding-top:4px}
  .wdt{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;font-size:13px;font-weight:600;color:var(--c-tx-text)}
  .wdt.dis{color:var(--c-tx-calendar-range-unselected)} .wdt.today{background:var(--c-bg-brand);color:var(--c-tx-inverse)}
  .wevc{display:flex;justify-content:space-between;align-items:center;width:161px;height:24px;padding:2px 8px 2px 9px;box-sizing:border-box;border:0;border-radius:999px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}
  ${ecCss}
  .wevc.more{justify-content:flex-start;padding:2px 6px 2px 7px;background:none;color:var(--c-tx-description);font-weight:500} .wevc.more:hover,.wevc.more.is-hover{background:var(--c-bg-primary-hover)}
  /* 달력 넘기기(swiper) */
  .wswp{display:inline-flex} .wswp button{display:grid;place-items:center;width:26px;height:26px;padding:0;box-sizing:border-box;border:1px solid var(--c-bd-tab-unselected);background:var(--c-bg-primary);color:var(--c-ic-ui);cursor:pointer}
  .wswp button.l{border-radius:4px 0 0 4px} .wswp button.r{border-radius:0 4px 4px 0} .wswp button.l+button.r{margin-left:-1px} .wswp.one button{border-radius:4px}
  /* 실제 쓰임: 한 주 달력 */
  .wcw{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border-top:1px solid var(--c-bd-primary);border-left:1px solid var(--c-bd-primary);max-width:1246px}
  .wcw .h{height:32px;display:grid;place-items:center;font-size:13px;color:var(--c-tx-description);border-right:1px solid var(--c-bd-primary);border-bottom:1px solid var(--c-bd-primary)}
  .wcw .wclc,.wcw .wevc{width:auto}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const chev = d => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="${d === 'l' ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const chip = (c, on, hv) => `<button type="button" class="wcm ${c}${on ? '' : ' off'}${hv ? ' is-hover' : ''}" data-wcm aria-pressed="${on}"><span class="d"></span><span class="l">${CL[c]}</span><span class="n">100</span></button>`;
  const ev = (c, t, n, hv) => c === 'more' ? `<button type="button" class="wevc more${hv ? ' is-hover' : ''}">+${n}개 더보기</button>` : `<button type="button" class="wevc ${c}${hv ? ' is-hover' : ''}"><span>${t}</span><span>${n}건</span></button>`;
  const dt = (d, t) => `<span class="wdt${t === 'disabled' ? ' dis' : t === 'today' ? ' today' : ''}">${d}</span>`;
  const cell = (d, t, evs) => `<div class="wclc${t === 'disabled' ? ' dis' : ''}"><div class="da">${dt(d, t === 'disabled' ? 'disabled' : t)}</div><div class="ca">${(evs || []).join('')}</div></div>`;
  const mk = () => L['tag-market'] ? L['tag-market'].render({ type: 'kospi', state: 'bg-none' }) : '<span>코스피</span>';
  const wk = (w, hv, name) => `<button type="button" class="wew ${w[1]}${hv ? ' is-hover' : ''}"><span class="sn">${mk()}<b>${name || '대호에이엘'}</b></span><span class="e">${w[2]}</span></button>`;
  const sts = k => { const [l, d, bg, dot, tl, td] = ST[k]; return `<span class="wsts" style="${bg}"><span class="d" style="background:var(--c-${dot})"></span><span style="color:var(--c-${tl});${k === 'unselect' ? 'font-weight:400' : ''}">${l}</span>${d ? `<span style="color:var(--c-${td})">${d}</span>` : ''}</span>`; };
  const BI = ['red', 'green', 'teal', 'blue', 'purple', 'yellow', 'gray'];
  Object.assign(L, {
    'cal-cell': { rows: ['type', ['is-event', 'empty', 'disabled']], cols: ['모습', ['기본']], card: { type: 'is-event' },
      render: p => cell(22, p.type, p.type === 'is-event' ? [ev('red', 'IPO', 1), ev('purple', '이벤트', 8), ev('more', '', 1)] : []),
      demo: () => `<div class="wcw">${['일', '월', '화', '수', '목', '금', '토'].map(d => `<span class="h">${d}</span>`).join('')}${[
        cell(30, 'disabled'), cell(1, 'empty', [ev('red', 'IPO', 1)]), cell(2, 'today', [ev('red', 'IPO', 2), ev('purple', '이벤트', 8), ev('more', '', 4)]),
        cell(3, 'empty', [ev('blue', '이벤트', 4)]), cell(4, 'empty', [ev('red', 'IPO', 1), ev('violet', '이벤트', 9)]), cell(5, 'empty'), cell(6, 'empty')].join('')}</div>` },
    'cal-main-chip': { rows: ['type', [...C6, 'unselected']], cols: ['state', ['default', 'hover']], card: { type: 'red', state: 'default' },
      render: p => p.type === 'unselected' ? chip('red', false, p.state === 'hover') : chip(p.type, true, p.state === 'hover'),
      demo: () => `<div style="display:flex;flex-wrap:wrap;gap:8px">${C6.map((c, i) => chip(c, i !== 4)).join('')}</div>`, demoNote: '칩을 눌러 보세요. 끈 칩은 회색(unselected)으로 바뀌어요.' },
    'event-chip-weekly': { rows: ['type', WK.map(w => w[0])], cols: ['state', ['default', 'hover']], card: { type: '배당', state: 'default' },
      render: p => { const w = WK.find(x => x[0] === p.type); return wk(w, p.state === 'hover', w[0] === '배당' && p.state === 'default' ? '한화머시너리앤서비스홀딩스' : ''); } },
    'service-tag-schedule': { rows: ['state', Object.keys(ST)], cols: ['모습', ['기본']], card: { state: 'scheduled-for-listing' }, render: p => sts(p.state),
      demo: () => `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:8px">${['forecast', 'scheduled-for-listing', 'pending-listing-2', 'listing-in-progress', 'pending-listing', 'listing-completed'].map(sts).join('')}</div>` },
    'event-chip': { rows: ['type', [...EC, 'more-chip']], cols: ['state', ['default', 'hover']], card: { type: 'red', state: 'default' },
      render: p => p.type === 'more-chip' ? ev('more', '', 1, p.state === 'hover') : ev(p.type, { red: 'IPO', green: 'IR' }[p.type] || '이벤트', { red: 1, green: 2, purple: 8, violet: 9 }[p.type] || 'n', p.state === 'hover') },
    date: { rows: ['type', ['default', 'disabled', 'today']], cols: ['모습', ['기본']], card: { type: 'today' }, render: p => dt(p.type === 'today' ? 20 : 22, p.type) },
    swiper: { rows: ['type', ['left', 'right']], cols: ['모습', ['기본']], card: { type: 'left' }, render: p => `<span class="wswp one"><button type="button" aria-label="${p.type === 'left' ? '이전' : '다음'}">${chev(p.type[0])}</button></span>` },
    'swiper-set': { rows: ['종류', ['swiper-set']], cols: ['모습', ['기본']], card: { 종류: 'swiper-set' }, render: () => `<span class="wswp"><button type="button" class="l" aria-label="이전">${chev('l')}</button><button type="button" class="r" aria-label="다음">${chev('r')}</button></span>` },
    'bullet-icon': { rows: ['type', BI], cols: ['모습', ['기본']], card: { type: 'red' }, render: p => `<span class="wbi" style="background:var(--c-cp-dot-${p.type === 'gray' ? 'unselected' : p.type})"></span>` },
  });
  document.addEventListener('click', e => { const c = e.target.closest('.lv-demo [data-wcm]'); if (!c) return; const off = c.classList.toggle('off'); c.setAttribute('aria-pressed', String(!off)); });
})();

// 8단계 회원가입 · 마이페이지: input-case(입력 칸 + 안내 글) · field-label · tx-login-link + 요소 validation-check. 피그마 10 회원가입 값. 입력 칸은 live.js input-base 를 그대로 씀
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  .wic{display:flex;flex-direction:column;gap:8px;width:420px;max-width:100%;text-align:left} .wic .wi{width:100%}
  .wic .ms{display:flex;justify-content:space-between;gap:12px;font-size:13px;line-height:18px;word-break:keep-all} .wic .ms .r{margin-left:auto;white-space:nowrap}
  .wic .er{color:var(--c-tx-error)} .wic .ok{color:var(--c-tx-positive)} .wic .ct{color:var(--c-tx-caption)} .wic .ct b{font-weight:400;color:var(--c-tx-brand)}
  .wic .vs{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:4px 10px}
  .wvck{display:inline-flex;align-items:center;gap:1px;font-size:13px;line-height:18px;color:var(--c-tx-caption);white-space:nowrap} .wvck.on{color:var(--c-tx-positive)}
  .wfl{display:inline-flex;align-items:baseline;gap:6px;line-height:1.45;font-weight:500;color:var(--c-tx-primary);white-space:nowrap} .wfl .s{color:var(--c-tx-caption);font-weight:500}
  .wll{border:0;background:none;padding:0;font:inherit;font-size:14px;color:var(--c-tx-tertiary);cursor:pointer;white-space:nowrap} .wll:not(:disabled):hover,.wll.is-hover{color:var(--c-tx-primary)} .wll:disabled{color:var(--c-tx-disabled);cursor:default}
  .wlls{display:flex;align-items:center;gap:12px} .wlls i{width:1px;height:12px;background:var(--c-divider-vertical)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const chk = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M12.2 5.2a.6.6 0 0 1 0 .85l-5 5a.6.6 0 0 1-.85 0l-2.5-2.5a.6.6 0 1 1 .85-.85L6.8 9.8l4.55-4.6a.6.6 0 0 1 .85 0z" fill="currentColor"/></svg>';
  const vc = (t, on, k) => `<span class="wvck${on ? ' on' : ''}"${k ? ` data-vk="${k}"` : ''}>${t}${chk}</span>`;
  const ib = (type, state) => (L['input-base'].render({ type, state }) || '').replace('>중복확인<', '>인증하기<').replace('class="ib off"', 'class="ib"');
  const VS = [['영문', 'en'], ['숫자', 'num'], ['특수문자', 'sp'], ['8-20자 이내', 'len'], ['비연속성', 'seq']];
  const TIME = '<span class="r er">남은 시간 10:00</span>';
  const CASE = {
    default: () => ib('text-field', 'default'),
    'error-pw': () => ib('pw-field', 'error') + '<div class="ms er">아이디 또는 비밀번호를 다시 확인해 주세요. 10회 이상 오류 시 비밀번호 재설정이 필요합니다. (n/10)</div>',
    'error-id': () => ib('text-field', 'error') + '<div class="ms er">5-12자의 영문, 숫자만 사용 가능합니다.</div>',
    'error-login': () => ib('pw-field', 'typed') + '<div class="ms er">아이디 또는 비밀번호를 확인해 주세요.</div>',
    success: () => ib('text-field', 'typed') + '<div class="ms ok">사용 가능한 아이디입니다.</div>',
    'default-message': () => ib('text-field', 'typing') + '<div class="ms ct"><span><b>10</b> / 100</span></div>',
    'validation-multi': () => ib('pw-field', 'default') + `<div class="ms vs">${VS.map(([t]) => vc(t)).join('')}</div>`,
    validation: () => ib('pw-field', 'default') + `<div class="ms">${vc('비밀번호 일치')}</div>`,
    'validation-error': () => ib('pw-field', 'error') + `<div class="ms">${vc('비밀번호 일치')}</div>`,
    'only-time': () => ib('code-field', 'validation-default') + `<div class="ms">${TIME}</div>`,
    'comment-time': () => ib('code-field', 'validation-error') + `<div class="ms"><span class="er">에러 메시지</span>${TIME}</div>`,
    'change-password': () => ib('pw-field', 'typed') + `<div class="ms">${TIME}</div>`,
  };
  const SZ = { sm: [13, 500], md: [14, 500], lg: [15, 500], xlg: [16, 600] };
  Object.assign(L, {
    'input-case': { rows: ['type', Object.keys(CASE)], cols: ['모습', ['기본']], card: { type: 'error-id' }, wide: true,
      render: p => `<div class="wic">${CASE[p.type]()}</div>`,
      demo: () => `<div class="wic"><label class="wi"><input type="password" data-vpw placeholder="비밀번호 입력" aria-label="비밀번호 입력"></label><div class="ms vs">${VS.map(([t, k]) => vc(t, false, k)).join('')}</div></div>`,
      demoNote: '비밀번호를 입력해 보세요. 조건을 채울 때마다 아래 글자가 초록으로 바뀌어요.' },
    'field-label': { rows: ['size', Object.keys(SZ)], cols: ['sub-text', ['true', 'false']], card: { size: 'md', 'sub-text': 'true' },
      render: p => { const [f, w] = SZ[p.size]; return `<span class="wfl" style="font-size:${f}px;font-weight:${w}">이메일${p['sub-text'] === 'true' ? `<span class="s" style="font-size:${p.size === 'xlg' ? 15 : f}px">(선택)</span>` : ''}</span>`; } },
    'tx-login-link': { rows: ['state', ['default', 'hover', 'disabled']], cols: ['모습', ['기본']], card: { state: 'default' },
      render: p => `<button type="button" class="wll${p.state === 'hover' ? ' is-hover' : ''}"${p.state === 'disabled' ? ' disabled' : ''}>아이디 찾기</button>`,
      demo: () => `<div class="wlls"><button type="button" class="wll">아이디 찾기</button><i></i><button type="button" class="wll">비밀번호 찾기</button><i></i><button type="button" class="wll">회원가입</button></div>` },
    'validation-check': { rows: ['state', ['checked', 'unchecked']], cols: ['모습', ['기본']], card: { state: 'checked' }, render: p => vc('레이블', p.state === 'checked') },
  });
  // 실제 쓰임: 비밀번호 조건을 입력하는 대로 확인
  document.addEventListener('input', e => { const t = e.target.closest('[data-vpw]'); if (!t) return; const v = t.value, box = t.closest('.wic');
    const seq = s => { for (let i = 0; i + 2 < s.length; i++) { const a = s.charCodeAt(i), b = s.charCodeAt(i + 1), c = s.charCodeAt(i + 2); if ((b - a === 1 && c - b === 1) || (a === b && b === c)) return true; } return false; };
    const ok = { en: /[A-Za-z]/.test(v), num: /\d/.test(v), sp: /[^A-Za-z0-9\s]/.test(v), len: v.length >= 8 && v.length <= 20, seq: v.length > 0 && !seq(v) };
    box.querySelectorAll('[data-vk]').forEach(el => el.classList.toggle('on', ok[el.dataset.vk])); });
})();

// 9단계 결제(이전 버전, 피그마 14 결제 14828:73528): card-plan · card-payment(summary · my-plan · method) · modal-cancel-plan · notice-list · segment-filter-plan + 요소
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  /* 플랜 카드 */
  .wplc{display:flex;flex-direction:column;flex:none;width:253px;padding:20px;box-sizing:border-box;border:1px solid var(--c-bd-card-default);border-radius:14px;background:var(--c-bg-primary);text-align:left;cursor:pointer;font:inherit}
  .wplc.on{border:2px solid var(--c-bd-card-selected);padding:19px} .wplc.dis{background:var(--c-bg-secondary);cursor:default}
  .wplc .hd{display:flex;align-items:center;gap:8px;min-height:26px} .wplc .hd b{font-size:17px;font-weight:600;color:var(--c-tx-primary)} .wplc .hd .ck{margin-left:auto;display:grid} .wplc .hd .ck[hidden]{display:none}
  .wplc .pr{margin-top:8px} .wplc .ls{display:flex;flex-direction:column;gap:8px;margin-top:16px}
  .wplc.dis b,.wplc.dis .wpp b,.wplc.dis .wpl span{color:var(--c-tx-disabled)} .wplc.dis .wpp s,.wplc.dis .wpl svg,.wplc.dis .wbp{opacity:.5}
  .wbp{display:inline-flex;align-items:center;height:26px;padding:0 8px;border-radius:50px;font-size:13px;font-weight:500;white-space:nowrap}
  .wbp.subscribed{background:var(--c-bg-select-selected-hover);color:var(--c-tx-select-selected-hover)} .wbp.scheduled{background:var(--c-bg-success);color:var(--c-tx-info)} .wbp.recommend{background:var(--c-bg-search-tag-author);color:var(--c-tx-search-tag-author)}
  .wpp{display:flex;align-items:baseline;gap:6px;white-space:nowrap} .wpp b{font-size:20px;font-weight:700;color:var(--c-tx-primary)} .wpp s{font-size:14px;color:var(--c-tx-caption)}
  .wpl{display:flex;gap:6px;font-size:14px;line-height:20px;color:var(--c-tx-secondary);word-break:keep-all} .wpl svg{flex:none;margin-top:2px;color:var(--c-ic-brand)}
  /* 결제 카드 공통 줄 */
  .wpr{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0 6px;font-size:14px;color:var(--c-tx-secondary)} .wpr .v{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:var(--c-tx-primary);white-space:nowrap}
  .wtot{display:flex;justify-content:space-between;align-items:center;padding:0 2px} .wtot b{font-size:18px;font-weight:700;color:var(--c-tx-primary)} .wtot strong{font-size:20px;font-weight:700;color:var(--c-tx-brand)}
  .wtxb{border:0;background:none;padding:0;font:inherit;font-size:14px;font-weight:500;color:var(--c-tx-text-light);cursor:pointer;border-radius:4px;white-space:nowrap}
  .wtxb.u{text-decoration:underline;text-underline-offset:3px} .wtxb.cap{color:var(--c-tx-caption)} .wtxb:hover,.wtxb.is-hover{color:var(--c-tx-primary)} .wtxb.del:hover,.wtxb.del.is-hover{color:var(--c-tx-danger)}
  .wspm{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:4px;font-size:13px;font-weight:500;white-space:nowrap}
  .wspm.in-use{background:var(--c-bg-tag-brand);color:var(--c-tx-tag-accent)} .wspm.failed{background:var(--c-bg-tag-market-4);color:var(--c-tx-tag-market-4)}
  .wdv{height:1px;background:var(--c-divider-light)}
  /* 결제 요약 */
  .wps{display:flex;flex-direction:column;width:440px;padding:35px;box-sizing:border-box;border-radius:16px;background:var(--c-bg-info-list);text-align:left}
  .wps .lb{font-size:14px;font-weight:500;color:var(--c-tx-secondary)} .wps h4{margin:8px 0 20px;font-size:20px;font-weight:700;color:var(--c-tx-primary)}
  .wps .rows{display:flex;flex-direction:column;gap:12px} .wps .wdv{margin:20px 0} .wps .ag{display:flex;flex-direction:column;gap:10px;margin:28px 0}
  .wps .ag label{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--c-tx-text)} .wps .ag label.g{color:var(--c-tx-tertiary)} .wps .ag .see{margin-left:auto;font-size:13px;color:var(--c-tx-tertiary);text-decoration:underline;text-underline-offset:3px}
  .wps .wb{width:100%} .wps.rs{align-items:center;justify-content:center;text-align:center;min-height:300px;background:var(--c-bg-info-card);border-radius:14px}
  .wps.rs h4{margin:0 0 16px;font-size:22px} .wps.rs p{margin:0 0 28px;font-size:14px;line-height:1.6;color:var(--c-tx-description);word-break:keep-all} .wps.rs p em{font-style:normal;color:var(--c-tx-brand)}
  /* 내 플랜 */
  .wmp{display:flex;flex-direction:column;gap:20px;width:600px;max-width:100%;padding:44px;box-sizing:border-box;border-radius:16px;background:var(--c-bg-info-card);text-align:left}
  .wmp .tp{display:flex;justify-content:space-between;align-items:center} .wmp .tt{display:flex;align-items:center;gap:12px} .wmp .tt b{font-size:24px;font-weight:700;color:var(--c-tx-primary)}
  .wmp .rows{display:flex;flex-direction:column;gap:12px} .wmp .ft{font-size:13px;color:var(--c-tx-quaternary)}
  .wmp.em{align-items:center;justify-content:center;gap:28px;min-height:280px;text-align:center} .wmp.em.nb{background:none}
  .wsm{display:flex;flex-direction:column;gap:12px;text-align:center} .wsm b{font-size:24px;font-weight:700;color:var(--c-tx-primary)} .wsm p{margin:0;font-size:14px;line-height:20px;color:var(--c-tx-secondary)} .wsm p.lg{font-size:17px;line-height:25px} .wsm em{font-style:normal;color:var(--c-tx-brand)}
  /* 결제 수단 */
  .wpm{display:flex;align-items:center;gap:20px;width:600px;max-width:100%;padding:15px 24px;box-sizing:border-box;border:1px solid var(--c-bd-card-default);border-radius:10px;background:var(--c-bg-primary);text-align:left}
  .wpm .nm b{display:block;font-size:16px;font-weight:500;color:var(--c-tx-primary)} .wpm .nm span{font-size:13px;color:var(--c-tx-quaternary)} .wpm .rt{margin-left:auto;display:flex;align-items:center;gap:20px}
  .wca2{display:inline-flex;align-items:center;gap:8px;height:42px;padding:12px 8px;box-sizing:border-box;border:0;border-radius:8px;background:none;font:inherit;font-size:15px;font-weight:500;color:var(--c-tx-btn-ot-secondary);cursor:pointer} .wca2:hover{background:var(--c-bg-btn-ot-tertiary-hover)}
  .wca2 i{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--c-bg-secondary);font-style:normal}
  /* 해지 창 */
  .wmc{width:470px;max-width:100%;box-sizing:border-box;border:1px solid var(--c-bd-ddl-box);border-radius:10px;background:var(--c-bg-primary);box-shadow:0 0 4px 0 rgba(0,0,0,.05),0 4px 8px 0 rgba(0,0,0,.05),0 6px 12px 0 rgba(0,0,0,.08);text-align:left}
  .wmc .hd{display:flex;justify-content:space-between;align-items:center;padding:36px 40px 0;font-size:20px;font-weight:700;color:var(--c-tx-primary)} .wmc .hd button{border:0;background:none;padding:0;color:var(--c-ic-primary);cursor:pointer;display:grid}
  .wmc .ct{display:flex;flex-direction:column;gap:24px;padding:40px 40px 20px} .wmc .rows{display:flex;flex-direction:column;gap:14px}
  .wmc .rows .wpr{font-size:15px} .wmc .rows .wpr .v{font-size:16px;font-weight:700}
  .wmc .ac{display:flex;justify-content:flex-end;gap:10px;padding:32px 40px} .wmc .ac .wb{height:47px;font-size:16px}
  /* 유의사항 */
  .wntl{display:flex;flex-direction:column;gap:12px;width:610px;max-width:100%;text-align:left} .wntl.pd{padding:20px} .wntl h5{margin:0;font-size:15px;font-weight:600;color:var(--c-tx-secondary)}
  .wntl ul,.wmc ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}
  .wbul{display:flex;gap:8px;font-size:14px;line-height:20px;color:var(--c-tx-description);word-break:keep-all} .wbul::before{content:'';flex:none;width:2px;height:2px;margin-top:9px;background:var(--c-ic-ui)}
  .wbul em{font-style:normal;color:var(--c-tx-brand)} .wbul.er{color:var(--c-tx-error)} .wmc .wbul{font-size:13px}
  .wsb.f15p{width:70px;font-size:15px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const chk = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M12.2 5.2a.6.6 0 0 1 0 .85l-5 5a.6.6 0 0 1-.85 0l-2.5-2.5a.6.6 0 1 1 .85-.85L6.8 9.8l4.55-4.6a.6.6 0 0 1 .85 0z" fill="currentColor"/></svg>';
  const rnd = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="var(--c-bg-ui-select)"/><path d="M6 10.2l2.7 2.6L14 7.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const xIc = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const BADGE = { subscribed: '구독중', scheduled: '변경예약', recommend: '추천해요' };
  const badge = t => `<span class="wbp ${t}">${BADGE[t]}</span>`;
  const price = d => `<span class="wpp"><b>4,900원</b>${d ? '<s>5,900원</s>' : ''}</span>`;
  const pl = t => `<span class="wpl">${chk}<span>${t}</span></span>`;
  const PL = ['일반정보', '컨센서스 · 리포트요약 · 실적속보 · 스크리너', '리포트 원문 (1일 100개 제한)', '리타민 서비스 제공'];
  const card = (state, bd, name) => { const sch = bd === 'scheduled';
    return `<div class="wplc${state === 'active' ? ' on' : state === 'disabled' ? ' dis' : ''}"${state === 'disabled' ? '' : ' data-wplc role="button" tabindex="0"'}><div class="hd"><b>${name || '베이직'}</b>${bd && bd !== 'none' ? badge(bd === 'recommended' ? 'recommend' : bd) : ''}<span class="ck"${state === 'active' ? '' : ' hidden'}>${rnd}</span></div>
      <div class="pr">${price(!sch)}</div><div class="ls">${(sch ? PL.slice(0, 2) : PL).map(pl).join('')}</div></div>`; };
  const row = (k, v, b) => `<div class="wpr"><span>${k}</span><span class="v">${v}${b ? `<button type="button" class="wtxb">${b}</button>` : ''}</span></div>`;
  const total = v => `<div class="wtot"><b>총 결제금액</b><strong>${v}</strong></div>`;
  const cb = (s, dis) => L.checkbox ? L.checkbox.render({ state: s, 모습: dis ? 'disabled' : 'default' }) : '';
  const fill = (t, dis, cls) => `<button type="button" class="wb wb-fill-primary wb-lg${cls ? ' ' + cls : ''}"${dis ? ' disabled' : ''}>${t}</button>`;
  const summary = t => {
    if (t === 'restricted') return `<div class="wps rs"><h4>구독 중인 플랜이 있어요.</h4><p>구독 중인 플랜이 있어 이용권 구매가 어려워요.<br>구매를 원하시면 기존 구독 종료 후 이용해 주세요.<br><em>[설정 &gt; 플랜 관리]</em>에서 확인할 수 있어요</p><button type="button" class="wb wb-ot-secondary wb-md" style="width:220px;border-radius:8px">플랜 관리로 이동</button></div>`;
    const one = t === 'single';
    return `<div class="wps" data-wps><span class="lb">선택한 플랜</span><h4>${one ? '플러스 (1일)' : '베이직 (월간)'}</h4><div class="rows">${row('공급가액', one ? '18,000원' : '5,000원')}${row('부가가치세', one ? '1,800원' : '500원')}</div><div class="wdv"></div>${total(one ? '19,800원' : '5,500원')}
      <div class="ag"><label data-req>${cb(one ? 'checked' : 'unchecked')}[필수] ${one ? '결제 진행에' : '매월 자동결제에'} 동의합니다.</label><label class="g">${cb('unchecked', true)}[고지] 개인정보 수집 및 이용 동의<a class="see" href="#" onclick="return false">보기</a></label><label class="g">${cb('unchecked')}[선택] 광고성 정보 수신 동의합니다.<a class="see" href="#" onclick="return false">보기</a></label></div>
      ${fill('정기구독 시작하기', !one)}</div>`; };
  const myPlan = t => {
    if (/^empty/.test(t)) return `<div class="wmp em${t === 'empty1' ? ' nb' : ''}">${smsg('empty')}${t === 'empty3' ? '<button type="button" class="wb wb-ot-primary wb-lg" style="width:186px">플랜 살펴보기</button>' : fill('플랜 살펴보기', false, '')}</div>`;
    const day = t === '1day', yr = t === 'yearly';
    return `<div class="wmp"><div class="tp"><span class="wspm in-use">구독 중</span><button type="button" class="wtxb cap u">구독 해지</button></div>
      <div class="tt"><b>${day ? '플러스 (1일)' : yr ? '맥스 (연간)' : '맥스 (월간)'}</b>${t === 'monthly' ? '<button type="button" class="wb wb-ot-primary wb-xxs">플랜 변경</button>' : ''}</div>
      <div class="rows">${row('이용 기간', day ? '2025.08.21' : yr ? '2025.08.21 ~ 2026.08.20' : '2026.07.21 ~ 2026.08.20')}${row('결제 금액', day ? '19,800원' : yr ? '1,452,000원' : '132,000원')}${day ? '' : row('결제 수단', '신한카드 595*', '변경')}</div>
      ${day ? '' : `<div class="wdv"></div><div class="ft">*2026.08.21에 맥스 (${yr ? '연간' : '월간'}) 132,000원이 결제될 예정이에요.</div>`}</div>`; };
  const smsg = t => t === 'success' ? '<div class="wsm"><b>결제가 완료됐어요.</b><p>지금 바로 서비스를 이용해 보세요.<br>결제 내역은 <em>[설정 &gt; 결제 내역]</em>에서 확인 할 수 있어요.</p></div>' : '<div class="wsm"><b>현재 구독 중인 플랜이 없어요.</b><p class="lg">다양한 플랜으로 와이즈 리포트를 시작해 보세요.</p></div>';
  const MS = ['in-use · false · true', 'failed · true · true', 'failed · false · true', 'none · true · true', 'none · false · true', 'none · false · false'];
  const method = k => { const [s, d, c] = k.split(' · ');
    return `<div class="wpm"><span class="nm"><b>신한카드 000*</b><span>개인 · 신용</span></span><span class="rt">${d === 'true' ? '<button type="button" class="wtxb del">삭제</button>' : ''}${c === 'true' ? `<button type="button" class="wtxb">${s === 'none' && d === 'false' ? '결제 수단 변경' : '변경'}</button>` : ''}${s !== 'none' ? `<span class="wspm ${s}">${s === 'in-use' ? '현재 사용 중' : '결제 실패'}</span>` : ''}</span></div>`; };
  const bl = (t, cls) => `<li class="wbul${cls ? ' ' + cls : ''}"><span>${t}</span></li>`;
  const modal = t => { const im = t === 'immediate';
    const notes = im ? [bl('즉시 해지 시 적용 중인 프로모션 혜택도 함께 종료되며, 이후 재구독 시에는 정상 가격이 적용돼요.'), bl('환불 신청일로부터 영업일 5일 이내에 카드 승인이 취소돼요.'), bl('즉시 해지 선택시 바로 해지되며, 환불 신청 이후에는 취소가 불가능해요.', 'er')]
      : [bl('남아 있는 기간이 종료되면 더 이상 결제되지 않아요.'), bl('2026.09.21일까지 사용하실 수 있어요.'), bl('변경·해지는 다음 결제일에 반영돼요. 그전에 신청을 취소하면 지금 이용 중인 플랜이 그대로 유지돼요.'), bl('구독 기간이 종료되면 적용 중인 프로모션 혜택도 함께 종료되며, 이후 재구독 시에는 정상 가격이 적용돼요.'), bl('구독 기간이 종료되기 전까지 <em>[설정 &gt; 플랜 관리]</em>에서 해지 신청을 취소할 수 있어요.'), bl('즉시 해지를 원하시는 경우 해지 예약 신청 후 즉시 해지 버튼을 눌러 신청해 주세요.')];
    return `<div class="wmc" role="dialog" aria-label="${im ? '즉시' : '구독'} 해지"><div class="hd">${im ? '즉시' : '구독'} 해지 하시겠어요?<button type="button" aria-label="닫기">${xIc}</button></div>
      <div class="ct"><div class="wdv"></div><div class="rows">${row('구독 해지 상품', '맥스 (연간)')}${row('종료 예정일', '2026.09.21')}${im ? row('환불 예상 금액', '0원') : ''}</div><div class="wdv"></div><ul>${notes.join('')}</ul></div>
      <div class="ac"><button type="button" class="wb wb-ot-primary wb-lg" style="width:120px">${im ? '취소하기' : '아니오'}</button><button type="button" class="wb wb-fill-primary wb-lg">네, ${im ? '즉시' : '구독'} 해지 할게요</button></div></div>`; };
  const NOTE = ['월간 구독은 1개월마다, 연간 구독은 12개월마다 자동 결제돼요.', '1일 이용권은 결제 시점부터 24시간 이용 가능하며, 리포트를 최대 100건까지 열람할 수 있어요.', '구독한 플랜은 언제든지 해지할 수 있어요.', '결제 후 7일 이내 서비스 사용 이력이 없는 경우 전액 환불이 가능해요.', '쿠폰은 <em>[설정 &gt; 쿠폰]</em>에서 사용할 수 있어요.'];
  const notice = (title, pad) => `<div class="wntl${pad ? ' pd' : ''}">${title ? '<h5>결제 유의사항</h5>' : ''}<ul>${NOTE.map(t => bl(t)).join('')}</ul></div>`;
  const seg = s => { const L3 = s === 'daily-none' ? ['월간', '연간'] : ['월간', '연간', '1일']; const k = s === 'daily-none' ? 1 : +s;
    return `<div class="wsg" role="group">${L3.map((t, i) => `<button type="button" class="wsb f15p" data-seg aria-pressed="${i + 1 === k}">${t}</button>`).join('')}</div>`; };
  const CP = { active: ['recommended', 'none'], inactive: ['recommended', 'subscribed', 'scheduled', 'none'], disabled: ['recommended', 'none'] };
  Object.assign(L, {
    'card-plan': { rows: ['state', ['active', 'inactive', 'disabled']], cols: ['badge', ['recommended', 'none', 'subscribed', 'scheduled']], card: { state: 'active', badge: 'recommended' }, wide: true, minCol: 270,
      render: p => CP[p.state].includes(p.badge) ? card(p.state, p.badge) : null,
      demo: () => `<div style="display:flex;flex-wrap:wrap;gap:16px">${card('inactive', 'none', '베이직')}${card('active', 'recommended', '플러스')}${card('inactive', 'none', '맥스')}</div>`, demoNote: '카드를 누르면 그 플랜이 골라져요.' },
    'card-payment-summary': { rows: ['type', ['default', 'single', 'restricted']], cols: ['모습', ['기본']], card: { type: 'single' }, render: p => summary(p.type), note: 'default 칸은 [필수] 동의에 체크하면 단추가 켜져요.' },
    'card-my-plan': { rows: ['type', ['monthly', 'yearly', '1day', 'empty1', 'empty2', 'empty3']], cols: ['모습', ['기본']], card: { type: 'monthly' }, wide: true, render: p => myPlan(p.type) },
    'card-payment-method': { rows: ['status · delete · change', MS], cols: ['모습', ['기본']], card: { 'status · delete · change': 'in-use · false · true' }, wide: true, render: p => method(p['status · delete · change']) },
    'modal-cancel-plan': { rows: ['type', ['default', 'immediate']], cols: ['모습', ['기본']], card: { type: 'default' }, render: p => modal(p.type) },
    'notice-list': { rows: ['show-title', ['true', 'false']], cols: ['padding', ['true', 'false']], card: { 'show-title': 'true', padding: 'false' }, wide: true, render: p => notice(p['show-title'] === 'true', p.padding === 'true') },
    'segment-filter-plan': { rows: ['selected', ['1', '2', '3', 'daily-none']], cols: ['모습', ['기본']], card: { selected: '1' }, render: p => seg(p.selected) },
    'plan-list': { rows: ['종류', ['plan-list']], cols: ['모습', ['기본']], card: { 종류: 'plan-list' }, render: () => `<div style="width:211px">${pl('컨센서스 · 리포트요약 · 실적속보 · 스크리너')}</div>` },
    'price-row': { rows: ['discounted', ['true', 'false']], cols: ['모습', ['기본']], card: { discounted: 'true' }, render: p => price(p.discounted === 'true') },
    'badge-plan': { rows: ['type', ['subscribed', 'scheduled', 'recommend']], cols: ['모습', ['기본']], card: { type: 'recommend' }, render: p => p.type === 'subscribed' ? '<span class="wbp subscribed">2026 얼리버드 플러스 구독중</span>' : badge(p.type) },
    'plan-row': { rows: ['txt-btn', ['false', 'true']], cols: ['모습', ['기본']], card: { 'txt-btn': 'true' }, render: p => `<div style="width:380px">${row('공급가액', '110,000원', p['txt-btn'] === 'true' ? '변경' : '')}</div>` },
    'total-row': { rows: ['종류', ['total-row']], cols: ['모습', ['기본']], card: { 종류: 'total-row' }, render: () => `<div style="width:380px">${total('132,000원')}</div>` },
    'bullet-list': { rows: ['종류', ['bullet-list']], cols: ['모습', ['기본']], card: { 종류: 'bullet-list' }, render: () => `<ul style="margin:0;padding:0;list-style:none;width:380px">${bl(NOTE[0])}</ul>` },
    'status-msg': { rows: ['type', ['success', 'empty']], cols: ['모습', ['기본']], card: { type: 'success' }, render: p => `<div style="width:420px">${smsg(p.type)}</div>` },
    'status-payment': { rows: ['type', ['in-use', 'failed']], cols: ['모습', ['기본']], card: { type: 'in-use' }, render: p => `<span class="wspm ${p.type}">${p.type === 'in-use' ? '현재 사용 중' : '결제 실패'}</span>` },
    'tx-btn': { rows: ['type', ['default', 'change', 'confirm', 'delete']], cols: ['state · underline', ['default · false', 'default · true', 'hover · true']], card: { type: 'change', 'state · underline': 'default · false' },
      render: p => { const [s, u] = p['state · underline'].split(' · '); if (p.type === 'default' && s === 'hover' && u === 'false') return null;
        const lb = { default: '버튼', change: '변경', confirm: '확인', delete: '삭제' }[p.type]; return `<button type="button" class="wtxb${u === 'true' ? ' u' : ''}${p.type === 'default' ? ' cap' : ''}${p.type === 'delete' ? ' del' : ''}${s === 'hover' ? ' is-hover' : ''}">${lb}</button>`; } },
    'btn-card-add': { rows: ['종류', ['btn-card-add']], cols: ['모습', ['기본']], card: { 종류: 'btn-card-add' }, render: () => `<button type="button" class="wca2"><i>${'<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1v8M1 5h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'}</i>카드 등록</button>` },
  });
  // 플랜 카드: 실제 쓰임에서 누르면 그 카드만 골라짐
  document.addEventListener('click', e => { const c = e.target.closest('.lv-demo [data-wplc]'); if (!c) return;
    c.parentElement.querySelectorAll('[data-wplc]').forEach(x => { const on = x === c; x.classList.toggle('on', on); x.querySelector('.ck').hidden = !on; }); });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const c = e.target.closest('.lv-demo [data-wplc]'); if (!c) return; e.preventDefault(); c.click(); }); // 키보드로도 고르기(코덱스 지적)
  // 결제 요약: [필수] 동의에 체크하면 단추 켜짐(체크 바꾸기는 live.js 가 먼저 처리)
  document.addEventListener('click', e => { const b = e.target.closest('[data-wps] [data-req]'); if (!b) return;
    setTimeout(() => { const box = b.closest('[data-wps]'), on = box.querySelector('[data-req] [role=checkbox]').getAttribute('aria-checked') === 'true'; box.querySelector('.wb-fill-primary').disabled = !on; }, 0); });
})();

// 11단계 공지 · 서비스 소개(피그마 15 공지 · 16 서비스 소개): notice-card · board-list-set · download-file · service-intro(조각 5) + 요소 board-list-prevnext · content-list-info
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  .wntc{display:flex;flex-direction:column;gap:20px;width:400px;max-width:100%;min-height:180px;padding:24px;box-sizing:border-box;border:1px solid transparent;border-radius:14px;background:var(--c-bg-info-card);text-align:left;cursor:pointer}
  .wntc:hover,.wntc.is-hover{background:var(--c-bg-info-card-hover);border-color:var(--c-bd-tag-hover)}
  .wntc.pin{background:var(--c-bg-card-pinned)} .wntc.pin:hover,.wntc.pin.is-hover{background:var(--c-bg-card-pinned-hover);border-color:var(--c-bd-card-pinned)}
  .wntc .mt{display:flex;align-items:center;gap:10px;font-size:13px} .wntc .mt .c{font-weight:500;color:var(--c-tx-brand)} .wntc .mt .d{color:var(--c-tx-date)}
  .wnw{flex:none;font-size:10px;font-weight:600;color:var(--c-tx-accent);white-space:nowrap} .wblp>svg{flex:none}
  .wntc b{display:block;font-size:20px;font-weight:700;line-height:1.4;color:var(--c-tx-primary);word-break:keep-all} .wntc.pin b{color:var(--c-tx-brand)}
  .wntc p{margin:-10px 0 0;font-size:14px;line-height:1.5;color:var(--c-tx-secondary);word-break:keep-all}
  .wbls{width:615px;max-width:100%;text-align:left}
  .wblp{display:flex;align-items:center;gap:29px;height:62px;padding:0 20px;box-sizing:border-box;border-bottom:1px solid var(--c-divider-light);color:var(--c-ic-menu-default);cursor:pointer}
  .wblp:first-child{border-top:1px solid var(--c-divider-light)} .wblp.none{color:var(--c-ic-quaternary);cursor:default} .wblp:not(.none):hover,.wblp.is-hover{background:var(--c-bg-secondary)}
  .wblp .dt{margin-left:auto;font-size:14px;color:var(--c-tx-caption);white-space:nowrap}
  .wcli{display:flex;align-items:center;gap:16px;min-width:0;font-size:14px;color:var(--c-tx-primary)} .wcli>b{flex:none;font-size:13px;font-weight:700}
  .wcli .t{display:flex;align-items:center;gap:6px;min-width:0} .wcli .t span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .wcli.none,.wcli.none>b{color:var(--c-tx-caption)}
  .wdf{display:flex;align-items:center;gap:10px;width:281px;height:44px;padding:0 24px;box-sizing:border-box;border:1px solid var(--c-bd-card-subtle);border-radius:4px;background:var(--c-bg-primary);font-size:13px;color:var(--c-tx-primary);text-decoration:none;white-space:nowrap}
  .wdf svg{flex:none;color:var(--c-ic-quaternary)} .wdf:hover,.wdf.is-hover{color:var(--c-tx-link)}
  .wsit{display:flex;align-items:center;justify-content:space-between;width:252px;padding:6px;box-sizing:border-box;border-bottom:1px solid var(--c-divider-gap);font-size:14px;color:var(--c-tx-text)}
  .wsit .ok{color:var(--c-ic-brand);display:grid} .wsit .no{width:12px;height:2px;margin-right:4px;background:var(--c-ic-disabled)} .wsit .n{padding:2px 8px;border-radius:4px;background:var(--c-bg-tag-brand);font-size:13px;font-weight:600;color:var(--c-tx-brand)}
  .wslb{font-size:15px;font-weight:600;color:var(--c-tx-brand)} .wsh2{margin:0;padding:8px 0;font-size:36px;font-weight:800;line-height:1.3;color:var(--c-tx-text)}
  .wrvc{display:flex;flex-direction:column;justify-content:space-between;gap:20px;width:613px;max-width:100%;min-height:220px;padding:36px 24px 24px;box-sizing:border-box;border:1px solid var(--c-bd-card-default);border-radius:14px;background:var(--c-bg-primary);text-align:left}
  .wrvc q{font-size:14px;font-weight:500;line-height:1.7;color:var(--c-tx-text);word-break:keep-all;quotes:'"' '"'} .wrvc .who{display:flex;align-items:center;gap:12px}
  .wrvc .av{width:36px;height:36px;border-radius:50%;background:var(--c-bg-tag-brand);opacity:.5} .wrvc .who span{display:block;font-size:13px;color:var(--c-tx-description)} .wrvc .who b{font-size:14px;color:var(--c-tx-primary)}
  .wtop{display:grid;place-items:center;width:56px;height:56px;padding:0;border:1px solid var(--c-bd-uiform);border-radius:50%;background:var(--c-bg-primary);color:var(--c-ic-primary);cursor:pointer}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const chev = up => `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="${up ? 'M5 12.5 10 7.5l5 5' : 'M5 7.5l5 5 5-5'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const clip = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M15.2 8.4 9 14.6a4 4 0 0 1-5.7-5.7l6.3-6.2a2.7 2.7 0 0 1 3.8 3.8L7.1 12.7a1.3 1.3 0 0 1-1.9-1.9L11 5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const card = (pin, hv) => `<a href="#" onclick="return false" class="wntc${pin ? ' pin' : ''}${hv ? ' is-hover' : ''}"><span class="mt"><span class="c">${pin ? '이벤트·행사' : '실적 업데이트'}</span><span class="d">2026.10.28</span><span class="wnw">NEW</span></span><b>2027 고객 감사 와이즈리포트 얼리버드 이벤트 안내</b><p>연간 구독을 미리 신청하시는 고객께 할인 혜택을 드립니다. 자세한 일정과 대상은 본문을 확인해 주세요.</p></a>`;
  const cli = (type, none) => `<span class="wcli${none ? ' none' : ''}"><b>${type === 'next' ? '다음글' : '이전글'}</b>${none ? `<span>${type === 'next' ? '다음글' : '이전글'}이 없습니다.</span>` : '<span class="t"><span>[우리은행] 우리은행 신용리스크관리부 전문직 채용공고</span><span class="wnw">NEW</span></span>'}</span>`;
  const row = (type, st) => { const none = st === 'disabled-none'; return `<div class="wblp${none ? ' none' : ''}${st === 'hover' ? ' is-hover' : ''}">${chev(type === 'next')}${cli(type, none)}${none ? '' : '<span class="dt">2024.08.20</span>'}</div>`; };
  Object.assign(L, {
    'notice-card': { rows: ['type', ['pinned', 'default']], cols: ['state', ['default', 'hover']], card: { type: 'pinned', state: 'default' }, wide: true, minCol: 420, render: p => card(p.type === 'pinned', p.state === 'hover') },
    'board-list-set': { rows: ['종류', ['board-list-set']], cols: ['모습', ['기본']], card: { 종류: 'board-list-set' }, render: () => `<div class="wbls">${row('next', 'disabled-none')}${row('prev', 'default')}</div>` },
    'board-list-prevnext': { rows: ['type · state', ['next · default', 'next · hover', 'next · disabled-none', 'prev · default', 'prev · hover', 'prev · disabled-none']], cols: ['모습', ['기본']], card: { 'type · state': 'prev · default' },
      render: p => { const [t, s] = p['type · state'].split(' · '); return `<div class="wbls">${row(t, s)}</div>`; } },
    'content-list-info': { rows: ['type', ['next', 'prev']], cols: ['state', ['default', 'none']], card: { type: 'prev', state: 'default' }, render: p => cli(p.type, p.state === 'none') },
    'download-file': { rows: ['state', ['default', 'hover']], cols: ['모습', ['기본']], card: { state: 'default' }, render: p => `<a href="#" onclick="return false" class="wdf${p.state === 'hover' ? ' is-hover' : ''}">${clip}<span>2024_국민연금_지원_공고_안내문.pdf</span></a>` },
    'intro-item': { rows: ['type', ['possible', '100', 'impossible']], cols: ['모습', ['기본']], card: { type: 'possible' },
      render: p => `<div class="wsit"><span>일반정보</span>${p.type === 'possible' ? '<span class="ok"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 5.6 8 14 4 10" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : p.type === '100' ? '<span class="n">월 100건</span>' : '<span class="no"></span>'}</div>` },
    'intro-label': { rows: ['종류', ['label']], cols: ['모습', ['기본']], card: { 종류: 'label' }, render: () => '<span class="wslb">업계 최고 수준의 품질과 신뢰</span>' },
    'intro-h2': { rows: ['종류', ['h2']], cols: ['모습', ['기본']], card: { 종류: 'h2' }, render: () => '<h2 class="wsh2">자주 묻는 질문</h2>' },
    'intro-card': { rows: ['종류', ['card']], cols: ['모습', ['기본']], card: { 종류: 'card' }, render: () => '<div class="wrvc"><q>막막했던 리포트들이 이제 술술 읽혀요. 출퇴근길에 리포트 요약만 봐도 하루가 든든해요.</q><div class="who"><span class="av"></span><span><span>30대 · 직장인 투자자</span><b>김OO 님</b></span></div></div>' },
    'intro-top': { rows: ['종류', ['top']], cols: ['모습', ['기본']], card: { 종류: 'top' }, render: () => `<button type="button" class="wtop" aria-label="맨 위로">${chev(true).replace('width="20" height="20"', 'width="24" height="24"')}</button>` },
  });
})();

// 12단계 배너(피그마 공통 컴포넌트/패턴 「배너」): 그림이 든 배너 3개는 피그마 그림(assets/banners), 나머지는 HTML · 그라데이션 저장값
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const G = { purple: 'linear-gradient(90deg, #eaeafb 0%, #f3f6fb 100%)', violet: 'linear-gradient(90deg, #f0e8f8 0%, #f7f3fb 81%)', strip: 'linear-gradient(90deg, #31ddb1 0%, #0c71f3 33%, #6840fe 62%, #ec66ca 100%)' };
  const css = `
  .wbn{box-sizing:border-box;text-align:left;max-width:100%}
  .wbn-img{display:block;max-width:100%;height:auto}
  .wbn-ev{display:flex;flex-direction:column;justify-content:center;gap:8px;width:680px;height:90px;padding:20px 30px;border-radius:12px;background:url(assets/gradients/gradient-banner-event.png) center/cover;color:var(--c-tx-inverse)} .wbn-ev b{font-size:18px} .wbn-ev span{font-size:13px}
  .wbn-sd{display:grid;place-items:center;width:220px;height:480px;background:#f2ecf9;font-size:20px;color:var(--c-tx-brand)}
  .wbn-bt{display:flex;align-items:center;justify-content:space-between;gap:24px;width:1280px;height:106px;padding:28px 40px;border-radius:14px;background:${G.purple}}
  .wbn-bt b,.wbn-cw b{display:block;font-size:18px;font-weight:700;color:var(--c-tx-primary)} .wbn em{font-style:normal;color:var(--c-tx-brand)}
  .wbn-bt>div:first-child{min-width:0} .wbn-bt b,.wbn-bt p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .wbn-bt p{margin:6px 0 0;font-size:14px;font-weight:500;color:var(--c-tx-text-light)} .wbn-bt .bs{display:flex;gap:8px;flex:none}
  .wbn-bt .wb{height:38px;border-radius:999px;padding:0 20px;font-size:14px}
  .wbn-cw{display:flex;align-items:center;gap:30px;width:1280px;height:90px;padding:0 30px 0 60px;border-radius:14px;background:${G.violet}} .wbn-cw b{color:var(--c-tx-text)}
  .wbn-cw p{margin:4px 0 0;font-size:14px;font-weight:600;color:var(--c-tx-text-mid)} .wbn-cw .go{margin-left:auto;flex:none;height:42px;padding:0 20px;border:0;border-radius:999px;background:var(--c-bg-brand);font:inherit;font-size:13px;font-weight:600;color:var(--c-tx-inverse);cursor:pointer}
  .wbn-st{display:flex;align-items:center;justify-content:center;gap:12px;width:1280px;height:40px;border-radius:4px;color:var(--c-tx-inverse);font-size:14px;white-space:nowrap}
  .wbn-st.g{background:${G.strip}} .wbn-st.s{background:var(--c-bg-strip-banner,#181954)} .wbn-st b{font-weight:600} .wbn-st .wb{height:26px;padding:0 16px;font-size:12px;border-radius:999px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const img = (f, w, alt) => `<img class="wbn-img" src="assets/banners/${f}" width="${w}" alt="${alt}">`;
  const arrow = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  Object.assign(L, {
    'banner-main-top-area': { rows: ['종류', ['banner-main-top-area']], cols: ['모습', ['피그마 그림']], card: { 종류: 'banner-main-top-area' }, render: () => img('banner-main-top-area.png', 625, '추천할수록 너도 나도 혜택이 쏟아지는 친구 추천 이벤트 배너') },
    'banner-middle-area': { rows: ['종류', ['banner-middle-area']], cols: ['모습', ['피그마 그림']], card: { 종류: 'banner-middle-area' }, wide: true, render: () => img('banner-middle-area.png', 1280, '와이즈리포트와 리타민 결합 요금제 안내 띠 배너') },
    'banner-event-area': { rows: ['종류', ['banner-event-area']], cols: ['모습', ['기본']], card: { 종류: 'banner-event-area' }, render: () => '<div class="wbn wbn-ev"><b>이벤트 배너 메인 타이틀</b><span>이벤트 배너 서브 타이틀</span></div>' },
    'banner-side-area': { rows: ['종류', ['banner-side-area']], cols: ['모습', ['기본']], card: { 종류: 'banner-side-area' }, render: () => '<div class="wbn wbn-sd">220 × 480</div>' },
    'banner-bottom-area': { rows: ['link', ['true', 'false']], cols: ['모습', ['기본']], card: { link: 'true' }, wide: true,
      render: p => `<div class="wbn wbn-bt"><div><b>새로워진 <em>와이즈리포트</em>, 정식 오픈 전에 체험해 보세요.</b><p>개선된 디자인과 새 기능을 정식 오픈 전에 확인해 보세요.</p></div><div class="bs"><button type="button" class="wb wb-ot-secondary wb-md">일주일간 보지 않기</button><button type="button" class="wb wb-fill-primary wb-md">${p.link === 'true' ? '자세히 보기' : '닫기'}</button></div></div>` },
    'banner-comp-wide-area': { rows: ['type', ['image', 'text']], cols: ['모습', ['기본']], card: { type: 'text' }, wide: true,
      render: p => p.type === 'image' ? img('banner-comp-wide-image.png', 1280, '새로워진 와이즈리포트 구독 혜택 배너') : '<div class="wbn wbn-cw"><div><b>새로워진 <em>와이즈리포트</em></b><p>구독 고객님께 드리는 특별한 혜택! 리타민 무료 이용 혜택을 드려요.</p></div><button type="button" class="go">리타민 결합 요금제 안내</button></div>' },
    'banner-strip-area': { rows: ['background', ['gradient', 'solid']], cols: ['btn', ['true', 'false']], card: { background: 'gradient', btn: 'true' }, wide: true, minCol: 560,
      render: p => `<div class="wbn wbn-st ${p.background === 'gradient' ? 'g' : 's'}"><b>공지</b><span>와이즈리포트 리뉴얼 사이트가 오픈했어요!</span>${p.btn === 'true' ? `<button type="button" class="wb wb-fill-tertiary wb-xs">자세히 보기${arrow}</button>` : ''}</div>` },
  });
})();

// 10단계 결제(오픈 후 적용, 피그마 14 결제 오픈 후 판): card-plan-new · card-payment-new(summary · my-plan · method) · notice-list-new · add-card-new · segment-filter-plan-new + 요소. 클래스 앞머리 wn-
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  .wn-cp{display:flex;flex-direction:column;flex:none;width:250px;padding:20px;box-sizing:border-box;border:1px solid var(--c-bd-card-default);border-radius:14px;background:var(--c-bg-primary);cursor:pointer;position:relative;text-align:left}
  .wn-cp:hover,.wn-cp.hv{border-color:var(--c-bd-card-selected)} .wn-cp.on{border-color:var(--c-bd-card-selected);box-shadow:0 0 10px 2px rgba(0,0,0,.08)}
  .wn-cp.dis{background:var(--c-bg-info-plan);border-color:var(--c-bd-card-subtle);cursor:default} .wn-cp .ck{position:absolute;top:12px;right:12px;display:grid} .wn-cp .ck[hidden]{display:none}
  .wn-ct{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0 16px}
  .wn-pt{display:flex;align-items:center;gap:8px} .wn-pt b{font-size:16px;font-weight:700;color:var(--c-tx-code)} .wn-pt.on b{color:var(--c-tx-brand)}
  .wn-br{display:inline-flex;align-items:center;padding:5px 10px;border-radius:50px;background:var(--c-bg-tag-market-1);font-size:13px;font-weight:500;line-height:16px;color:var(--c-tx-tooltip-sub);white-space:nowrap}
  .wn-br.sub{background:var(--c-bg-btn-fill-secondary);color:var(--c-tx-btn-fill-secondary)}
  .wn-pp{display:flex;align-items:baseline;gap:10px;white-space:nowrap} .wn-pp b{font-size:26px;font-weight:700;color:var(--c-tx-primary)} .wn-pp s{font-size:14px;font-weight:500;color:var(--c-tx-caption)}
  .wn-cp .ls{border-top:1px solid var(--c-divider-light)}
  .wn-ip{display:flex;align-items:center;gap:6px;padding:4px 6px;border-bottom:1px solid var(--c-divider-gap);font-size:14px;color:var(--c-tx-text)} .wn-ip i{width:24px;font-style:normal;font-size:20px;font-weight:800;text-align:center;color:var(--c-ic-brand)}
  .wn-ip.off i{color:var(--c-tx-unselected)} .wn-ip em{font-style:normal;font-weight:600;color:var(--c-tx-brand)}
  .wn-cp.dis .wn-pt b,.wn-cp.dis .wn-pp b,.wn-cp.dis .wn-ip{color:var(--c-tx-disabled)} .wn-cp.dis .wn-ip i,.wn-cp.dis .wn-ip em,.wn-cp.dis s{color:var(--c-tx-disabled);opacity:.6}
  .wn-pr{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:14px;color:var(--c-tx-label)} .wn-pr .v{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:var(--c-tx-primary);white-space:nowrap}
  .wn-tb{border:0;background:none;padding:0;font:inherit;font-size:14px;font-weight:500;color:var(--c-tx-text-light);cursor:pointer} .wn-tb.u{text-decoration:underline;text-underline-offset:3px;color:var(--c-tx-caption)} .wn-tb:hover{color:var(--c-tx-primary)}
  .wn-tag{display:inline-flex;align-items:center;height:24px;padding:0 8px;border-radius:4px;font-size:13px;font-weight:500;white-space:nowrap;background:var(--c-bg-tag-brand);color:var(--c-tx-tag-accent)} .wn-tag.failed{background:var(--c-bg-tag-market-4);color:var(--c-tx-tag-market-4)}
  .wn-dv{height:1px;background:var(--c-divider-light)}
  .wn-tot{display:flex;justify-content:space-between;align-items:center;padding:0 2px} .wn-tot b{font-size:18px;font-weight:700;color:var(--c-tx-primary)} .wn-tot strong{font-size:28px;font-weight:700;color:var(--c-tx-brand)}
  .wn-box{box-sizing:border-box;border:3px solid var(--c-bd-light);background:var(--c-bg-info-plan);text-align:left}
  .wn-sm{display:flex;flex-direction:column;width:440px;max-width:100%;padding:35px;border-radius:14px} .wn-sm .lb{font-size:14px;font-weight:500;color:var(--c-tx-secondary)} .wn-sm h4{margin:8px 0 20px;font-size:20px;font-weight:700;color:var(--c-tx-primary)}
  .wn-sm .rows{display:flex;flex-direction:column;gap:12px;padding:0 4px} .wn-sm .wn-dv{margin:20px 0} .wn-sm .ag{display:flex;flex-direction:column;gap:10px;margin:28px 0}
  .wn-sm .ag label{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--c-tx-text)} .wn-sm .ag label.g{color:var(--c-tx-tertiary)} .wn-sm .ag .see{margin-left:auto;font-size:13px;color:var(--c-tx-tertiary);text-decoration:underline;text-underline-offset:3px}
  .wn-sm .wb{width:100%} .wn-sm.rs{align-items:center;gap:40px;padding:69px 35px;text-align:center} .wn-sm.rs h4{margin:0 0 16px;font-size:22px} .wn-sm.rs p{margin:0;font-size:14px;line-height:1.7;color:var(--c-tx-text);word-break:keep-all} .wn-sm.rs p em{font-style:normal;font-weight:500;color:var(--c-tx-link)}
  .wn-mp{display:flex;flex-direction:column;gap:20px;width:600px;max-width:100%;padding:40px 38px;border-radius:16px} .wn-mp .tp{display:flex;justify-content:space-between;align-items:center} .wn-mp .tt{display:flex;align-items:center;gap:12px} .wn-mp .tt b{font-size:24px;font-weight:700;color:var(--c-tx-primary)}
  .wn-mp .rows{display:flex;flex-direction:column;gap:12px;padding:0 4px} .wn-mp .ft{font-size:14px;color:var(--c-tx-text-mid)}
  .wn-mp.em{align-items:center;justify-content:center;gap:30px;min-height:280px;text-align:center} .wn-mp.em.nb{border-color:transparent;background:none} .wn-mp.em.nl{border-color:transparent}
  .wn-msg{display:flex;flex-direction:column;gap:12px;text-align:center} .wn-msg b{font-size:24px;font-weight:700;color:var(--c-tx-primary)} .wn-msg p{margin:0;font-size:14px;line-height:20px;color:var(--c-tx-text-mid)} .wn-msg p.lg{font-size:17px;line-height:25px} .wn-msg em{font-style:normal;color:var(--c-tx-link)}
  .wn-pm{display:flex;align-items:center;gap:20px;width:420px;max-width:100%;height:80px;padding:16px 20px;box-sizing:border-box;border:1px solid var(--c-bd-strong);border-radius:8px;background:var(--c-bg-primary);text-align:left}
  .wn-pm .nm b{display:block;font-size:16px;font-weight:500;color:var(--c-tx-primary)} .wn-pm .nm span{font-size:13px;color:var(--c-tx-quaternary)} .wn-pm .rt{margin-left:auto;display:flex;align-items:center;color:var(--c-ic-menu-default)}
  .wn-ac{display:flex;align-items:center;justify-content:center;gap:7px;width:420px;max-width:100%;height:80px;box-sizing:border-box;border:1px solid var(--c-bd-brand);border-radius:8px;background:var(--c-bg-primary);font:inherit;font-size:16px;font-weight:700;color:var(--c-tx-brand);cursor:pointer}
  .wn-ac:hover,.wn-ac.hv{background:var(--c-bg-btn-ot-secondary)} .wn-ac i{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--c-bg-icon);color:var(--c-ic-tertiary)}
  .wn-nl{display:flex;flex-direction:column;width:609px;max-width:100%;text-align:left} .wn-nl.top{border-top:1px solid var(--c-divider-light);padding-top:20px} .wn-nl.pd{padding-left:20px;padding-right:20px}
  .wn-nl.bx{width:420px;gap:7px;padding:24px 22px 28px 14px;border-radius:6px;background:var(--c-bg-info-list)} .wn-nl h5{margin:0 0 10px;font-size:14px;font-weight:600;color:var(--c-tx-tertiary)} .wn-nl.bx h5{margin:0 0 3px}
  .wn-nl ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}
  .wn-bl{display:flex;gap:8px;font-size:14px;line-height:20px;color:var(--c-tx-text-light);word-break:keep-all} .wn-bl.s13{font-size:13px;color:var(--c-tx-description)} .wn-bl::before{content:'';flex:none;width:2px;height:2px;margin-top:9px;background:var(--c-ic-ui)} .wn-bl em{font-style:normal;color:var(--c-tx-link)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const rnd = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="var(--c-bg-ui-select)"/><path d="M6 10.2l2.7 2.6L14 7.5" stroke="var(--c-ic-on-color)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const down = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 7.5l5 5 5-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const plus = '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1v8M1 5h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  const br = sub => `<span class="wn-br${sub ? ' sub' : ''}">추천해요</span>`;
  const pt = (on, rec) => `<span class="wn-pt${on ? ' on' : ''}"><b>베이직</b>${rec ? br() : ''}</span>`;
  const pp = d => `<span class="wn-pp"><b>5,500원</b>${d ? '<s>6,600원</s>' : ''}</span>`;
  const ct = (on, rec) => `<div class="wn-ct">${pt(on, rec)}${pp(true)}</div>`;
  const IP = ['일반정보', '컨센서스', '리포트 요약', '실적속보', '스크리너', '리포트 원문 <em>(1일 100개 제한)</em>', '리타민 서비스 제공'];
  const ip = (t, off) => `<div class="wn-ip${off ? ' off' : ''}"><i aria-hidden="true">✓</i><span>${t}</span></div>`;
  const card = (st, name) => { const on = st === 'selected', dis = st === 'disabled';
    return `<div class="wn-cp${on ? ' on' : ''}${st === 'hover' ? ' hv' : ''}${dis ? ' dis' : ''}"${dis ? '' : ' data-wncp role="button" tabindex="0"'}><span class="ck"${on ? '' : ' hidden'}>${rnd}</span>${ct(on, !dis).replace('<b>베이직</b>', `<b>${name || '베이직'}</b>`)}<div class="ls">${IP.map(t => ip(t, st === 'default')).join('')}</div></div>`; };
  const row = (k, v, b) => `<div class="wn-pr"><span>${k}</span><span class="v">${v}${b ? `<button type="button" class="wn-tb">${b}</button>` : ''}</span></div>`;
  const total = v => `<div class="wn-tot"><b>총 결제금액</b><strong>${v}</strong></div>`;
  const cb = (s, dis) => L.checkbox ? L.checkbox.render({ state: s, 모습: dis ? 'disabled' : 'default' }) : '';
  const fill = (t, dis, w) => `<button type="button" class="wb wb-fill-primary wb-lg"${w ? ` style="width:${w}px"` : ''}${dis ? ' disabled' : ''}>${t}</button>`;
  const summary = t => {
    if (t === 'restricted') return `<div class="wn-box wn-sm rs"><div><h4>구독 중인 플랜이 있어요.</h4><p>구독 중인 플랜이 있어 이용권 구매가 어려워요.<br>구매를 원하시면 기존 구독 종료 후 이용해 주세요.<br><em>[설정 &gt; 플랜 관리]</em> 에서 확인할 수 있어요</p></div><button type="button" class="wb wb-ot-secondary wb-lg" style="width:180px">플랜 관리로 이동</button></div>`;
    const one = t === 'single';
    return `<div class="wn-box wn-sm" data-wnsm><span class="lb">선택한 플랜</span><h4>${one ? '플러스 (1일)' : '베이직 (월간)'}</h4><div class="rows">${row('공급가액', one ? '18,000원' : '5,500원')}${row('부가가치세', one ? '1,800원' : '0원')}</div><div class="wn-dv"></div>${total(one ? '19,800원' : '5,500원')}
      <div class="ag"><label data-req>${cb(one ? 'checked' : 'unchecked')}[필수] ${one ? '결제 진행에' : '매월 자동결제에'} 동의합니다.</label><label class="g">${cb('unchecked', true)}[고지] 개인정보 수집 및 이용 동의<a class="see" href="#" onclick="return false">보기</a></label><label class="g">${cb('unchecked')}[선택] 광고성 정보 수신 동의합니다.<a class="see" href="#" onclick="return false">보기</a></label></div>${fill('정기구독 시작하기', !one)}</div>`; };
  const msg = t => t === 'success' ? '<div class="wn-msg"><b>결제가 완료됐어요.</b><p>지금 바로 서비스를 이용해 보세요.<br>결제 내역은 <em>[설정 &gt; 결제 내역]</em>에서 확인 할 수 있어요.</p></div>' : '<div class="wn-msg"><b>현재 구독 중인 플랜이 없어요.</b><p class="lg">다양한 플랜으로 와이즈 리포트를 시작해 보세요.</p></div>';
  const myPlan = t => {
    if (/^empty/.test(t)) return `<div class="wn-box wn-mp em${t === 'empty1' ? ' nb' : t === 'empty3' ? ' nl' : ''}">${msg('empty')}${fill('플랜 살펴보기', false, 180)}</div>`;
    const day = t === '1day', yr = t === 'yearly';
    return `<div class="wn-box wn-mp"><div class="tp"><span class="wn-tag">구독 중</span><button type="button" class="wn-tb u">구독 해지</button></div>
      <div class="tt"><b>${day ? '플러스 (1일)' : yr ? '맥스 (연간)' : '맥스 (월간)'}</b>${t === 'monthly' ? '<button type="button" class="wb wb-ot-primary wb-xxs">플랜 변경</button>' : ''}</div>
      <div class="rows">${row('이용 기간', day ? '2025.08.21' : yr ? '2025.08.21 ~ 2026.08.20' : '2026.07.21 ~ 2026.08.20')}${row('결제 금액', day ? '19,800원' : yr ? '1,452,000원' : '132,000원')}${day ? '' : row('결제 수단', '신한카드 595*', '변경')}</div>
      ${day ? '' : `<div class="wn-dv"></div><div class="ft">*2026.08.21에 맥스 (${yr ? '연간' : '월간'}) 132,000원이 결제될 예정이에요.</div>`}</div>`; };
  const method = s => `<div class="wn-pm"><span class="nm"><b>신한카드 000*</b><span>개인 · 신용</span></span><span class="rt">${s === 'in-use' ? '<span class="wn-tag">현재 사용 중</span>' : s === 'failed' ? '<span class="wn-tag failed">결제 실패</span>' : s === 'multi' ? down : ''}</span></div>`;
  const NOTE = ['월간 구독은 1개월마다, 연간 구독은 12개월마다 자동 결제돼요.', '1일 이용권은 결제 시점부터 24시간 이용 가능하며, 리포트를 최대 100건까지 열람할 수 있어요.', '구독한 플랜은 언제든지 해지할 수 있어요.', '쿠폰은 <em>[설정 &gt; 쿠폰]</em>에서 사용할 수 있어요.'];
  const bl = (t, s13) => `<li class="wn-bl${s13 ? ' s13' : ''}"><span>${t}</span></li>`;
  const notice = (title, pad) => pad ? `<div class="wn-nl top pd">${title ? '<h5>결제 유의사항</h5>' : ''}<ul>${NOTE.map(t => bl(t)).join('')}</ul></div>`
    : title ? `<div class="wn-nl bx"><h5>결제 유의사항</h5><ul>${NOTE.slice(0, 3).map(t => bl(t, true)).join('')}</ul></div>` : `<div class="wn-nl top"><ul>${NOTE.map(t => bl(t)).join('')}</ul></div>`;
  const seg = s => { const T = s === 'daily-none' ? ['월간', '연간'] : ['월간', '연간', '1일']; const k = s === 'daily-none' ? 1 : +s;
    return `<div class="wsg" role="group">${T.map((t, i) => `<button type="button" class="wsb f15p" data-seg aria-pressed="${i + 1 === k}">${t}</button>`).join('')}</div>`; };
  const one = (k, f) => ({ rows: ['종류', [k]], cols: ['모습', ['기본']], card: { 종류: k }, render: f });
  Object.assign(L, {
    'card-plan-new': { rows: ['state', ['default', 'hover', 'selected', 'disabled']], cols: ['모습', ['기본']], card: { state: 'selected' },
      render: p => card(p.state), demo: () => `<div style="display:flex;flex-wrap:wrap;gap:16px">${card('default', '베이직')}${card('selected', '플러스')}${card('default', '맥스')}</div>`, demoNote: '카드를 누르면 그 플랜이 골라져요.' },
    'card-payment-summary-new': { rows: ['type', ['default', 'single', 'restricted']], cols: ['모습', ['기본']], card: { type: 'single' }, render: p => summary(p.type), note: 'default 칸은 [필수] 동의에 체크하면 단추가 켜져요.' },
    'card-my-plan-new': { rows: ['type', ['monthly', 'yearly', '1day', 'empty1', 'empty2', 'empty3']], cols: ['모습', ['기본']], card: { type: 'monthly' }, wide: true, render: p => myPlan(p.type) },
    'card-payment-method-new': { rows: ['status', ['in-use', 'failed', 'none', 'multi']], cols: ['모습', ['기본']], card: { status: 'in-use' }, render: p => method(p.status) },
    'add-card-new': { rows: ['state', ['default', 'hover']], cols: ['모습', ['기본']], card: { state: 'default' }, render: p => `<button type="button" class="wn-ac${p.state === 'hover' ? ' hv' : ''}"><i>${plus}</i>카드 등록</button>` },
    'notice-list-new': { rows: ['show-title · padding', ['true · true', 'false · true', 'true · false', 'false · false']], cols: ['모습', ['기본']], card: { 'show-title · padding': 'true · false' }, wide: true,
      render: p => { const [t, d] = p['show-title · padding'].split(' · '); return notice(t === 'true', d === 'true'); } },
    'segment-filter-plan-new': { rows: ['selected', ['1', '2', '3', 'daily-none']], cols: ['모습', ['기본']], card: { selected: '1' }, render: p => seg(p.selected) },
    'charge-type-new': { rows: ['type', ['default', 'selected']], cols: ['모습', ['기본']], card: { type: 'default' }, render: p => `<div style="position:relative;width:250px">${p.type === 'selected' ? `<span style="position:absolute;top:8px;right:12px">${rnd}</span>` : ''}${ct(false, true)}</div>` },
    'plan-title-new': { rows: ['state', ['selected', 'default']], cols: ['recommend', ['true', 'false']], card: { state: 'selected', recommend: 'true' }, render: p => pt(p.state === 'selected', p.recommend === 'true') },
    'price-plan-new': { rows: ['discounted', ['true', 'false']], cols: ['모습', ['기본']], card: { discounted: 'true' }, render: p => pp(p.discounted === 'true') },
    'badge-recommend': { rows: ['type', ['default', 'subscribed']], cols: ['모습', ['기본']], card: { type: 'default' }, render: p => br(p.type === 'subscribed') },
    'item-plan-new': { rows: ['state', ['active', 'default', 'disabled']], cols: ['모습', ['기본']], card: { state: 'active' }, render: p => `<div style="width:210px"${p.state === 'disabled' ? ' class="wn-cp dis" ' : ''}>${ip('일반정보', p.state === 'default')}</div>`.replace('class="wn-cp dis" ', 'class="wn-cp dis" style="width:210px;padding:0;border:0"') },
    'plan-row-new': { rows: ['txt-btn', ['false', 'true']], cols: ['모습', ['기본']], card: { 'txt-btn': 'true' }, render: p => `<div style="width:380px">${row('공급가액', '110,000원', p['txt-btn'] === 'true' ? '변경' : '')}</div>` },
    'status-msg-new': { rows: ['type', ['success', 'empty']], cols: ['모습', ['기본']], card: { type: 'success' }, render: p => `<div style="width:420px">${msg(p.type)}</div>` },
    'bullet-list-new': { rows: ['type', ['default', 'linked-text']], cols: ['size', ['14', '13']], card: { type: 'default', size: '14' },
      render: p => `<ul style="margin:0;padding:0;list-style:none;width:380px">${bl(p.type === 'linked-text' ? NOTE[3] : NOTE[0], p.size === '13')}</ul>` },
  });
  document.addEventListener('click', e => { const c = e.target.closest('.lv-demo [data-wncp]'); if (!c) return;
    c.parentElement.querySelectorAll('[data-wncp]').forEach(x => { const on = x === c; x.classList.toggle('on', on); x.querySelector('.ck').hidden = !on; x.querySelector('.wn-pt').classList.toggle('on', on); x.querySelectorAll('.wn-ip').forEach(r => r.classList.toggle('off', !on)); }); });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const c = e.target.closest('.lv-demo [data-wncp]'); if (!c) return; e.preventDefault(); c.click(); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-wnsm] [data-req]'); if (!b) return;
    setTimeout(() => { const box = b.closest('[data-wnsm]'), on = box.querySelector('[data-req] [role=checkbox]').getAttribute('aria-checked') === 'true'; box.querySelector('.wb-fill-primary').disabled = !on; }, 0); });
})();

// 서비스 소개 새 부품(피그마 17 서비스 소개, 12-01): plan-type · badge-recommend(사이트 이름 badge-recommend-intro)
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  .wpty{position:relative;display:flex;flex-direction:column;gap:24px;width:301px;padding:18px 24px 24px;box-sizing:border-box;border:1px solid var(--c-bd-card-default);border-radius:14px;background:var(--c-bg-primary);text-align:left;cursor:pointer}
  .wpty:hover,.wpty.hv{border-color:var(--c-bd-card-hover)} .wpty.on{border:2px solid var(--c-bd-card-selected);padding:17px 23px 23px;box-shadow:0 12px 32px rgba(89,79,200,.18)}
  .wpty .wbri{position:absolute;top:-13px;left:50%;transform:translateX(-50%)} .wpty .ct{display:flex;flex-direction:column;align-items:center}
  .wpty .ct span{font-size:15px;font-weight:700;color:var(--c-tx-description)} .wpty .ct b{font-size:24px;font-weight:600;line-height:32px;color:var(--c-tx-text)}
  .wpty .dv{height:1px;margin:-10px 0;background:var(--c-divider-light)} .wpty .ls .wsit{width:100%} .wpty .ls .wsit:last-child{border-bottom:0}
  .wbri{display:inline-flex;align-items:center;padding:4px 12px;border-radius:999px;background:var(--c-bg-plan-badge);font-size:13px;font-weight:700;line-height:17px;color:var(--c-tx-inverse);white-space:nowrap}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const ok = '<span class="ok"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M16 5.6 8 14 4 10" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
  const IT = [['일반정보', ok], ['컨센서스', ok], ['리포트 요약', ok], ['실적속보', ok], ['스크리너', ok], ['리포트 원문', '<span class="n">일 100건</span>'], ['리타민', '<span class="no"></span>']];
  const badge = '<span class="wbri">가장 많이 선택해요</span>';
  const card = (st, rec, ko, en) => `<div class="wpty${st === 'selected' ? ' on' : st === 'hover' ? ' hv' : ''}" data-wpty role="button" tabindex="0">${rec ? badge : ''}<div class="ct"><span>${ko || '플러스'}</span><b>${en || 'PLUS'}</b></div><div class="dv"></div><div class="ls">${IT.map(([t, r]) => `<div class="wsit"><span>${t}</span>${r}</div>`).join('')}</div></div>`;
  Object.assign(L, {
    'plan-type': { rows: ['state', ['default', 'hover', 'selected']], cols: ['모습', ['기본']], card: { state: 'selected' }, render: p => `<div style="padding-top:14px">${card(p.state, true)}</div>`,
      demo: () => `<div style="display:flex;flex-wrap:wrap;gap:24px;padding-top:14px">${card('default', false, '베이직', 'BASIC')}${card('selected', true)}${card('default', false, '맥스', 'MAX')}</div>`, demoNote: '카드를 누르면 그 플랜이 골라져요.' },
    'badge-recommend-intro': { rows: ['recommend', ['true', 'false']], cols: ['모습', ['기본']], card: { recommend: 'true' }, render: p => p.recommend === 'true' ? badge : '<span style="font-size:12px;color:var(--c-tx-tertiary)">(감춤)</span>' },
  });
  document.addEventListener('click', e => { const c = e.target.closest('.lv-demo [data-wpty]'); if (!c) return; c.parentElement.querySelectorAll('[data-wpty]').forEach(x => x.classList.toggle('on', x === c)); });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const c = e.target.closest('.lv-demo [data-wpty]'); if (!c) return; e.preventDefault(); c.click(); });
})();

// 표 정렬 아이콘 icon/ordering-new(피그마 6131:40493, 아이콘·로고 페이지) — th-lines 의 요소. 사용자(12-01)
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  .word2{display:block;flex:none;color:var(--c-ic-ui-light)} .word2.on{color:var(--c-ic-menu-selected)}
  .word-btn{display:inline-flex;align-items:center;gap:4px;height:32px;padding:0 10px;border:0;border-radius:4px;background:var(--c-bg-table-th);font:inherit;font-size:13px;font-weight:500;color:var(--c-tx-th);cursor:pointer}
  .word-btn[data-o="desc"],.word-btn[data-o="asc"]{color:var(--c-tx-th-selected)}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  // 피그마 SVG 그대로(색만 저장값)
  const SVG = {
    default: '<svg class="word2" width="10" height="16" viewBox="0 0 10 16" aria-hidden="true"><path d="M5.46 13.54a.65.65 0 0 1-.92 0l-3-3a.65.65 0 1 1 .92-.92L5 12.16l2.54-2.54a.65.65 0 1 1 .92.92zM4.54 2.46a.65.65 0 0 1 .92 0l3 3a.65.65 0 1 1-.92.92L5 3.84 2.46 6.38a.65.65 0 1 1-.92-.92z" fill="currentColor"/></svg>',
    desc: '<svg class="word2 on" width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden="true"><path d="M5 3.33v9.34M9 8.67l-4 4M1 8.67l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    asc: '<svg class="word2 on" width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden="true"><path d="M5 3.33v9.34M9 7.33l-4-4M1 7.33l4-4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const NX = { default: 'desc', desc: 'asc', asc: 'default' }, KO = { default: '정렬 없음', desc: '내림차순', asc: '오름차순' };
  Object.assign(L, {
    'icon/ordering-new': { rows: ['ordering', ['default', 'desc', 'asc']], cols: ['모습', ['아이콘', '표 머리 칸에서']], card: { ordering: 'desc', 모습: '아이콘' },
      render: p => p.모습 === '아이콘' ? `<span style="display:inline-flex;padding:8px">${SVG[p.ordering]}</span>`
        : `<button type="button" class="word-btn" data-word data-o="${p.ordering}" aria-label="제목, ${KO[p.ordering]} — 눌러서 정렬 바꾸기">제목${SVG[p.ordering]}</button>`,
      note: '「표 머리 칸에서」 칸을 누르면 정렬 없음 → 내림차순 → 오름차순으로 바뀌어요.' },
  });
  document.addEventListener('click', e => { const b = e.target.closest('[data-word]'); if (!b) return; const o = NX[b.dataset.o]; b.dataset.o = o;
    b.querySelector('svg').outerHTML = SVG[o]; b.setAttribute('aria-label', '제목, ' + KO[o] + ' — 눌러서 정렬 바꾸기'); });
})();

// Top Navigation(navigation-top, 피그마 19:304 공통 컴포넌트 · 변형 home · top-title(description false · true) · non-title) — 사용자(12-01):
// 「콘텐츠 페이지에서 타이틀 역할을 하고, 타이틀에는 description 유무로 형태가 다르다는 것을 보여주고 싶어」
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  .wnt{display:flex;align-items:center;gap:16px;width:100%;min-width:680px;height:54px;padding:8px 9px 8px 16px;box-sizing:border-box;border-top:1px solid var(--c-bd-topline);border-bottom:1px solid var(--c-bd-light);background:var(--c-bg-topmenu-bar);text-align:left}
  .wnt .lg{flex:none;width:130px;color:var(--c-ic-logo-wisereport);display:block}
  .wnt .ta{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:0 16px}
  .wnt .ta b{display:inline-flex;align-items:center;gap:4px;font-weight:600;color:var(--c-tx-topmenu-title);white-space:nowrap}
  .wnt .ta b svg{color:var(--c-ic-ui)} .wnt .ta p{margin:0;max-width:100%;font-size:12px;color:var(--c-tx-description);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .wnt .sr{flex:1;max-width:420px;margin-left:auto;display:flex;align-items:center;justify-content:space-between;height:38px;padding:0 14px 0 18px;border-radius:999px;background:var(--c-bg-main-searchbar);font-size:14px;color:var(--c-tx-select-placeholder)}
  .wnt .nr{flex:none;display:flex;align-items:center;gap:10px} .wnt .nr .lk{border:0;background:none;padding:0 10px;font:inherit;font-size:12px;font-weight:500;color:var(--c-tx-link);cursor:pointer}
  .wnt .nr .wb{height:30px;padding:0 16px;font-size:12px}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  // 피그마 WiseReport 글자 로고(262×20 틀 안 114×20), 색은 ic-logo-wisereport
  const LOGO = '<svg class="lg" viewBox="0 0 114 20" aria-label="WiseReport" role="img" fill="currentColor"><path d="M110.71 .69 108.1 2.94v1.7h-1.92v1.34h1.92v6.62c0 2.83 1.6 3.05 3.8 3.05.58 0 1.19-.1 1.68-.18l.07-.01v-1.2l-.13.02c-.25.06-.54.08-.87.08-1.8 0-1.94-.61-1.94-2.12V5.98H114V4.64h-3.29z"/><path d="M106.02 4.54c-.33-.05-.82-.12-1.35-.12-1.27 0-2.33.76-3.01 2.26v-2.3l-4.62.77v.93h.18c1.45.05 1.76.37 1.76 1.81v7.5h2.68V9.88c0-.94.36-3.14 3.08-3.14.32 0 .66.1 1 .2l.2.06.14.04V4.53z"/><path d="M80.46 4.4c-1.09 0-2.23.57-3.16 1.63V4.37l-4.57.77v.87h.14c1.47.04 1.79.37 1.79 1.86V20h2.62v-5.74c.51.7 1.41 1.39 3.09 1.39 3.75 0 4.47-3.15 4.47-5.79 0-3.47-1.55-5.46-4.37-5.46zm1.51 5.46c0 2.84-.83 4.28-2.3 4.28-1.93 0-2.4-1.85-2.4-3.4v-.92c0-1.17.29-3.9 2.37-3.9 2.08 0 2.33 2.25 2.33 3.94z"/><path d="M69.46 14.13c-4.17-.38-4.17-4.29-4.17-5.96v-.05c0-1.5 1.02-2.71 2.27-2.76 1.71-.06 2.21 1.53 2.27 2.36h-3.85v1.25h6.51v-.14c-.11-3.08-1.73-4.51-5-4.51-4.56 0-5.14 3.18-5.14 5.07 0 4.03 2.12 6.24 6.17 6.24 1.12 0 2.5-.19 3.59-.51l.1-.03.01-1.31-.18.05c-.92.26-1.85.37-2.6.3z"/><path d="M60.92 4.21C60.92.04 55.83.04 53.89.04h-6.05v1c2.16.32 2.38.32 2.38 2.36v12.01h2.89V8.47h1.41l4.31 6.87.05.06h2.95l-4.55-7.38c2.45-.44 3.64-1.69 3.64-3.82zm-2.78.14c0 2.25-2.21 2.64-3.86 2.64h-1.17V3.27c0-1.58-.05-1.82 1.41-1.82 2.35 0 3.62.9 3.62 2.9z"/><path d="M91.6 4.35c-3.79 0-5.55 1.86-5.55 5.67s1.82 5.64 5.55 5.64 5.55-1.85 5.55-5.64c0-3.55-2.02-5.67-5.55-5.67zm0 10.17c-2.25 0-2.62-2.37-2.62-4.5 0-1.5.08-4.53 2.62-4.53 2.24 0 2.62 2.25 2.62 4.53 0 1.71-.08 4.5-2.62 4.5z"/><path d="M17.83 11.76 13.55 0h-1.96L7.84 11.77 4.74.14 4.7 0H0v.98l.33.06c1.87.32 1.9.2 2.37 2.04l3.12 12.16.04.14h2.56l3.68-11.57 4.12 11.47.03.1h2.61L22.41 0h-1.98l-2.61 11.76z"/><path d="M33.64 8.69c-1.13-.57-2.11-1.08-2.11-1.9 0-.91.96-1.04 1.53-1.04 1.18 0 2.23.67 2.69.95l.14.09.28.17V4.82l-.14-.03-.19-.05c-.52-.12-1.48-.34-2.6-.34-2.68 0-4.21 1.18-4.21 3.17 0 1.78 1.59 2.63 3.05 3.37 1.15.59 2.25 1.14 2.25 2.03 0 .49-.25 1.31-1.93 1.31-1.33 0-2.39-.71-3.06-1.13l-.29-.18v2.22l.2.04c.58.14 1.58.39 3.06.39 2.93 0 4.53-1.19 4.53-3.26 0-2.07-1.66-2.9-3.19-3.68z"/><path d="M45.05 14.16c-4.17-.38-4.17-4.3-4.17-5.96v-.05c0-1.5 1.02-2.71 2.26-2.76 1.72-.06 2.21 1.53 2.28 2.36h-3.85v1.25h6.51v-.14c-.11-3.08-1.73-4.51-5-4.51-4.56 0-5.14 3.18-5.14 5.07 0 4.03 2.13 6.24 6.17 6.24 1.12 0 2.5-.19 3.6-.51l.1-.03.01-1.31-.18.05c-.92.26-1.85.37-2.6.3z"/><path d="M22.59 5.89h.13c1.66.04 1.85.81 1.85 1.39v8.13h2.69V4.31l-4.67.8z"/><path d="M25.78.06c-.98 0-1.77.79-1.77 1.75s.79 1.75 1.77 1.75 1.77-.79 1.77-1.75S26.76.06 25.78.06z"/></svg>';
  const HELP = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 13.15V9M9 6h.01M16.5 9a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SEARCH = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.6"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const DESC = '조회기간은 리포트가 ‘조회된 시점’을 기준으로 합니다. 작성일이 조회기간 이전이라도, 해당 기간 동안 조회수가 높으면 포함됩니다. (3개월 내)';
  const right = '<span class="nr"><button type="button" class="lk">로그인</button><button type="button" class="wb wb-ot-primary wb-xs">서비스 소개</button><button type="button" class="wb wb-fill-primary wb-xs">플랜 구독</button></span>';
  const nav = (type, d, title) => {
    const mid = type === 'home' ? `<span class="sr">리포트를 검색해 보세요.${SEARCH}</span>`
      : type === 'non-title' ? '<span class="ta"></span>'
      : d ? `<span class="ta"><b style="font-size:15px">${title || 'title'}</b><p>${DESC}</p></span>` : `<span class="ta"><b style="font-size:19px">${title || 'title'}${HELP}</b></span>`;
    return `<div class="wnt">${LOGO}${mid}${right}</div>`;
  };
  Object.assign(L, {
    'navigation-top': { rows: ['type · description', ['home · false', 'top-title · false', 'top-title · true', 'non-title · false']], cols: ['모습', ['기본']], card: { 'type · description': 'top-title · false' }, wide: true,
      render: p => { const [t, d] = p['type · description'].split(' · '); return nav(t, d === 'true'); },
      note: '콘텐츠 화면(top-title)에서는 가운데가 화면 제목이에요. 설명이 없으면 19 크기 제목 + 도움말 아이콘, 설명이 있으면 15 크기 제목 아래에 설명 한 줄이에요.',
      demo: () => `<div style="display:flex;flex-direction:column;gap:16px">${nav('top-title', false, '리포트 통합조회')}${nav('top-title', true, '많이 보는 리포트')}</div>`,
      demoNote: '위는 설명이 없는 화면(제목 + 도움말 아이콘), 아래는 설명이 있는 화면(작은 제목 + 설명 한 줄)이에요.' },
  });
})();

// 옆 메뉴(side-menu) 작은 조각 — 그림 → 실제 부품(사용자 12-01: 「캡춰 이미지를 넣어야할 이유가 없는 요소들은 동작가능하게」). 피그마 공통 컴포넌트 값
(function () {
  if (!window.WR_LIVE) return;
  const L = window.WR_LIVE;
  const css = `
  .sm-lb{display:flex;align-items:center;gap:8px;width:180px;padding:5px 8px;box-sizing:border-box;border-radius:8px;cursor:pointer} .sm-lb:hover,.sm-lb.hv{background:var(--c-bg-area-hover)}
  .sm-lb b{font-size:14px;font-weight:600;color:var(--c-tx-sidemenu-category)} .sm-lb small{margin-left:auto;font-size:12px;color:var(--c-tx-secondary)}
  .sm-mi{display:flex;align-items:center;gap:10px;width:180px;padding:5px 8px;box-sizing:border-box;border:0;border-radius:6px;background:none;font:inherit;font-size:14px;color:var(--c-tx-sidemenu-default);text-align:left;cursor:pointer}
  .sm-mi span{flex:1} .sm-mi:hover,.sm-mi.hv{background:var(--c-bg-area-hover);color:var(--c-tx-sidemenu-hover)} .sm-mi.nofav:hover,.sm-mi.nofav.hv{color:var(--c-tx-text-btn-hover)}
  .sm-mi.on{background:var(--c-bg-area-hover);color:var(--c-tx-sidemenu-selected);font-weight:600}
  .sm-fav{display:grid;place-items:center;width:16px;height:16px;padding:0;border:0;background:none;color:var(--c-ic-menu-favorite);cursor:pointer;flex:none}
  .sm-fav svg path{fill:none;stroke:currentColor} .sm-fav:hover svg path,.sm-fav.hv svg path{fill:currentColor} .sm-fav.on{color:var(--c-ic-bookmark-on)} .sm-fav.on svg path{fill:currentColor}
  .sm-st{display:inline-flex;align-items:center;gap:0;padding:4px 8px;font-size:14px;font-weight:700;color:var(--c-tx-sidemenu-category);text-decoration:none;cursor:pointer;white-space:nowrap}
  .sm-st.lk:hover,.sm-st.hv{text-decoration:underline;text-underline-offset:3px}
  .sm-af{display:flex;align-items:center;gap:8px;width:220px;padding:8px;box-sizing:border-box;border-radius:7px;cursor:pointer;text-align:left}
  .sm-af:hover,.sm-af.hv{background:var(--c-bg-area-hover)} .sm-af .lg{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;flex:none;font-size:8px;font-weight:700;color:#fff}
  .sm-af .nm{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px} .sm-af .nm b{font-size:14px;color:var(--c-tx-text)} .sm-af.stk:hover .nm b,.sm-af.stk.hv .nm b{color:var(--c-tx-brand)}
  .sm-af .nm span{font-size:12px;color:var(--c-tx-code)} .sm-afw{display:flex;align-items:center;gap:1px;padding-left:10px}
  .sm-add{display:flex;align-items:center;gap:6px;width:220px;padding:8px;box-sizing:border-box;border:0;border-radius:7px;background:var(--c-bg-tertiary);font:inherit;font-size:13px;font-weight:700;color:var(--c-tx-text);cursor:pointer} .sm-add:hover,.sm-add.hv{background:var(--c-bg-area-hover);color:var(--c-tx-link)}
  .sm-rl{display:flex;align-items:center;gap:5px;width:180px;height:22px;padding:0 6px 0 8px;box-sizing:border-box;border-radius:6px;font-size:14px;color:var(--c-tx-sidemenu-default);cursor:pointer}
  .sm-rl i{width:2px;height:2px;background:var(--c-ic-ui);flex:none} .sm-rl:hover,.sm-rl.hv{color:var(--c-tx-sidemenu-hover)}
  .sm-rk{display:flex;align-items:center;width:176px;height:22px;padding:3px 0 3px 4px;box-sizing:border-box;border-radius:6px;font-size:14px;color:var(--c-tx-text);cursor:pointer}
  .sm-rk b{width:16px;font-size:11px} .sm-rk span{display:inline-flex;align-items:center;gap:7px} .sm-rk:hover span,.sm-rk.hv span{color:var(--c-tx-text-hover)}
  .sm-kw{width:240px;padding:4px 8px 0;box-sizing:border-box} .sm-kw .t{display:flex;align-items:center;justify-content:space-between;height:27px} .sm-kw b{font-size:17px;font-weight:600;color:var(--c-tx-sidemenu-title)} .sm-kw small{font-size:12px;font-weight:500;color:var(--c-tx-caption)} .sm-kw hr{margin:8px 0 0;border:0;border-top:1px solid var(--c-bd-light)}
  .sm-kt{display:flex;align-items:center;justify-content:space-between;width:240px;height:35px;font-size:15px;font-weight:600;color:var(--c-tx-sidemenu-title)} .sm-kt button{display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;background:none;color:var(--c-ic-menu-default);cursor:pointer}
  .sm-tg{display:inline-flex;align-items:center;gap:2px;padding:2px 0;border:0;background:none;font:inherit;font-size:12px;font-weight:500;color:var(--c-tx-top-service);cursor:pointer} .sm-tg svg{color:var(--c-ic-menu-default)}
  .sm-tg:hover,.sm-tg.hv{color:var(--c-tx-text-hover)} .sm-tg:hover svg,.sm-tg.hv svg{color:var(--c-ic-menu-hover)}
  .sm-tb{border:0;background:none;padding:0;font:inherit;font-size:12px;font-weight:500;color:var(--c-tx-text-btn);cursor:pointer} .sm-tb:hover,.sm-tb.hv{color:var(--c-tx-text-hover);text-decoration:underline;text-underline-offset:3px}
  .sm-bf{display:inline-flex;align-items:center;gap:0;height:44px;padding:0 26px 0 18px;box-sizing:border-box;border:1px solid var(--c-bd-btn-add);border-radius:999px;background:var(--c-bg-btn-add);font:inherit;font-size:13px;font-weight:600;color:var(--c-tx-primary);cursor:pointer}
  .sm-bf.s32{height:32px;padding:0 22px 0 14px} .sm-bf:hover,.sm-bf.hv{border-color:var(--c-bd-btn-add-hover);background:var(--c-bg-btn-add-hover);color:var(--c-tx-link)} .sm-bf i{display:grid;place-items:center;width:24px;height:24px;font-style:normal}
  .sm-em{width:240px;font-size:14px;line-height:22px;color:var(--c-tx-description);text-align:center} .sm-eb{display:flex;flex-direction:column;align-items:center;gap:16px;width:233px;font-size:13px;color:var(--c-tx-description);text-align:center}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const STAR = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 12.28 3.68 14.5l.83-4.7L1 6.46l4.84-.68L8 1.5l2.16 4.28 4.84.68-3.5 3.33.82 4.71z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const HEART = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 3.06a3.4 3.4 0 0 0-4.84 0L8 3.76l-.66-.7a3.4 3.4 0 0 0-4.84 0 3.76 3.76 0 0 0 0 5.12l.66.7L8 14l4.84-5.12.66-.7a3.76 3.76 0 0 0 0-5.12z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHEV = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const DOWN = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 6.5 8 9.5l3-3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const PLUS = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5v9M1.5 6h9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  const UP = '<svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><path d="M.6 5.68 3.66 2a.44.44 0 0 1 .67 0L7.4 5.68a.44.44 0 0 1-.33.72H.93a.44.44 0 0 1-.33-.72z" fill="var(--c-tx-increase)"/></svg>';
  const ARR = d => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${d === 'l' ? 'M14.5 7 9.5 12l5 5' : 'M9.5 7l5 5-5 5'}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const fav = (k, s) => `<button type="button" class="sm-fav${s === 'hover' ? ' hv' : ''}${s === 'active' || s === 'selected' ? ' on' : ''}" data-smfav aria-pressed="${s === 'active' || s === 'selected'}" aria-label="${k === 'heart' ? '관심' : '즐겨찾기'}">${k === 'heart' ? HEART : STAR}</button>`;
  const two = (rows, cols, card, render, extra) => Object.assign({ rows, cols, card, render }, extra || {});
  const LG = { stk: ['SK', '#e5102d'], an: ['미래', '#f58220'] };
  const af = (t, s) => {
    const hv = s === 'hover' ? ' hv' : '';
    if (t === 'add-item') return `<button type="button" class="sm-add${hv}">${PLUS}추가하기</button>`;
    const stock = /stock/.test(t), an = /analyst/.test(t), edit = /edit/.test(t);
    const lg = t === 'sector' ? '<span class="lg" style="background:var(--c-bg-tertiary);border:1px solid var(--c-bd-light);color:var(--c-tx-code)">W</span>' : `<span class="lg" style="background:${(stock ? LG.stk : LG.an)[1]}">${(stock ? LG.stk : LG.an)[0]}</span>`;
    const nm = t === 'sector' ? '<b>식품, 음료, 담배</b><span>새 리포트 5개</span>' : stock ? `<b>SK하이닉스</b><span>000660${edit ? '' : ' · 새 리포트 5개'}</span>` : `<b>김영건</b><span>미래에셋증권${edit ? '' : ' · 새 리포트 5개'}</span>`;
    const item = `<div class="sm-af${stock || an ? ' stk' : ''}${hv}">${lg}<span class="nm">${nm}</span>${t === 'sector' ? fav('star') : fav(edit ? 'star' : 'heart')}</div>`;
    return edit ? `<div class="sm-afw">${L.checkbox ? L['checkbox-round'].render({ type: 'unchecked', 모습: 'default' }) : ''}${item.replace('width:220px', '')}</div>` : item;
  };
  Object.assign(L, {
    'snb-menu-label': two(['state', ['default', 'hover']], ['모습', ['기본']], { state: 'default' }, p => `<div class="sm-lb${p.state === 'hover' ? ' hv' : ''}"><b>Label</b><small>11:10 update</small></div>`),
    'snb-2d-menu-item': two(['state', ['default', 'hover', 'selected']], ['favorite', ['true', 'false']], { state: 'default', favorite: 'true' },
      p => `<div class="sm-mi${p.state === 'hover' ? ' hv' : ''}${p.state === 'selected' ? ' on' : ''}${p.favorite === 'false' ? ' nofav' : ''}" data-smmi><span>기업 스냅샷</span>${p.favorite === 'true' ? fav('star', p.state === 'selected' ? 'active' : 'default') : ''}</div>`,
      { demo: () => `<div style="display:flex;flex-direction:column;gap:2px">${['기업 스냅샷', '비즈니스 현황', '재무제표', '재무비율'].map((t, i) => `<div class="sm-mi${i === 0 ? ' on' : ''}" data-smmi><span>${t}</span>${fav('star', i === 2 ? 'active' : 'default')}</div>`).join('')}</div>`, demoNote: '줄을 누르면 그 메뉴가 골라지고, 별을 누르면 즐겨찾기가 켜지고 꺼져요.' }),
    'snb-favorite-menu-icon': two(['state', ['default', 'hover', 'active']], ['모습', ['기본']], { state: 'active' }, p => fav('star', p.state), { note: 'default 칸 별을 누르면 켜지고 꺼져요.' }),
    'snb-sub-title': two(['link · state', ['true · default', 'true · hover', 'false · default']], ['모습', ['기본']], { 'link · state': 'true · default' },
      p => { const [lk, s] = p['link · state'].split(' · '); return `<span class="sm-st${lk === 'true' ? ' lk' : ''}${s === 'hover' ? ' hv' : ''}">새로 올라온 리포트${lk === 'true' ? CHEV : ''}</span>`; }),
    'snb-add-favorite-item': two(['type', ['stock', 'sector', 'analyst', 'edit-stock', 'edit-analyst', 'add-item']], ['state', ['default', 'hover']], { type: 'stock', state: 'default' },
      p => p.state === 'hover' && /edit/.test(p.type) ? null : af(p.type, p.state)),
    'snb-report-list-item': two(['state', ['default', 'hover']], ['모습', ['기본']], { state: 'default' }, p => `<div class="sm-rl${p.state === 'hover' ? ' hv' : ''}"><i></i>메뉴1</div>`),
    'snb-rating-list-item': two(['state', ['default', 'hover']], ['모습', ['기본']], { state: 'default' }, p => `<div class="sm-rk${p.state === 'hover' ? ' hv' : ''}"><b>1</b><span>${UP}삼성전자</span></div>`),
    'keyword-list': two(['type', ['keyword-list', 'favorite-add-title']], ['모습', ['기본']], { type: 'keyword-list' },
      p => p.type === 'keyword-list' ? '<div class="sm-kw"><div class="t"><b>오늘의 키워드</b><small>06.11</small></div><hr></div>' : `<div class="sm-kt"><button type="button" aria-label="이전">${ARR('l')}</button>종목 추가<button type="button" aria-label="다음" style="visibility:hidden">${ARR('r')}</button></div>`),
    'snb-report-like-icon': two(['state', ['default', 'hover', 'selected']], ['모습', ['기본']], { state: 'selected' }, p => fav('heart', p.state), { note: 'default 칸 하트를 누르면 켜지고 꺼져요.' }),
    'snb-tx-toggle': two(['type', ['alphabetically', 'newest']], ['state', ['default', 'hover']], { type: 'alphabetically', state: 'default' },
      p => `<button type="button" class="sm-tg${p.state === 'hover' ? ' hv' : ''}" data-smtg>${p.type === 'newest' ? '추가한순' : '가나다순'}${DOWN}</button>`, { note: 'default 칸을 누르면 가나다순 ↔ 추가한순으로 바뀌어요.' }),
    'snb-tx-btn': two(['state', ['default', 'hover']], ['모습', ['기본']], { state: 'default' }, p => `<button type="button" class="sm-tb${p.state === 'hover' ? ' hv' : ''}">전체 해제</button>`),
    'btn-favorite': two(['size', ['44', '32']], ['state', ['default', 'hover']], { size: '44', state: 'default' }, p => `<button type="button" class="sm-bf${p.size === '32' ? ' s32' : ''}${p.state === 'hover' ? ' hv' : ''}"><i>${PLUS}</i>추가하기</button>`),
    'snb-empty-list-none': two(['type', ['report', 'data']], ['모습', ['기본']], { type: 'report' }, p => `<p class="sm-em">${p.type === 'report' ? '최근 본 리포트가 없어요.' : '표시할 데이터가 없어요.'}</p>`),
    'snb-empty-btn': two(['종류', ['snb-empty-btn']], ['모습', ['기본']], { 종류: 'snb-empty-btn' }, () => `<div class="sm-eb">관심 종목을 추가하면 여기서 확인할 수 있어요.<button type="button" class="sm-bf"><i>${PLUS}</i>추가하기</button></div>`),
  });
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-smfav]'); if (f && !f.closest('.lv-grid .lv-c:not(:nth-child(2))')) { const on = !f.classList.contains('on'); f.classList.toggle('on', on); f.setAttribute('aria-pressed', on); e.stopPropagation(); return; }
    const m = e.target.closest('.lv-demo [data-smmi]'); if (m) { m.parentElement.querySelectorAll('[data-smmi]').forEach(x => x.classList.toggle('on', x === m)); return; }
    const t = e.target.closest('[data-smtg]'); if (t) { const nw = t.firstChild.textContent === '가나다순' ? '추가한순' : '가나다순'; t.firstChild.textContent = nw; }
  });
})();
