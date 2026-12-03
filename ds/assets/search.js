// 사이트 전체 찾기 — 현재 보고 있는 디자인시스템(와이즈리포트 또는 FnGuide.com) 안에서만 검색(12-02 사용자 결정)
// 부품 · 글쓰기 자료는 찾기 칸을 처음 쓸 때 불러옴(다른 쪽이 느려지지 않게). file:// 로 열어도 됨
(function () {
  const { esc, slug } = WRU;
  const input = document.getElementById('q');
  const form = document.getElementById('gsearch');
  if (!input || !form) return;
  const IS_FN = /^fn-|^fnguide$/.test(document.body.dataset.page || '');
  const PER = 5;

  const panel = document.createElement('div');
  panel.id = 'gs-panel';
  panel.className = 'gs-panel hidden';
  panel.innerHTML = '<div id="gs-list" role="listbox" aria-label="찾기 결과"></div><p class="gs-keys" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> 고르기</span><span><kbd>Enter</kbd> 열기</span><span><kbd>Esc</kbd> 닫기</span></p>';
  form.appendChild(panel);
  const list = panel.firstChild;
  const live = document.createElement('p');
  live.className = 'sr-only'; live.setAttribute('aria-live', 'polite');
  form.appendChild(live);

  // 자료 불러오기
  const load = src => new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = res; document.body.appendChild(s); });
  let ready = null;
  const ensure = () => ready || (ready = (IS_FN ? Promise.all([
    window.FN ? 0 : load('data/fn-tokens.js?v=20261202fo'),
    (window.FN_COMPONENTS ? Promise.resolve() : load('data/fn-components.js?v=20261202fz')).then(() => window.FN_PATTERN_SECTIONS ? 0 : load('data/fn-patterns.js?v=20261202gd')),
    window.FN_WRITING ? 0 : load('data/fn-writing.js?v=20261202fp'),
  ]) : Promise.all([
    (window.WR_COMPONENTS ? Promise.resolve() : load('data/components.js?v=20261202hm')).then(() => window.WR_PATTERNS_READY ? 0 : load('data/patterns.js?v=20261202hk')), // 페이지 부품은 components.js 뒤에
    window.WR_WRITING ? 0 : load('data/writing.js?v=20261202hk'),
  ])).then(build));

  // 찾을 것 목록
  const GROUPS = IS_FN ? [
    ['page', '쪽'], ['base', 'Base Colors'], ['semantic', 'Semantic Colors'], ['text', 'Typography'],
    ['shape', 'Corner Radius · Shadows · Blur · Gradients'], ['comp', 'Components'], ['icon', 'Logos & Icons'], ['writing', 'UX Writing'], ['format', 'Data Formatting'],
  ] : [
    ['page', '쪽'], ['base', 'Base Colors'], ['semantic', 'Semantic Colors'], ['text', 'Typography'],
    ['shape', 'Corner Radius · Shadows · Blur · Gradients'], ['comp', 'Components'], ['icon', 'Logos & Icons'], ['writing', 'UX Writing'], ['format', 'Data Formatting'],
  ];
  const MORE = IS_FN
    ? { comp: q => 'fn-components.html?q=' + encodeURIComponent(q) }
    : { semantic: q => 'color.html?q=' + encodeURIComponent(q), comp: q => 'components.html?q=' + encodeURIComponent(q), icon: q => 'components.html?q=' + encodeURIComponent(q) + '#sec-icon' };
  const PAGES = IS_FN ? [
    ['Overview', 'fnguide.html', 'home 소개 시작 fnguide 디자인시스템 overview'],
    ['Foundations', 'fn-foundations.html', 'foundations overview 기초 개요'],
    ['Design Tokens', 'fn-design-token.html', '디자인 토큰 design token 구성 raw base semantic'],
    ['Base Colors', 'fn-palette.html', '기초 색 palette base 메인 뉴트럴 서브 rose grey 색'],
    ['Semantic Colors', 'fn-color.html', '의미 색 color semantic 토큰 색'],
    ['Typography', 'fn-typography.html', '글자 text font 글꼴 타이포 pretendard'],
    ['Corner Radius', 'fn-radius.html', '모서리 radius 모양 둥글기'],
    ['Shadows', 'fn-shadow.html', '그림자 shadow 모양 효과'],
    ['Blur', 'fn-blur.html', '흐림 블러 blur 배경 흐림 효과'],
    ['Gradients', 'fn-gradient.html', '그라데이션 gradient 모양'],
    ['UX Writing', 'fn-writing.html', '글쓰기 writing 문구 말투 b2b ux writing'],
    ['Data Formatting', 'fn-formatting.html', '숫자 표기 data formatting 금액 비율 단위 날짜 음수 없는 값 정렬 소수'],
    ['Components', 'fn-components.html', 'components 컴포넌트 부품 공통 부품'],
    ['Screen Components', 'fn-patterns.html', 'screen components 화면 부품 페이지 부품 패턴 patterns'],
    ['Screen States', 'fn-states.html', '상태 화면 빈 화면 결과 없음 데이터 없음 로그인 이용권 구독 권한 오류 에러 404 403 500 로딩 empty'],
  ] : [ // 이름 · 순서는 메뉴(app.js NAV)와 같게(12-02 사용자)
    ['Overview', 'index.html', 'home 소개 시작 디자인시스템 overview'],
    ['Design Principles', 'principle.html', 'principle 원칙 핵심 가치 기대 효과 직관적인 맥락 검증된 익숙함 일관성 확장성'],
    ['Changelog', 'changelog.html', 'changelog 변경 기록'],
    ['Foundations', 'foundations.html', 'foundations overview 기초 개요'],
    ['Design Tokens', 'design-token.html', '디자인 토큰 design token 구성 raw base semantic 라이트 다크'],
    ['Base Colors', 'palette.html', '기초 색 palette base 메인 뉴트럴 서브 색'],
    ['Semantic Colors', 'color.html', '의미 색 color semantic 토큰 색'],
    ['Typography', 'typography.html', '글자 text font 글꼴 타이포'],
    ['Corner Radius', 'radius.html', '모서리 radius 모양 둥글기'],
    ['Shadows', 'shadow.html', '그림자 shadow 모양 효과'],
    ['Blur', 'blur.html', '흐림 블러 blur 배경 흐림 효과'],
    ['Gradients', 'gradient.html', '그라데이션 gradient 모양'],
    ['UX Writing', 'writing.html', '글쓰기 writing 문구 말투 ux writing'],
    ['Data Formatting', 'formatting.html', '숫자 표기 data formatting 금액 비율 단위 날짜 음수 없는 값 정렬 소수'],
    ['Components', 'components.html', 'components 컴포넌트 부품 공통 부품'],
    ['Screen Components', 'patterns.html', 'screen components 화면 부품 페이지 부품 패턴 patterns'],
    ['Screen States', 'states.html', '상태 화면 빈 화면 결과 없음 데이터 없음 로그인 구독 플랜 권한 오류 에러 404 403 500 로딩 empty'],
  ];
  // 의미 색 묶음의 한글 이름 — '버튼' '바탕' 으로도 찾게
  const GROUP_KO = IS_FN
    ? { background: '바탕', text: '글자', border: '테두리', divider: '구분선', icon: '아이콘', chip: '칩', chart: '차트' }
    : { background: '바탕', text: '글자', border: '테두리', icon: '아이콘', divider: '구분선', button: '버튼', input: '입력', select: '선택', 'dropdown-list': '펼침 목록', menu: '메뉴', table: '표', chip: '칩', chart: '차트' };
  let items = [];
  function build() {
    const add = (g, name, hint, href, extra = '', sw = null, mono = null) => items.push({ g, name, hint, href, sw, mono, n: name.toLowerCase(), kw: (name + ' ' + extra).toLowerCase() });
    PAGES.forEach(([n, h, k]) => add('page', n, '쪽', h, k));
    if (IS_FN) {
      if (window.FN) {
        FN.semantic.forEach(c => add('semantic', c.name, `${c.light.base || '직접 값'} · ${c.light.hex}`, `fn-color.html#tok-${encodeURIComponent(c.name)}`, `${c.path} ${c.light.base || ''} ${GROUP_KO[c.group] || ''}`, [c.light.hex]));
        FN.base.forEach(c => add('base', c.name, c.light.hex, `fn-palette.html#c-${slug(c.name)}`, c.path, [c.light.hex]));
        FN.text.forEach(t => add('text', t.name, `${t.size}px · ${t.weight}`, `fn-typography.html#ts-${slug(t.name)}`, t.use || ''));
      }
      if (window.FN_RADIUS) FN_RADIUS.forEach(([n, v]) => add('shape', n, v === 999 ? '모서리 · 끝까지 둥글게' : `모서리 · ${v}px`, `fn-radius.html#s-${slug(n)}`, '모서리 radius'));
      if (window.FN_SHADOWS) FN_SHADOWS.forEach(([n, use]) => add('shape', n, '그림자 · ' + use, `fn-shadow.html#s-${slug(n)}`, '그림자 shadow ' + use));
      if (window.FN_BLURS) FN_BLURS.forEach(([n, use]) => add('shape', n, '배경 흐림 · ' + use, `fn-blur.html#s-${slug(n)}`, '흐림 블러 blur ' + use));
      if (window.FN_GRADIENTS) FN_GRADIENTS.forEach(([n, use]) => add('shape', n, '그라데이션 · ' + use, `fn-gradient.html#s-${slug(n)}`, '그라데이션 gradient ' + use));
      if (window.FN_COMPONENTS) FN_COMPONENTS.forEach(c => {
        const title = window.FN_TITLE ? FN_TITLE(c) : c.fn;
        const hint = title !== c.fn ? `${c.fn}${c.note ? ' · ' + c.note : ''}` : (c.note || '');
        add('comp', title, hint, `fn-component.html?name=${encodeURIComponent(c.img)}`, `${c.fn} ${c.note || ''} ${(c.wr || []).join(' ')}`, null, title === c.fn);
      });
      add('icon', 'Icon Library', '아이콘 묶음 11장', 'fn-components.html#sec-icon', '아이콘 icon icons library', null, false);
      if (window.FN_WRITING) {
        FN_WRITING.rules.forEach(r => add('writing', r.title, r.desc, `fn-writing.html#${r.id}`, r.desc));
        (FN_WRITING.format || []).forEach(r => add('format', r.title, r.desc, `fn-formatting.html#${r.id}`, `${r.desc} 숫자 표기`));
        FN_WRITING.fin.forEach(([k, v, d]) => add('writing', `${k} 표기`, `${v}`, 'fn-writing.html#finance', `${v} ${d} 숫자 날짜 단위`));
      }
      return;
    }
    WR.semantic.forEach(c => add('semantic', c.name, `${c.light.base || c.light.hex} · ${c.dark.base || c.dark.hex}`, `color.html?q=${encodeURIComponent(c.name)}#tok-${encodeURIComponent(c.name)}`, c.path + ' ' + (GROUP_KO[c.group] || ''), [c.light.hex, c.dark.hex]));
    WR.base.forEach(c => add('base', c.name, `${c.light.hex} · ${c.dark.hex}`, `palette.html#c-${slug(c.name)}`, c.path, [c.light.hex, c.dark.hex]));
    WR.text.forEach(t => add('text', t.name, `${t.size}px · ${t.weight}`, `typography.html#ts-${slug(t.name)}`));
    WR_RADIUS.forEach(([n, v]) => add('shape', n, v === 999 ? '모서리 · 끝까지 둥글게' : `모서리 · ${v}px`, `radius.html#s-${slug(n)}`, '모서리 radius'));
    WR_SHADOWS.forEach(([n, use]) => add('shape', n, '그림자 · ' + use, `shadow.html#s-${slug(n)}`, '그림자 shadow ' + use));
    (window.WR_BLURS || []).forEach(([n, use, kind]) => add('shape', n, (kind === 'layer' ? '레이어 흐림 · ' : '배경 흐림 · ') + use, `blur.html#s-${slug(n)}`, '흐림 블러 blur ' + use));
    WR_GRADIENTS.forEach(([n, use]) => add('shape', n, '그라데이션 · ' + use, `gradient.html#s-${slug(n)}`, '그라데이션 gradient ' + use));
    if (window.WR_COMPONENTS) WR_COMPONENTS.forEach(c => add('comp', c.name.trim(), c.desc || '', `component.html?name=${encodeURIComponent(WR_SLUG(c.name))}`, `${c.desc || ''} ${(window.WR_COMP_TITLE || {})[c.name] || ''}`));
    if (window.WR_ICONS) WR_ICONS.forEach(([n, cnt]) => { const pl = (window.WR_ICON_PLACE || {})[n], lg = pl === 'app-icon'; add('icon', n, (lg ? '로고 · ' : pl === 'element' ? '요소 · ' : '') + (cnt > 1 ? `종류 ${cnt}개` : '종류 1개'), `components.html?q=${encodeURIComponent(n.toLowerCase())}#sec-${pl || 'icon'}`, lg ? '로고 logo' : '아이콘 icon'); });
    if (window.WR_WRITING) {
      WR_WRITING.rules.forEach(r => add('writing', r.title, r.desc, `writing.html#${r.id}`, r.desc));
      (WR_WRITING.format || []).forEach(r => add('format', r.title, r.desc, `formatting.html#${r.id}`, `${r.desc} 숫자 표기`));
      WR_WRITING.fin.forEach(([k, v, d]) => add('writing', `${k} 표기`, `${v}`, 'writing.html#finance', `${v} ${d} 숫자 날짜 단위`));
    }
  }

  // 점수: 이름이 같음 0 · 이름 앞 1 · 이름 마디 앞 2 · 이름 안 3 · 설명에만 4
  function score(it, q, words) {
    if (!words.every(w => it.kw.includes(w))) return -1;
    if (it.n === q) return 0;
    if (it.n.startsWith(q)) return 1;
    if (new RegExp('[-/ ·]' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(it.n)) return 2;
    if (it.n.includes(q)) return 3;
    return 4;
  }
  const mark = (name, q) => {
    const i = q ? name.toLowerCase().indexOf(q) : -1;
    return i < 0 ? esc(name) : esc(name.slice(0, i)) + '<mark>' + esc(name.slice(i, i + q.length)) + '</mark>' + esc(name.slice(i + q.length));
  };
  const sw = s => s ? `<span class="flex shrink-0 gap-0.5" aria-hidden="true">${s.map(c => `<span class="gs-sw" style="background:${c}"></span>`).join('')}</span>` : '';

  let opts = [], active = -1;
  function render() {
    const raw = input.value.trim(), q = raw.toLowerCase();
    let html = '';
    opts = [];
    const opt = (href, inner) => { const id = 'gs-opt-' + opts.length; opts.push(href); return `<a id="${id}" role="option" aria-selected="false" tabindex="-1" class="gs-opt" href="${esc(href)}">${inner}</a>`; };
    if (!q) {
      html = `<p class="gs-head">쪽으로 가기</p>` + items.filter(i => i.g === 'page').map(i => opt(i.href, `<span class="min-w-0 flex-1 truncate">${esc(i.name)}</span>`)).join('')
        + `<p class="gs-tip">${IS_FN ? '색 · 글자 · 부품 이름이나 한글 설명으로 검색할 수 있습니다. 예: bg-brand, rose, 버튼' : '색 · 글자 · 부품 이름이나 한글 설명으로 찾아요. 예: bg-brand, 버튼, 날짜'}</p>`;
      live.textContent = '';
    } else {
      const words = q.split(/\s+/).filter(Boolean);
      let total = 0;
      for (const [g, label] of GROUPS) {
        const hit = items.filter(i => i.g === g).map(i => [i, score(i, q, words)]).filter(x => x[1] >= 0)
          .sort((a, b) => a[1] - b[1] || (a[1] < 4 ? a[0].n.length - b[0].n.length : 0)).map(x => x[0]); // 설명에만 맞으면 자료 순서(버튼 구역 먼저) 그대로
        if (!hit.length) continue;
        total += hit.length;
        html += `<p class="gs-head" role="presentation">${label}<span class="tabular-nums">${hit.length}</span></p>`;
        html += hit.slice(0, PER).map(i => {
          const isMono = i.mono !== null ? i.mono : !(g === 'page' || g === 'writing' || g === 'format');
          return opt(i.href, `${sw(i.sw)}<span class="min-w-0 flex-1"><span class="block truncate ${isMono ? 'font-mono text-[14px]' : ''} font-semibold">${mark(i.name, q)}</span>${i.hint ? `<span class="block truncate text-[13px] text-tx-tertiary">${mark(i.hint, q)}</span>` : ''}</span>`);
        }).join('');
        if (hit.length > PER) {
          const byName = hit.every(i => i.n.includes(q));          // 도착 쪽 거르기는 이름만 봄
          const groupKey = g === 'semantic' && Object.keys(GROUP_KO).find(k => GROUP_KO[k] === raw);
          const page = items.find(i => i.g === 'page' && i.href === hit[0].href.split(/[?#]/)[0]);
          if (groupKey) html += opt(IS_FN ? 'fn-color.html#g-' + groupKey : 'color.html?g=' + groupKey, `<span class="text-[14px] text-tx-brand">의미 색 '${esc(raw)}' 묶음 ${hit.length}개 보기 →</span>`);
          else if (MORE[g] && byName) html += opt(MORE[g](raw), `<span class="text-[14px] text-tx-brand">${label} ${hit.length}개 모두 보기 →</span>`);
          else if (page) html += opt(page.href, `<span class="text-[14px] text-tx-brand">${esc(page.name)} 쪽에서 보기 →</span>`);
        }
      }
      if (!total) html = IS_FN
        ? `<div class="gs-empty"><p class="font-semibold">‘${esc(raw)}’와 일치하는 항목이 없습니다</p><p class="mt-1 text-[14px] text-tx-secondary">bg · tx · rose처럼 앞부분만 입력하거나 한글 설명(버튼 · 날짜)으로 검색해 보세요.</p></div>`
        : `<div class="gs-empty"><p class="font-semibold">‘${esc(raw)}’와 맞는 이름이 없어요</p><p class="mt-1 text-[14px] text-tx-secondary">bg · tx · btn 처럼 앞부분만 치거나, 한글 설명(버튼 · 날짜)으로 찾아 보세요.</p></div>`;
      live.textContent = IS_FN
        ? (total ? `${total}건을 찾았습니다` : '일치하는 항목이 없습니다')
        : (total ? `${total}개 찾았어요` : '맞는 이름이 없어요');
    }
    list.innerHTML = html;
    setActive(q && opts.length ? 0 : -1);
  }
  function setActive(i) {
    active = i;
    list.querySelectorAll('.gs-opt').forEach((a, k) => { const on = k === i; a.setAttribute('aria-selected', on); a.classList.toggle('is-active', on); if (on) a.scrollIntoView({ block: 'nearest' }); });
    if (i >= 0) input.setAttribute('aria-activedescendant', 'gs-opt-' + i); else input.removeAttribute('aria-activedescendant');
  }
  let req = 0;
  function open() { const my = ++req; ensure().then(() => { if (my !== req || document.activeElement !== input) return; render(); panel.classList.remove('hidden'); input.setAttribute('aria-expanded', 'true'); }); }
  function close() {
    req++;
    panel.classList.add('hidden'); input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant');
  }
  const go = href => {
    close();
    const u = new URL(href, location.href);
    if (u.pathname === location.pathname && u.search === location.search) {
      if (/(color|components)\.html$/.test(u.pathname)) { location.hash = u.hash; location.reload(); return; } // 쪽 안 거르기를 처음으로
      if (u.hash === location.hash) { input.blur(); window.revealHash && window.revealHash(); return; }
    }
    location.href = href;
  };

  input.addEventListener('focus', open);
  input.addEventListener('input', () => { if (ready) { render(); panel.classList.remove('hidden'); input.setAttribute('aria-expanded', 'true'); } else open(); });
  input.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return; // 한글 조합 확정 Enter 는 이동하지 않음
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (panel.classList.contains('hidden')) return open();
      if (!opts.length) return;
      setActive(e.key === 'ArrowDown' ? (active + 1) % opts.length : (active <= 0 ? opts.length - 1 : active - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (active >= 0 && opts[active]) go(opts[active]);
    } else if (e.key === 'Escape') {
      if (!panel.classList.contains('hidden')) { e.stopPropagation(); close(); }
      else if (input.value) input.value = '';
      else { input.blur(); const so = document.getElementById('search-open'); form.classList.remove('is-open'); if (so) { so.setAttribute('aria-expanded', 'false'); if (so.offsetParent) so.focus(); } }
    }
  });
  list.addEventListener('mousedown', e => e.preventDefault()); // 누를 때 칸이 먼저 닫히지 않게
  list.addEventListener('click', e => { const a = e.target.closest('.gs-opt'); if (a) { e.preventDefault(); go(a.getAttribute('href')); } });
  list.addEventListener('mousemove', e => { const a = e.target.closest('.gs-opt'); if (a) { const i = [...list.querySelectorAll('.gs-opt')].indexOf(a); if (i !== active) setActive(i); } });
  document.addEventListener('mousedown', e => { if (!form.contains(e.target) && !e.target.closest('#search-open')) close(); });
  form.addEventListener('focusout', e => { if (!form.contains(e.relatedTarget)) close(); });
  if (document.activeElement === input) open();
})();
