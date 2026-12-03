// FnGuide.com 동작 부품 — data/fn-live.js(피그마 값)를 그대로 HTML 로 그림 (2026-12-02, phase-7)
// 와이즈리포트 live.js(.lv-grid)와 동일한 표 디자인 · 균형 잡힌 열 배치 · 일관된 축/순서(작은 크기→큰 크기, default→hover→disabled)
// 동작: state 가 default · active · disabled 인 칸은 마우스를 올리면 hover 모습, checked · selected · select 칸은 누르면 짝 모습으로 바뀜
(function () {
  const D = window.FN_LIVE; if (!D) return;
  const W = { Thin: 100, ExtraLight: 200, Light: 300, Regular: 400, Medium: 500, SemiBold: 600, Bold: 700, ExtraBold: 800, Black: 900 };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const JA = { M: 'flex-start', C: 'center', X: 'flex-end', S: 'space-between' }, IA = { M: 'flex-start', C: 'center', X: 'flex-end', B: 'baseline' };
  const bg = f => f.map(x => x === 'IMG' ? 'linear-gradient(#e8e8e8, #e8e8e8)' : x.startsWith('G:') ? `linear-gradient(90deg, ${x.slice(2)})` : `linear-gradient(${x}, ${x})`).reverse().join(', ');

  // 와이즈리포트 .lv-grid 와 동일한 표 스타일 (FnGuide 라이트 부품 캔버스 기준)
  if (!document.getElementById('fn-live-css')) {
    const st = document.createElement('style');
    st.id = 'fn-live-css';
    st.textContent = `
      .fl-grid{display:grid;width:100%;border:1px solid #e8e8e8;border-radius:0;overflow:hidden;background:#ffffff}
      .fl-h{padding:10px 16px;font-size:14px;font-weight:600;color:#707070;background:#f9f9fa;font-family:Consolas,'SF Mono','Liberation Mono','돋움',Dotum,ui-monospace,monospace;white-space:nowrap}
      .fl-h.is-c{text-align:center}
      .fl-r{padding:12px 16px;display:flex;align-items:center;font-size:14px;color:#707070;font-family:Consolas,'SF Mono','Liberation Mono','돋움',Dotum,ui-monospace,monospace;border-top:1px solid #e8e8e8;background:#ffffff;white-space:nowrap}
      .fl-c{display:flex;align-items:center;justify-content:safe center;padding:20px 16px;border-top:1px solid #e8e8e8;background:#ffffff;min-width:0;overflow:hidden}
      .fl-grid.is-wide .fl-c{justify-content:safe center}
      .fl-none{color:#979aa2;font-size:12px}
      /* FnGuide Service Tabs (04 리서치 tab-area = service-main-tab + service-sub-tab) */
      .fst{width:100%;font-family:'Pretendard Variable','돋움',Dotum,sans-serif;color:#0c0c0c}
      .fst .mr{display:flex;align-items:center;justify-content:space-between;gap:24px;height:50px;border-bottom:1px solid #e8e8e8}
      .fst .tg{display:flex;align-items:center;gap:20px;height:100%}
      .fst .tb{position:relative;display:inline-flex;align-items:center;height:100%;padding:0 2px;border:0;background:none;font:inherit;font-size:15px;font-weight:700;color:#0c0c0c;cursor:pointer;white-space:nowrap}
      .fst .tb:hover{color:#cc0c40}
      .fst .tb.on{color:#cc0c40}
      .fst .tb.on::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:2px;background:#cc0c40}
      .fst .rt{display:flex;align-items:center;gap:10px;font-size:13px;color:#707070;white-space:nowrap}
      .fst .vc{display:inline-flex;align-items:center;gap:4px;border:0;background:none;font:inherit;font-size:13px;color:#0c0c0c;cursor:pointer}
      .fst .sr{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 0;background:#ffffff}
      .fst .sb{display:inline-flex;align-items:center;justify-content:center;height:30px;padding:0 11px;border:1px solid #e8e8e8;border-radius:4px;background:#ffffff;font:inherit;font-size:13px;font-weight:400;color:#707070;cursor:pointer;white-space:nowrap}
      .fst .sb:hover{border-color:#d2d2d6;color:#0c0c0c;background:#f6f6f7}
      .fst .sb.on{border-color:#bf2645;background:#bf2645;color:#ffffff;font-weight:500}
      /* FnGuide Popover Pickers (04 리서치 dropdown-calendar · dropdown-page — Pretendard + FnGuide 레드/회색 토큰) */
      .fpo{display:inline-flex;flex-direction:column;box-sizing:border-box;border:1px solid #e8e8e8;border-radius:6px;background:#ffffff;text-align:left;font-family:'Pretendard Variable','돋움',Dotum,sans-serif;font-size:14px;color:#0c0c0c;box-shadow:0 0 4px rgba(0,0,0,.05),0 4px 8px rgba(0,0,0,.05),0 6px 12px rgba(0,0,0,.08)}
      .fpo .ft{display:flex;justify-content:center;gap:10px} .fpo .ln{height:1px;background:#eeeeee}
      .fpob{height:28px;min-width:74px;padding:0 16px;box-sizing:border-box;border-radius:4px;font:inherit;font-size:12px;font-weight:500;cursor:pointer;white-space:nowrap}
      .fpob.ot{border:1px solid #e8e8e8;background:#ffffff;color:#0c0c0c} .fpob.ot:hover{background:#f6f6f7}
      .fpob.fl{border:0;background:#bf2645;color:#ffffff} .fpob.fl:hover{background:#a51e3a}
      .fdi{display:inline-flex;align-items:center;justify-content:center;gap:4px;height:34px;padding:0 10px;box-sizing:border-box;border:1px solid #e8e8e8;border-radius:4px;background:#ffffff;font-size:14px;color:#0c0c0c;white-space:nowrap}
      .fdi.on{border-color:#0c0c0c} .fdi.fx{justify-content:flex-end;width:88px}
      .fca{width:276px;padding:16px;gap:12px}
      .fca .di{display:flex;align-items:center;justify-content:center;gap:8px} .fca .di .fdi{width:110px}
      .fca .ym{display:flex;align-items:center;justify-content:space-between;height:30px;padding:0 6px}
      .fca .ym button{border:0;background:none;padding:4px;color:#707070;cursor:pointer;display:grid} .fca .ym button:hover{color:#0c0c0c}
      .fca .ym .t{display:flex;gap:36px;font-size:14px;font-weight:600;align-items:center} .fca .ym .t span{display:inline-flex;align-items:center;gap:6px}
      .fca .cwk,.fca .cdy{display:grid;grid-template-columns:repeat(7,1fr)} .fca .cwk span{height:28px;display:grid;place-items:center;font-size:13px;color:#707070}
      .fca .cdy{row-gap:2px} .fca .cdy button{height:32px;border:0;background:none;font:inherit;font-size:13px;font-weight:600;color:#0c0c0c;cursor:pointer}
      .fca .cdy button:hover:not(:disabled):not(.sel){background:#fcf3f5} .fca .cdy button:disabled{color:#c7c7cc;font-weight:400;cursor:default}
      .fca .cdy button.in{background:#fcf3f5} .fca .cdy button.sel{background:#bf2645;color:#ffffff;border-radius:2px}
      .fca.mo{width:auto} .fca .mg{display:grid;grid-template-columns:repeat(3,54px);gap:8px}
      .fmb{height:32px;min-width:54px;padding:0 8px;box-sizing:border-box;border:1px solid #e8e8e8;border-radius:4px;background:#ffffff;font:inherit;font-size:13px;color:#0c0c0c;cursor:pointer;white-space:nowrap}
      .fmb:not(:disabled):not(.on):hover{border-color:#d2d2d6;background:#f6f6f7}
      .fmb.on{border-color:#bf2645;background:#bf2645;color:#ffffff;font-weight:500} .fmb:disabled{color:#c7c7cc;cursor:default}
      .fpc{width:273px;padding:18px 0;gap:14px} .fpc .bd{padding:0 16px;display:flex;flex-direction:column;gap:8px}
      .fpc .tl{font-size:13px;font-weight:600;color:#707070;padding-bottom:2px} .fpc .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
      .fpc .dir{display:flex;align-items:center;justify-content:center;gap:8px;padding:8px;border-radius:4px;background:#f4f4f6} .fpc .dir[hidden]{display:none}
    `;
    document.head.appendChild(st);
  }

  function node(n, autoParent, root) {
    const st = [];
    const abs = !root && n.x !== undefined && !autoParent;
    if (abs) st.push('position:absolute', `left:${n.x}px`, `top:${n.y}px`);
    else if (!root) st.push('position:relative'); // 뒤에 오는 형제가 절대 자리 바탕 위에 그려지도록
    if (n.fy) st.push('transform:scaleY(-1)', 'transform-origin:0 0'); // 피그마에서 위아래로 뒤집힌 것
    st.push('flex-shrink:0', 'box-sizing:border-box');
    if (n.op !== undefined) st.push(`opacity:${n.op}`);
    if (n.rot && n.k !== 'S') st.push(`transform:rotate(${-n.rot}deg)`, 'transform-origin:0 0'); // 그림(S)은 뽑을 때 이미 돌려진 모습
    if (n.k === 'S') {
      const svg = (D.svgs[n.s] || '').replace(/<svg width="[^"]*" height="[^"]*"/, `<svg width="${n.w}" height="${n.h}"`);
      return `<span style="${st.join(';')};display:block;width:${n.w}px;height:${n.h}px;line-height:0">${svg}</span>`;
    }
    if (n.k === 'T') {
      const lines = n.t.split('\n').length;
      const lh = n.lh === 'a' ? `${n.h / lines}px` : (String(n.lh).endsWith('%') ? parseFloat(n.lh) / 100 : n.lh + 'px');
      st.push(`font-family:'${n.ff}', 'Pretendard Variable', '돋움', Dotum, sans-serif`, `font-size:${n.fs}px`, `font-weight:${W[n.fw] || 400}`, `line-height:${lh}`, `color:${(n.c || ['#000'])[0]}`, `text-align:${{ L: 'left', C: 'center', R: 'right', J: 'justify' }[n.ta]}`, `height:${n.h}px`);
      if (n.ls) st.push(`letter-spacing:${n.ls}`);
      if (n.u) st.push('text-decoration:underline');
      if (n.ar === 'W') st.push('white-space:pre'); else if (n.tr) st.push(`width:${n.w}px`, 'white-space:nowrap', 'overflow:hidden', 'text-overflow:ellipsis'); else st.push(`width:${n.w}px`, 'white-space:pre-wrap', 'word-break:keep-all');
      // sg = 한 글 안에서 크기·굵기·색이 바뀌는 조각 [글, 크기, 굵기, 색]
      const body = n.sg ? n.sg.map(([t, fs, fw, c]) => `<span style="font-size:${fs}px;font-weight:${W[fw] || 400};color:${c || 'inherit'}">${esc(t)}</span>`).join('') : esc(n.t);
      return `<span style="${st.join(';')};display:block">${body}</span>`;
    }
    st.push(`width:${n.w}px`, `height:${n.h}px`);
    if (n.f) st.push(`background:${bg(n.f)}`);
    if (n.b) { const w = Array.isArray(n.bw) ? n.bw : [n.bw, n.bw, n.bw, n.bw]; st.push(`border-style:${n.bd ? 'dashed' : 'solid'}`, `border-color:${n.b}`, `border-width:${w.map(x => x + 'px').join(' ')}`); }
    if (n.k === 'EE') st.push('border-radius:50%');
    else if (n.r !== undefined) st.push(`border-radius:${Array.isArray(n.r) ? n.r.map(x => x + 'px').join(' ') : n.r + 'px'}`);
    if (n.e) {
      const sh = n.e.filter(x => !/^[BL]\d/.test(x)), bl = n.e.find(x => /^B\d/.test(x)), lb = n.e.find(x => /^L\d/.test(x));
      if (sh.length) st.push(`box-shadow:${sh.join(', ')}`);
      if (bl) st.push(`backdrop-filter:blur(${parseFloat(bl.slice(1)) / 2}px)`);
      if (lb) st.push(`filter:blur(${parseFloat(lb.slice(1)) / 2}px)`);
    }
    if (n.cl) st.push('overflow:hidden');
    const auto = !!n.d;
    if (auto) st.push(abs ? 'position:absolute' : 'position:relative', 'display:flex', `flex-direction:${n.d === 'H' ? 'row' : 'column'}`, `gap:${n.ja === 'S' ? 0 : n.gap}px`, `padding:${n.p.map(x => x + 'px').join(' ')}`, `justify-content:${JA[n.ja] || 'flex-start'}`, `align-items:${IA[n.ia] || 'flex-start'}`);
    else st.push('position:' + (abs ? 'absolute' : 'relative'));
    if (n.wr) st.push('flex-wrap:wrap');
    return `<div style="${st.join(';')}">${(n.ch || []).map(c => node(c, auto && c.x === undefined)).join('')}</div>`;
  }

  // 변형 이름 "a=1, b=2" → { a: '1', b: '2' }
  const props = v => Object.fromEntries((v.n || '').split(',').map(s => s.trim()).filter(Boolean).map(s => s.split('=').map(x => x.trim())));

  // 일관된 정렬 순서 — 와이즈리포트와 동일(작은 크기→큰 크기, default→hover→disabled, left→center→right, 숫자 오름차순)
  const VAL_ORDER = {
    // 크기 (작은 것 → 큰 것)
    xxs: 0, xs: 1, sm: 2, md: 3, lg: 4, xl: 5, small: 1, normal: 2, thin: 1, bold: 2,
    // 상태 (기본 → 호버 → 입력/활성/선택 → 오류 → 비활성)
    default: 0, 'default-value': 0, hover: 1, focused: 2, typing: 3, 'typing-open': 4, typed: 5, 'typed-open': 6,
    active: 7, 'active-hoever': 8, selected: 9, 'selected-value': 9, select: 9, unselected: 10, unselect: 10,
    checked: 11, partial: 12, unchecked: 13, read: 14, open: 15, close: 16,
    'depth-indicator-default': 17, 'depth-indicator-active': 18, 'with-label': 19, 'label-selected': 20,
    morningstar: 21, 'morningstar-hover': 22,
    'validation-default': 23, 'validation-focused': 24, 'validation-typing': 25, 'validation-typed': 26, 'validation-typed-done': 27, 'validation-error': 28,
    error: 29, disabled: 30, 'diasbled-hover': 31,
    // 방향 · 정렬 · 등락
    left: 0, center: 1, right: 2, top: 0, bottom: 1, up: 0, flat: 1, down: 2,
    // 불리언
    false: 0, true: 1,
    // 주요 타입
    'fill-primary': 0, 'fill-secondary': 1, 'outline-primary': 0, 'outline-secondary': 1,
    'text-field': 0, 'pw-field': 1, 'with-body': 0, 'only-header': 1, confirm: 0, alert: 1, first: 0, last: 1,
    success: 1, warning: 2, add: 0, except: 1, none: 2, round: 0, square: 1, outline: 1,
    text: 0, 'text-placeholder': 1, auto: 0, fix: 1, date: 0, 'speed-report': 1,
  };
  const rank = v => {
    if (v in VAL_ORDER) return [0, VAL_ORDER[v]];
    if (/^\d+(\.\d+)?$/.test(v)) return [1, parseFloat(v)];
    return [2, v];
  };
  const cmpVal = (a, b) => {
    const ra = rank(String(a)), rb = rank(String(b));
    if (ra[0] !== rb[0]) return ra[0] - rb[0];
    return ra[0] < 2 ? ra[1] - rb[1] : String(ra[1]).localeCompare(String(rb[1]));
  };

  // 사이트 전용 분리: 피그마 button(339:3077)을 Fill · Outline 두 항목으로 나눠 보여 줌(피그마 원본 그대로)
  if (D.comps['339:3077']) {
    const splitBtn = prefix => ({
      vs: D.comps['339:3077'].vs.filter(v => (props(v).type || '').startsWith(prefix))
        .sort((a, b) => {
          const pa = props(a), pb = props(b);
          return cmpVal(pa.type, pb.type) || cmpVal(pa.size, pb.size) || cmpVal(pa.state, pb.state);
        }),
    });
    D.comps['339:3077:fill'] = splitBtn('fill-');
    D.comps['339:3077:outline'] = splitBtn('outline-');
  }

  const HOVER = { default: 'hover', active: 'active-hoever', disabled: 'diasbled-hover', morningstar: 'morningstar-hover' }; // 피그마 이름 그대로(오타 포함)
  const TOGGLE = { checked: 'unchecked', unchecked: 'checked', selected: 'unselected', unselected: 'selected', select: 'unselect', unselect: 'select', close: 'open', open: 'close' };
  const TOGGLE_KEY = { 'switch-on': { true: 'false', false: 'true' } }; // 값이 true/false 라 이름으로 구분
  const off = p => p.disabled === 'true' || p.disabeld === 'true' || p.state === 'disabled';
  function find(c, p, key, val) { const want = { ...p, [key]: val }; return c.vs.findIndex(v => { const q = props(v); return Object.keys(want).every(k => q[k] === want[k]) && Object.keys(q).length === Object.keys(want).length; }); }
  const hoverOf = (c, i) => { const p = props(c.vs[i]); for (const k of ['state']) if (HOVER[p[k]]) { const j = find(c, p, k, HOVER[p[k]]); if (j >= 0) return j; } return -1; };
  const toggleOf = (c, i) => { const p = props(c.vs[i]); if (off(p)) return -1; for (const [k, v] of Object.entries(p)) { const to = TOGGLE_KEY[k] ? TOGGLE_KEY[k][v] : TOGGLE[v]; if (to) { const j = find(c, p, k, to); if (j >= 0) return j; } } return -1; };

  const cell = (id, i) => {
    const c = D.comps[id], t = toggleOf(c, i) >= 0;
    const tag = t ? 'button type="button"' : 'div';
    return `<${tag} class="fl-cell" data-c="${id}" data-i="${i}" data-b="${i}" ${t ? `aria-pressed="false" aria-label="${esc(c.vs[i].n)} — 누르면 바뀜"` : ''} style="display:inline-block;${t ? 'cursor:pointer;background:none;border:0;padding:0;' : ''}">${node(c.vs[i].tr, false, true)}</${tag.split(' ')[0]}>`;
  };
  // 겉 틀(부품 자체)의 x · y 는 피그마 캔버스 자리라 쓰지 않음(root)

  // 축 선택 우선순위 — 와이즈리포트와 같은 규칙(칸 = state/align 등, 줄 = size/type 등, 3축 이상이면 묶음별 표 분리)
  const COL_PRIO = ['state', 'num-state', 'align', 'status', 'switch-on', 'between', 'level', 'direction', 'type', 'bg', 'size'];
  const ROW_PRIO = ['size', 'state', 'select-side', 'status', 'type', 'align', 'level', 'not rated', 'label', 'between', 'bg', 'direction'];
  const SET_PRIO = ['type', 'style', 'shape', 'disabeld', 'disabled', 'count', 'lock-content', 'show-type'];

  // FnGuide 커스텀 팝오버 부품 (04 리서치: dropdown-calendar · dropdown-page)
  const FI = {
    left: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    right: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    updn: '<svg width="10" height="14" viewBox="0 0 10 14" aria-hidden="true"><path d="M5 1 9 5.5H1zM5 13 1 8.5h8z" fill="currentColor"/></svg>',
    ord: {
      default: '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M5.722 1.9c.142-.133.414-.133.556 0L8.922 4.373C9.107 4.546 8.941 4.8 8.645 4.8H3.355c-.296 0-.462-.254-.277-.427L5.722 1.9Z" fill="#E0E0E0"/><path d="M6.278 10.1c-.142.133-.414.133-.556 0L3.078 7.627C2.893 7.454 3.059 7.2 3.355 7.2h5.29c.296 0 .462.254.277.427L6.278 10.1Z" fill="#E0E0E0"/></svg>',
      desc: '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M5.722 1.9c.142-.133.414-.133.556 0L8.922 4.373C9.107 4.546 8.941 4.8 8.645 4.8H3.355c-.296 0-.462-.254-.277-.427L5.722 1.9Z" fill="#E0E0E0"/><path d="M6.278 10.1c-.142.133-.414.133-.556 0L3.078 7.627C2.893 7.454 3.059 7.2 3.355 7.2h5.29c.296 0 .462.254.277.427L6.278 10.1Z" fill="#0C0C0C"/></svg>',
      asc: '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M5.722 1.9c.142-.133.414-.133.556 0L8.922 4.373C9.107 4.546 8.941 4.8 8.645 4.8H3.355c-.296 0-.462-.254-.277-.427L5.722 1.9Z" fill="#0C0C0C"/><path d="M6.278 10.1c-.142.133-.414.133-.556 0L3.078 7.627C2.893 7.454 3.059 7.2 3.355 7.2h5.29c.296 0 .462.254.277.427L6.278 10.1Z" fill="#E0E0E0"/></svg>',
    },
    flash: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M9.086 2.122c.043-.228-.069-.458-.275-.564a.58.58 0 0 0-.619.105L2.954 7.163a.58.58 0 0 0-.102.567c.082.193.272.318.481.318h2.881l-1.3 3.83c-.043.228.069.458.275.564a.58.58 0 0 0 .619-.105l5.238-5.5a.58.58 0 0 0 .102-.567.58.58 0 0 0-.481-.318H7.786l1.3-3.83Z" fill="url(#fn-fl-g)"/><defs><linearGradient id="fn-fl-g" x1="5.208" y1="5.81" x2="7" y2="12.5" gradientUnits="userSpaceOnUse"><stop stop-color="#FACC15"/><stop offset="1" stop-color="#F59100"/></linearGradient></defs></svg>',
    lock: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M11.124 6.75V5.5a3.125 3.125 0 1 0-6.25 0v1.25M8 9.563v1.25m-2 2.812h4c1.05 0 1.575 0 1.976-.204.353-.18.64-.467.82-.82.204-.401.204-.926.204-1.976V9.75c0-1.05 0-1.575-.204-1.976a1.875 1.875 0 0 0-.82-.82c-.401-.204-.926-.204-1.976-.204H6c-1.05 0-1.575 0-1.976.204a1.875 1.875 0 0 0-.82.82C3 8.175 3 8.7 3 9.75v.875c0 1.05 0 1.575.204 1.976.18.353.467.64.82.82.401.204.926.204 1.976.204Z" stroke="#C7C7CC" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const fpBtns = () => '<div class="ft"><button type="button" class="fpob ot">취소</button><button type="button" class="fpob fl">적용하기</button></div>';
  const CY = 2024, CM = 10, CTODAY = 13;
  const fDays = (sel, a, b) => {
    const first = new Date(CY, CM - 1, 1).getDay(), last = new Date(CY, CM, 0).getDate(), prevLast = new Date(CY, CM - 1, 0).getDate();
    let h = '';
    for (let i = 0; i < 42; i++) {
      const d = i - first + 1;
      if (d < 1) h += `<button type="button" disabled>${prevLast + d}</button>`;
      else if (d > last) h += `<button type="button" disabled>${d - last}</button>`;
      else { const cls = (d === sel || d === a || d === b) ? 'sel' : (a && b && d > a && d < b) ? 'in' : ''; h += `<button type="button" data-fcd="${d}" class="${cls}" ${d > CTODAY ? 'disabled' : ''} aria-pressed="${cls === 'sel'}">${d}</button>`; }
    }
    return h;
  };
  const fdStr = d => `${CY}-${String(CM).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const renderCalendar = type => {
    if (type === 'calendar-month') {
      const ms = Array.from({ length: 12 }, (_, i) => i + 1);
      return `<div class="fpo fca mo" data-fcm><div class="ym"><button type="button" aria-label="이전 해">${FI.left}</button><div class="t" style="gap:0">2026년</div><button type="button" aria-label="다음 해">${FI.right}</button></div><div class="mg">${ms.map(m => `<button type="button" class="fmb${m === 7 ? ' on' : ''}" data-fcmm ${m > 10 || m === 3 ? 'disabled' : ''} aria-pressed="${m === 7}">${m}월</button>`).join('')}</div></div>`;
    }
    const range = type === 'range';
    return `<div class="fpo fca" data-fcal="${type}" data-a="${range ? 10 : ''}" data-b="${range ? 13 : ''}" data-s="${range ? '' : 13}">
      <div class="di">${range ? `<span class="fdi on" data-fia>${fdStr(10)}</span><span>-</span><span class="fdi" data-fib>${fdStr(13)}</span>` : `<span class="fdi on" data-fia>${fdStr(13)}</span>`}</div>
      <div class="ym"><button type="button" aria-label="이전 달">${FI.left}</button><div class="t"><span>${CY}년 ${FI.updn}</span><span>${CM}월</span></div><button type="button" aria-label="다음 달">${FI.right}</button></div>
      <div><div class="cwk">${'일월화수목금토'.split('').map(d => `<span>${d}</span>`).join('')}</div><div class="cdy">${range ? fDays(0, 10, 13) : fDays(13)}</div></div>
      ${fpBtns()}</div>`;
  };
  const renderPageCount = direct => {
    const O = ['페이지 전체', '5p~10p', '10p~20p', '20p~30p', '50p 이상', '직접입력'];
    const on = direct ? 5 : 0;
    return `<div class="fpo fpc" data-fpc><div class="bd"><div class="tl">페이지수</div><div class="gr">${O.map((o, i) => `<button type="button" class="fmb${i === on ? ' on' : ''}" data-fpco="${i}" aria-pressed="${i === on}">${o}</button>`).join('')}</div>
      <div class="dir" ${direct ? '' : 'hidden'}><span class="fdi fx on">1 <span>p</span></span><span>-</span><span class="fdi fx">10 <span>p</span></span></div></div><div class="ln"></div>${fpBtns()}</div>`;
  };

  function matrix(id) {
    if (window.FN_LIVE_EXT && window.FN_LIVE_EXT[id]) return window.FN_LIVE_EXT[id].matrix();
    if (id === 'fn-calendar') {
      return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:560px;grid-template-columns:160px minmax(0, 1fr)">
        <div class="fl-h">type \\ 모습</div><div class="fl-h is-c">날짜를 클릭해 보세요</div>
        ${['range', 'date', 'calendar-month'].map(t => `<div class="fl-r">${t}</div><div class="fl-c">${renderCalendar(t)}</div>`).join('')}
      </div></div>`;
    }
    if (id === 'fn-page-count') {
      return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:560px;grid-template-columns:160px minmax(0, 1fr)">
        <div class="fl-h">type \\ 모습</div><div class="fl-h is-c">항목을 클릭해 보세요</div>
        <div class="fl-r">default</div><div class="fl-c">${renderPageCount(false)}</div>
        <div class="fl-r">direct-input</div><div class="fl-c">${renderPageCount(true)}</div>
      </div></div>`;
    }
    if (id === 'fn-ordering') {
      const pill = st => `<button type="button" data-ford="${st}" style="display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 10px;border:0;border-radius:4px;background:#f9f9fa;font-family:'Pretendard Variable','돋움',Dotum,sans-serif;font-size:13px;font-weight:500;color:${st === 'default' ? '#707070' : '#0c0c0c'};cursor:pointer"><span>제목</span>${FI.ord[st]}</button>`;
      return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:520px;grid-template-columns:160px repeat(2, minmax(160px, 1fr))">
        <div class="fl-h">state \\ 모습</div><div class="fl-h is-c">아이콘</div><div class="fl-h is-c">표 머리 칸에서</div>
        ${['default', 'desc', 'asc'].map(st => `<div class="fl-r">${st}</div><div class="fl-c">${FI.ord[st]}</div><div class="fl-c">${pill(st)}</div>`).join('')}
      </div></div>`;
    }
    if (id === 'fn-flash') {
      return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:420px;grid-template-columns:160px minmax(0, 1fr)">
        <div class="fl-h">size \\ 모습</div><div class="fl-h is-c">기본</div>
        <div class="fl-r">14</div><div class="fl-c">${FI.flash}</div>
      </div></div>`;
    }
    if (id === 'fn-lock-content') {
      return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:420px;grid-template-columns:160px minmax(0, 1fr)">
        <div class="fl-h">size \\ 모습</div><div class="fl-h is-c">기본</div>
        <div class="fl-r">16</div><div class="fl-c">${FI.lock}</div>
      </div></div>`;
    }
    if (id === 'fn-current-card') {
      const card = sub => `<div style="width:411px;max-width:100%;border-radius:6px;background:#ffffff;border:1px solid #e8e8e8;padding:24px 32px;font-family:'Pretendard Variable','돋움',Dotum,sans-serif;text-align:left;box-sizing:border-box">
        <div style="font-size:14px;font-weight:500;line-height:1.4;color:#cc0c40">신규발행</div>
        <div style="margin-top:16px;display:flex;align-items:center;gap:12px;font-size:20px;font-weight:700;line-height:1.3;color:#0c0c0c;font-variant-numeric:tabular-nums">
          <span>24,731억원</span><span style="display:inline-block;width:1px;height:14px;background:#e0e0e0"></span><span>154건</span>
        </div>
        ${sub ? '<div style="margin-top:10px;display:flex;align-items:center;gap:12px;font-size:14px;line-height:1.4;font-variant-numeric:tabular-nums"><span style="color:#8e8e93">발행 예정</span><span style="color:#707070">3,210억원 · 12건</span></div>' : ''}
      </div>`;
      return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:560px;grid-template-columns:140px minmax(0, 1fr)">
        <div class="fl-h">sub-num \\ 모습</div><div class="fl-h is-c">기본</div>
        <div class="fl-r">true</div><div class="fl-c">${card(true)}</div>
        <div class="fl-r">false</div><div class="fl-c">${card(false)}</div>
      </div></div>`;
    }
    if (id === 'fn-logo') {
      const szGrid = (src, szs, shape) => `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="grid-template-columns:repeat(${szs.length}, minmax(100px, 1fr))">
        ${szs.map(n => `<div class="fl-h is-c">${n}px</div>`).join('')}
        ${szs.map(n => `<div class="fl-c"><img src="assets/fnguide/logos/${src}" alt="${n}px" width="${n}" height="${n}" style="border-radius:${shape === 'circle' ? '50%' : Math.max(4, Math.round(n * 0.2)) + 'px'}"></div>`).join('')}
      </div></div>`;
      const favSz = [48, 32, 16];
      const faviconBox = `<p class="mb-2 mt-6 font-mono text-[13px] font-semibold text-tx-secondary">파비콘 — 브라우저 탭 · 즐겨찾기에 표시되는 작은 아이콘</p>
        <div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:560px;grid-template-columns:repeat(${favSz.length}, minmax(80px, auto)) 2fr">
          ${favSz.map(n => `<div class="fl-h is-c">${n}px</div>`).join('')}<div class="fl-h is-c">브라우저 탭에서 (16px)</div>
          ${favSz.map(n => `<div class="fl-c"><img src="assets/fnguide/logos/fn-web-icon.svg" alt="${n}px" width="${n}" height="${n}" style="border-radius:${Math.max(2, Math.round(n * 0.18))}px"></div>`).join('')}
          <div class="fl-c"><div style="display:flex;align-items:flex-end;gap:2px;padding:6px 8px 0;background:#e8e8e8;border-radius:10px 10px 0 0;width:100%;max-width:360px">
            <div style="display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;background:#ffffff;border-radius:8px 8px 0 0;font-size:12px;color:#0c0c0c;min-width:0;flex:1"><img src="assets/fnguide/logos/fn-web-icon.svg" alt="" width="16" height="16" style="border-radius:3px;flex:none"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">FnGuide.com | 리포트 통합검색</span><span style="margin-left:auto;opacity:.5">×</span></div>
            <div style="width:28px;height:28px;display:grid;place-items:center;opacity:.5;color:#0c0c0c">+</div>
          </div></div>
        </div></div>`;
      const chatBox = `<p class="mb-2 mt-6 font-mono text-[13px] font-semibold text-tx-secondary">채팅 창에서 — 40px 원형</p>
        <div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="grid-template-columns:1fr"><div class="fl-c" style="justify-content:flex-start;gap:10px;align-items:flex-start">
          <img src="assets/fnguide/logos/fn-profile.svg" alt="" width="40" height="40" style="border-radius:50%;flex:none">
          <div><p style="font-size:13px;font-weight:600;margin:0 0 4px;color:#0c0c0c">FnGuide.com</p><p style="display:inline-block;margin:0;padding:10px 14px;border-radius:4px 14px 14px 14px;background:#f4f4f6;font-size:14px;color:#0c0c0c">안녕하세요. 에프앤가이드 고객센터입니다. 무엇을 도와드릴까요?</p></div>
        </div></div></div>`;
      const wordmarkBox = `<h3 class="mt-10 mb-3 text-[18px] font-bold">워드마크 로고 · <span class="font-mono text-tx-brand">brand-source-guide</span></h3>
        <p class="desc mb-3">상단 내비게이션과 푸터, 어두운 배경에 사용하는 FnGuide.com 텍스트 로고입니다.</p>
        <div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:560px;grid-template-columns:repeat(3, minmax(180px, 1fr))">
          <div class="fl-h is-c">text-logo-red</div><div class="fl-h is-c">text-logo-gray</div><div class="fl-h is-c">text-logo-white</div>
          <div class="fl-c"><img src="assets/fnguide/logos/fn-logo-red.svg" alt="FnGuide.com 레드 로고" style="height:24px;width:auto"></div>
          <div class="fl-c"><img src="assets/fnguide/logos/fn-logo-gray.svg" alt="FnGuide.com 회색 로고" style="height:24px;width:auto"></div>
          <div class="fl-c" style="background:#0c0c0c"><img src="assets/fnguide/logos/fn-logo-white.svg" alt="FnGuide.com 흰색 로고" style="height:24px;width:auto"></div>
        </div></div>`;
      return `<h3 class="mt-2 mb-3 text-[18px] font-bold">웹 아이콘 · <span class="font-mono text-tx-brand">favicon (type = b2b)</span></h3>
        ${szGrid('fn-web-icon.svg', [256, 128, 64, 32], 'square')}${faviconBox}
        <h3 class="mt-10 mb-3 text-[18px] font-bold">프로필 아이콘 · <span class="font-mono text-tx-brand">profile</span></h3>
        ${szGrid('fn-profile.svg', [256, 128, 64, 40, 32], 'circle')}${chatBox}${wordmarkBox}`;
    }
    const c = D.comps[id]; if (!c) return '';
    // service-main-tab (04 리서치): 피그마 실제 화면(tab-area = service-main-tab + service-sub-tab)과 와이즈 Service Tabs 구성에 맞춰 서브 탭 포함/미포함 + 변형 표시
    if (id === '1742:23423') {
      const T = ['전체', '기업', '산업', '경제', '주식', '채권', '해외', '파생', '펀드·ETF', '기타'];
      const S = ['전체', '기업분석', '기업전략', '신규상장', '비상장', 'IR 리포트', '스몰캡'];
      const chev = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      const bar = withSub => `<div class="fst"><div class="mr"><div class="tg">${T.map((t, i) => `<button type="button" class="tb${i === (withSub ? 1 : 0) ? ' on' : ''}" data-ft="m" aria-pressed="${i === (withSub ? 1 : 0)}">${t}</button>`).join('')}</div><div class="rt"><button type="button" class="vc">20개씩 보기${chev}</button></div></div>${withSub ? `<div class="sr">${S.map((t, i) => `<button type="button" class="sb${i === 0 ? ' on' : ''}" data-ft="s" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>` : ''}</div>`;
      const subGrid = `<h3 class="mt-2 mb-3 font-mono text-[16px] font-bold text-tx-primary">sub-tab (04 리서치 · tab-area)</h3>
        <div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:760px;grid-template-columns:140px minmax(0, 1fr)">
          <div class="fl-h">sub-tab \\ 모습</div><div class="fl-h is-c">기본 (클릭하여 선택)</div>
          <div class="fl-r">true</div><div class="fl-c">${bar(true)}</div>
          <div class="fl-r">false</div><div class="fl-c">${bar(false)}</div>
        </div></div>`;
      const types = ['default', 'none-selectbox', 'with-recommand'];
      const varGrid = `<h3 class="mt-8 mb-3 font-mono text-[16px] font-bold text-tx-primary">service-main-tab 변형 (type)</h3>
        <div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="grid-template-columns:160px minmax(0, 1fr)">
          <div class="fl-h">type</div><div class="fl-h is-c">모습 (화면에 맞춰 축소)</div>
          ${types.map(t => { const j = c.vs.findIndex(v => props(v).type === t); return j >= 0 ? `<div class="fl-r">${esc(t)}</div><div class="fl-c">${cell(id, j)}</div>` : ''; }).join('')}
        </div></div>`;
      return subGrid + varGrid;
    }
    const vs = c.vs, ps = vs.map(props);
    const keys = [...new Set(ps.flatMap(Object.keys))];
    const valsOf = k => [...new Set(ps.map(p => p[k]).filter(v => v !== undefined))].sort(cmpVal);
    const maxW = Math.max(0, ...vs.map(v => (v.tr && v.tr.w) || 0));

    // 표 하나 그리기 도우미 (와이즈리포트 .lv-grid 와 같은 구조)
    const renderGrid = ({ colKey, cols, rowKeys, rows, subIdx, wide, labelW }) => {
      const shrink = !cols && maxW > 860;
      const lw = labelW || (shrink ? 120 : wide ? 180 : 140);
      const minCol = wide ? Math.min(maxW + 32, 680) : Math.max(120, Math.min(maxW + 32, 320));
      const minW = cols ? (lw + cols.length * minCol) : (shrink ? 0 : lw + Math.min(maxW + 48, 720));
      const gStyle = cols
        ? `min-width:${Math.min(minW, 960)}px;grid-template-columns:${lw}px repeat(${cols.length}, minmax(${minCol}px, 1fr))`
        : `${minW ? `min-width:${Math.min(minW, 820)}px;` : ''}grid-template-columns:${lw}px minmax(0, 1fr)`;
      const corner = cols ? `${rowKeys.join(' · ')} \\ ${colKey}` : `${rowKeys.join(' · ')}`;
      let h = `<div class="fl-grid${wide && !shrink ? ' is-wide' : ''}" style="${gStyle}">`;
      h += `<div class="fl-h">${esc(corner)}</div>`;
      if (cols) h += cols.map(v => `<div class="fl-h is-c">${esc(v)}</div>`).join('');
      else h += `<div class="fl-h is-c">${shrink ? '모습 (화면에 맞춰 축소)' : '모습'}</div>`;
      for (const r of rows) {
        const label = r.map(([, v]) => v).join(' · ');
        if (cols) {
          const idxs = cols.map(cv => subIdx.find(j => r.every(([k, val]) => ps[j][k] === val) && ps[j][colKey] === cv));
          if (idxs.every(x => x === undefined)) continue;
          h += `<div class="fl-r">${esc(label)}</div>` + idxs.map(j => `<div class="fl-c">${j !== undefined ? cell(id, j) : '<span class="fl-none">—</span>'}</div>`).join('');
        } else {
          const j = subIdx.find(idx => r.every(([k, val]) => ps[idx][k] === val));
          if (j === undefined) continue;
          h += `<div class="fl-r">${esc(label)}</div><div class="fl-c">${cell(id, j)}</div>`;
        }
      }
      return `<div class="overflow-x-auto" tabindex="0" aria-label="부품 모습 표, 화면이 좁으면 가로로 스크롤하여 확인할 수 있습니다">${h}</div></div>`;
    };

    // Case A: 속성 없음 (단일 변형)
    if (keys.length === 0) {
      return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="grid-template-columns:1fr"><div class="fl-h is-c">default</div><div class="fl-c">${cell(id, 0)}</div></div></div>`;
    }

    // Case B: 속성 1개
    if (keys.length === 1) {
      const k = keys[0], vals = valsOf(k);
      if (vals.length <= 4 && maxW <= 300 && vals.length * (maxW + 40) <= 1040) {
        // 가로 균등 1줄 표
        const minCol = Math.max(120, maxW + 32);
        const colsHtml = vals.map(v => `<div class="fl-h is-c">${esc(v)}</div>`).join('');
        const cellsHtml = vals.map(v => {
          const j = vs.findIndex((_, idx) => ps[idx][k] === v);
          return `<div class="fl-c">${j >= 0 ? cell(id, j) : '<span class="fl-none">—</span>'}</div>`;
        }).join('');
        return `<div class="overflow-x-auto" tabindex="0"><div class="fl-grid" style="min-width:${Math.min(vals.length * minCol, 960)}px;grid-template-columns:repeat(${vals.length}, minmax(${minCol}px, 1fr))">${colsHtml}${cellsHtml}</div></div>`;
      }
      // 세로 1열 표 (넓거나 5개 이상)
      const wide = maxW > 520;
      const rows = vals.map(v => [[k, v]]);
      return renderGrid({ colKey: null, cols: null, rowKeys: [k], rows, subIdx: vs.map((_, i) => i), wide, labelW: maxW > 860 ? 120 : 180 });
    }

    // Case C: 속성 2개 이상
    const allIdx = vs.map((_, i) => i);
    const buildRows = (rKeys, idxs) => {
      const seen = new Map();
      for (const j of idxs) {
        const tuple = rKeys.map(k => [k, ps[j][k]]);
        const sig = tuple.map(([, v]) => v).join('\0');
        if (!seen.has(sig)) seen.set(sig, tuple);
      }
      return [...seen.values()].sort((a, b) => {
        for (let t = 0; t < a.length; t++) { const d = cmpVal(a[t][1], b[t][1]); if (d) return d; }
        return 0;
      });
    };

    // 넓은 부품(>=400px) → 세로 1열 표 (묶음이 깔끔하면 묶음별로 나눔)
    if (maxW >= 400) {
      const rk = ROW_PRIO.find(k => keys.includes(k)) || keys[0];
      const rem = keys.filter(k => k !== rk);
      const wide = maxW > 520;
      const setMap = new Map();
      for (const j of allIdx) {
        const sig = rem.map(k => ps[j][k]).join('\0');
        if (!setMap.has(sig)) setMap.set(sig, { vals: rem.map(k => [k, ps[j][k]]), idxs: [] });
        setMap.get(sig).idxs.push(j);
      }
      const sets = [...setMap.values()].sort((a, b) => {
        for (let t = 0; t < a.vals.length; t++) { const d = cmpVal(a.vals[t][1], b.vals[t][1]); if (d) return d; }
        return 0;
      });
      if (sets.length <= 4 && vs.length / Math.max(1, sets.length) >= 2) {
        return sets.map((s, si) => {
          const title = `<h3 class="${si === 0 ? 'mt-2' : 'mt-8'} mb-3 font-mono text-[16px] font-bold text-tx-primary">${esc(s.vals.map(([k, v]) => `${k} = ${v}`).join(' · '))}</h3>`;
          return title + renderGrid({ colKey: null, cols: null, rowKeys: [rk], rows: buildRows([rk], s.idxs), subIdx: s.idxs, wide, labelW: 190 });
        }).join('');
      }
      return renderGrid({ colKey: null, cols: null, rowKeys: keys, rows: buildRows(keys, allIdx), subIdx: allIdx, wide, labelW: 220 });
    }

    // 일반 크기 부품(<400px) → 2D 표 (칸 = colKey, 줄 = rowKeys, 필요 시 setKeys 로 표 분리)
    let ck = COL_PRIO.find(k => keys.includes(k) && valsOf(k).length >= 2 && valsOf(k).length <= 4 && (140 + valsOf(k).length * (maxW + 36)) <= 1080);
    if (!ck) ck = COL_PRIO.find(k => keys.includes(k) && valsOf(k).length >= 2 && valsOf(k).length <= 4);
    const rem = keys.filter(k => k !== ck);
    const rk = ROW_PRIO.find(k => rem.includes(k)) || rem[0];
    let sKeys = rem.filter(k => k !== rk).sort((a, b) => (SET_PRIO.indexOf(a) < 0 ? 99 : SET_PRIO.indexOf(a)) - (SET_PRIO.indexOf(b) < 0 ? 99 : SET_PRIO.indexOf(b)));
    let rKeys = [rk];

    if (sKeys.length) {
      const combos = new Set(allIdx.map(j => sKeys.map(k => ps[j][k]).join('\0'))).size;
      if (combos > 4 || vs.length / combos < 2.5) {
        const k0 = sKeys[0], c0 = valsOf(k0).length;
        if (c0 <= 4 && vs.length / c0 >= 3) { rKeys = [rk, ...sKeys.slice(1)]; sKeys = [k0]; }
        else { rKeys = [rk, ...sKeys]; sKeys = []; }
      }
    }

    const labelW = rKeys.length > 1 ? 200 : 140;
    if (!sKeys.length) {
      const cols = ck ? valsOf(ck) : null;
      return renderGrid({ colKey: ck, cols, rowKeys: rKeys, rows: buildRows(rKeys, allIdx), subIdx: allIdx, wide: false, labelW });
    }

    const setMap = new Map();
    for (const j of allIdx) {
      const sig = sKeys.map(k => ps[j][k]).join('\0');
      if (!setMap.has(sig)) setMap.set(sig, { vals: sKeys.map(k => [k, ps[j][k]]), idxs: [] });
      setMap.get(sig).idxs.push(j);
    }
    const sets = [...setMap.values()].sort((a, b) => {
      for (let t = 0; t < a.vals.length; t++) { const d = cmpVal(a.vals[t][1], b.vals[t][1]); if (d) return d; }
      return 0;
    });
    return sets.map((s, si) => {
      // 이 묶음에 실제로 존재하는 칸만 표시(빈 대시 열 방지)
      const cols = ck ? [...new Set(s.idxs.map(j => ps[j][ck]).filter(v => v !== undefined))].sort(cmpVal) : null;
      const title = `<h3 class="${si === 0 ? 'mt-2' : 'mt-8'} mb-3 font-mono text-[16px] font-bold text-tx-primary">${esc(s.vals.map(([k, v]) => `${k} = ${v}`).join(' · '))}</h3>`;
      return title + renderGrid({ colKey: ck, cols, rowKeys: rKeys, rows: buildRows(rKeys, s.idxs), subIdx: s.idxs, wide: false, labelW });
    }).join('');
  }

  // 마우스 · 누름 — 문서 전체에서 한 번만 받음
  const paint = el => { const c = D.comps[el.dataset.c], b = +el.dataset.b, h = el.matches(':hover') ? hoverOf(c, b) : -1, i = h >= 0 ? h : b; if (+el.dataset.i !== i) { el.dataset.i = i; el.innerHTML = node(c.vs[i].tr, false, true); } };
  document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('.fl-cell'); if (el) paint(el); });
  document.addEventListener('mouseout', e => { const el = e.target.closest && e.target.closest('.fl-cell'); if (el && !el.contains(e.relatedTarget)) setTimeout(() => paint(el)); });
  document.addEventListener('click', e => {
    const fcd = e.target.closest && e.target.closest('[data-fcd]');
    if (fcd) {
      const cal = fcd.closest('[data-fcal]'), d = +fcd.dataset.fcd, dy = cal.querySelector('.cdy');
      if (cal.dataset.fcal === 'date') { cal.dataset.s = d; dy.innerHTML = fDays(d); cal.querySelector('[data-fia]').textContent = fdStr(d); }
      else {
        let a = +cal.dataset.a || 0, b = +cal.dataset.b || 0;
        if (!a || b) { a = d; b = 0; } else if (d < a) { b = a; a = d; } else { b = d; }
        cal.dataset.a = a || ''; cal.dataset.b = b || '';
        dy.innerHTML = fDays(0, a, b);
        cal.querySelector('[data-fia]').textContent = a ? fdStr(a) : '시작일';
        cal.querySelector('[data-fib]').textContent = b ? fdStr(b) : '종료일';
        cal.querySelector('[data-fia]').classList.toggle('on', !a || !!b);
        cal.querySelector('[data-fib]').classList.toggle('on', !!a && !b);
      }
      return;
    }
    const fcmm = e.target.closest && e.target.closest('[data-fcmm]');
    if (fcmm) { fcmm.closest('[data-fcm]').querySelectorAll('[data-fcmm]').forEach(x => { x.classList.toggle('on', x === fcmm); x.setAttribute('aria-pressed', x === fcmm); }); return; }
    const fpco = e.target.closest && e.target.closest('[data-fpco]');
    if (fpco) { const p = fpco.closest('[data-fpc]'); p.querySelectorAll('[data-fpco]').forEach(x => { x.classList.toggle('on', x === fpco); x.setAttribute('aria-pressed', x === fpco); }); p.querySelector('.dir').hidden = fpco.dataset.fpco !== '5'; return; }
    const ford = e.target.closest && e.target.closest('[data-ford]');
    if (ford) { const nx = { default: 'desc', desc: 'asc', asc: 'default' }[ford.dataset.ford] || 'default'; ford.dataset.ford = nx; ford.style.color = nx === 'default' ? '#707070' : '#0c0c0c'; ford.innerHTML = `<span>제목</span>${FI.ord[nx]}`; return; }
    const ft = e.target.closest && e.target.closest('[data-ft]');
    if (ft) { ft.parentElement.querySelectorAll(`[data-ft="${ft.dataset.ft}"]`).forEach(x => { x.classList.toggle('on', x === ft); x.setAttribute('aria-pressed', x === ft); }); return; }
    const el = e.target.closest && e.target.closest('.fl-cell'); if (!el) return; const c = D.comps[el.dataset.c], j = toggleOf(c, +el.dataset.b); if (j < 0) return; el.dataset.b = j; el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); paint(el);
  });

  // 표 칸보다 넓은 부품(예: nav 1920px · empty-case 1280px)은 잘리지 않도록 칸 너비에 맞춰 축소
  const fitCells = () => document.querySelectorAll('.fl-c > .fl-cell').forEach(el => {
    const box = el.parentElement; if (!box) return;
    el.style.zoom = '';
    const avail = box.clientWidth - 32;
    if (avail > 0 && el.scrollWidth > avail) el.style.zoom = Math.max(avail / el.scrollWidth, 0.35).toFixed(3);
  });

  const EXT = (window.FN_LIVE_EXT = window.FN_LIVE_EXT || {});
  const has = id => !!EXT[id] || id === 'fn-calendar' || id === 'fn-page-count' || id === 'fn-ordering' || id === 'fn-flash' || id === 'fn-lock-content' || id === 'fn-logo' || id === 'fn-current-card' || !!D.comps[id];
  const kinds = id => {
    if (EXT[id]) return EXT[id].kinds || { hover: false, toggle: false };
    if (id === 'fn-calendar' || id === 'fn-page-count' || id === 'fn-ordering') return { hover: false, toggle: true };
    if (id === 'fn-flash' || id === 'fn-lock-content' || id === 'fn-logo' || id === 'fn-current-card') return { hover: false, toggle: false };
    const c = D.comps[id]; return { hover: c.vs.some((_, i) => hoverOf(c, i) >= 0), toggle: c.vs.some((_, i) => toggleOf(c, i) >= 0) };
  };
  // 목록 카드용 대표 모습 하나 — state=default(크기가 여럿이면 md 우선, 없으면 첫 변형)
  const one = id => {
    if (EXT[id]) return EXT[id].one();
    if (id === 'fn-calendar') return renderCalendar('date');
    if (id === 'fn-page-count') return renderPageCount(false);
    if (id === 'fn-ordering') return FI.ord.desc;
    if (id === 'fn-flash') return FI.flash;
    if (id === 'fn-lock-content') return FI.lock;
    if (id === 'fn-logo') return '<img src="assets/fnguide/logos/fn-web-icon.svg" alt="FnGuide 웹 아이콘" width="64" height="64" style="border-radius:14px">';
    if (id === 'fn-current-card') return '<div style="width:360px;border-radius:6px;background:#ffffff;border:1px solid #e8e8e8;padding:20px 24px;font-family:\'Pretendard Variable\',\'돋움\',Dotum,sans-serif;text-align:left"><div style="font-size:14px;font-weight:500;color:#cc0c40">신규발행</div><div style="margin-top:12px;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700;color:#0c0c0c;font-variant-numeric:tabular-nums"><span>24,731억원</span><span style="display:inline-block;width:1px;height:14px;background:#e0e0e0"></span><span>154건</span></div><div style="margin-top:8px;display:flex;align-items:center;gap:10px;font-size:13px;font-variant-numeric:tabular-nums"><span style="color:#8e8e93">발행 예정</span><span style="color:#707070">3,210억원 · 12건</span></div></div>';
    const c = D.comps[id]; let i = c.vs.findIndex(v => /(^|, )state=(default|unselected|unchecked)(,|$)/.test(v.n) && /(^|, )size=md(,|$)/.test(v.n)); if (i < 0) i = c.vs.findIndex(v => /(^|, )state=(default|unselected|unchecked)(,|$)/.test(v.n)); if (i < 0) i = 0; return `<div style="display:inline-block">${node(c.vs[i].tr, false, true)}</div>`;
  };
  const demo = id => (EXT[id] && EXT[id].demo) ? EXT[id].demo() : '';
  const demoNote = id => (EXT[id] && EXT[id].demoNote) ? EXT[id].demoNote : '';
  window.FN_LIVE_UI = { has, matrix, kinds, one, demo, demoNote, fitCells };
})();
