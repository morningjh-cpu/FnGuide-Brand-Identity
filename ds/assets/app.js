// 와이즈리포트 디자인시스템 사이트 — 공통 틀(머리·왼쪽 메뉴·목차)과 도우미
window.DS_V = '20261209b';
// 12-07 사용자: 와이즈리포트 의미 색은 공통 색(바탕 · 글자 · 테두리 · 아이콘 · 구분선)만 보임. 부품 전용 색(버튼 · 칩 · 차트 …)은 부품 쪽에서만
if (window.WR && WR.semantic) WR.common = WR.semantic.filter(c => ['background', 'text', 'border', 'icon', 'divider'].includes(c.group));
window.DS_UPDATED = '2026-12-04'; // 사이트를 고친 날(S-19). 쪽 아래에 피그마에서 뽑은 날과 나눠 보임 // 자료·도구 판 번호 한 곳(S-23). 고치면 쪽 <script ?v=> 도 scripts 로 같이
(function () {
  // 위 메뉴 = 구역. 왼쪽 메뉴는 지금 구역 것만 보여 줌(SEED 처럼, 2026-11-30)
  // 서비스 고르기(12-02 사용자): 위 메뉴 첫 칸을 펼침 목록으로 — WiseReport · FnGuide.com(시험, 준비 중 쪽)
  const SERVICES = [
    { key: 'start', label: 'WiseReport', href: 'wisereport.html' },
    { key: 'fnguide', label: 'FnGuide.com', href: 'fnguide.html' },
  ];
  // FnGuide.com 도 위 메뉴 구조는 같게(12-02 사용자). 시험이라 구역마다 fnguide.html?sec= 준비 중 쪽
  const FN_SEC = ['foundations', 'components', 'patterns'];
  // 12-02 phase-7: Foundations · Components · Screen Components 모두 실제 쪽(fn-*.html)
  const FN_FOUND = ['fn-foundations', 'fn-design-token', 'fn-palette', 'fn-color', 'fn-typography', 'fn-radius', 'fn-shadow', 'fn-blur', 'fn-gradient', 'fn-writing', 'fn-formatting'];
  const TOP_FN = [{ key: 'fnguide', label: 'FnGuide.com', href: 'fnguide.html', ids: ['fn-principle', 'fn-changelog'] }].concat(FN_SEC.map(k => ({ key: 'fn-' + k, label: { foundations: 'Foundations', components: 'Components', patterns: 'Screen Components' }[k], href: k === 'foundations' ? 'fn-foundations.html' : k === 'components' ? 'fn-components.html' : 'fn-patterns.html', ids: k === 'foundations' ? FN_FOUND : k === 'components' ? ['fn-components', 'fn-component'] : ['fn-patterns', 'fn-states'] })));
  // 위 메뉴(머리 · 좁은 화면 구역 칸)만 한글, 옆 메뉴 제목 · 본문은 영어 그대로(12-03 사용자)
  const KO = { 'Foundations': '파운데이션', 'Components': '컴포넌트', 'Screen Components': '스크린 컴포넌트' };
  const ko = t => KO[t.label] || t.label;
  const TOP = [
    { key: 'start', label: 'WiseReport', href: 'wisereport.html', ids: ['home', 'principle', 'changelog'] },
    { key: 'foundations', label: 'Foundations', href: 'foundations.html', ids: ['foundations', 'design-token', 'color', 'palette', 'typography', 'radius', 'shadow', 'blur', 'gradient', 'writing', 'naming', 'formatting'] },
    { key: 'components', label: 'Components', href: 'components.html', ids: ['components', 'component'] },
    // 페이지별 부품(SEED 의 Patterns 처럼 위 메뉴를 따로, 2026-12-01 사용자). 상세는 component.html 을 같이 쓰고, 묶음 tier 로 구역을 정함
    { key: 'patterns', label: 'Screen Components', href: 'patterns.html', ids: ['patterns', 'states'] },
  ];
  const NAV = {
    fnguide: [{ items: [{ id: 'fnguide', label: 'Overview', href: 'fnguide.html' }, { id: 'fn-principle', label: 'Design Principles', href: 'fn-principle.html' }, { id: 'fn-changelog', label: 'Changelog', href: 'fn-changelog.html' }] }], // S-17: FnGuide.com 도 바뀐 기록
    'fn-foundations': [{ items: [
      { id: 'fn-foundations', label: 'Overview', href: 'fn-foundations.html' },
      { id: 'fn-design-token', label: 'Design Tokens', href: 'fn-design-token.html' },
      { id: 'fn-palette', label: 'Base Colors', href: 'fn-palette.html' },
      { id: 'fn-color', label: 'Semantic Colors', href: 'fn-color.html' },
      { id: 'fn-typography', label: 'Typography', href: 'fn-typography.html' },
      { id: 'fn-radius', label: 'Corner Radius', href: 'fn-radius.html' },
      { id: 'fn-shadow', label: 'Shadows', href: 'fn-shadow.html' },
      { id: 'fn-blur', label: 'Blur', href: 'fn-blur.html' },
      { id: 'fn-gradient', label: 'Gradients', href: 'fn-gradient.html' },
      { id: 'fn-writing', label: 'UX Writing', href: 'fn-writing.html' },
      { id: 'fn-formatting', label: 'Data Formatting', href: 'fn-formatting.html' },
    ] }],
    // 와이즈리포트 Components 메뉴와 같은 짜임: 묶음 제목 아래 부품 이름, 아이콘은 한 줄, Component Parts 는 선으로 나눔 (12-02 사용자)
    'fn-components': (window.FN_COMP_SECTIONS || []).reduce((out, [id, name]) => {
      if (id === 'icon') { out[out.length - 1].items.push({ label: 'Icon Library', href: 'fn-components.html#sec-icon', count: 11 }); return out; } // 와이즈처럼 앞 묶음에 붙임(joinPrev)
      const items = (window.FN_COMPONENTS || []).filter(c => c.tier !== 'pattern' && c.s === id && !(window.FN_HIDDEN_PART ? FN_HIDDEN_PART(c) : c.into)).map(c => ({ comp: c.img, label: window.FN_TITLE ? FN_TITLE(c) : c.fn, mono: !(window.FN_COMP_TITLE || {})[c.fn], href: 'fn-component.html?name=' + encodeURIComponent(c.img) }));
      if (items.length) out.push({ group: name, sep: id === 'element', items });
      return out;
    }, [{ items: [{ id: 'fn-components', label: 'Overview', href: 'fn-components.html' }] }]),
    // FnGuide.com Screen Components 메뉴 — 와이즈리포트 patterns 메뉴와 같은 짜임(페이지 묶음 제목 없이 한 줄씩, Screen Component Parts 만 구분선)
    'fn-patterns': (function () {
      const out = [{ items: [{ id: 'fn-patterns', label: 'Overview', href: 'fn-patterns.html' }, { id: 'fn-states', label: 'Screen States', href: 'fn-states.html' }] }];
      const S = window.FN_PATTERN_SECTIONS || [], C = window.FN_COMPONENTS || [];
      for (const s of S) {
        const items = C.filter(c => c.tier === 'pattern' && c.s === s.id && !(window.FN_HIDDEN_PART ? FN_HIDDEN_PART(c) : c.into)).map(c => ({ comp: c.img, label: window.FN_TITLE ? FN_TITLE(c) : c.fn, mono: !(window.FN_COMP_TITLE || {})[c.fn], href: 'fn-component.html?name=' + encodeURIComponent(c.img) }));
        if (!items.length) continue;
        if (s.id === 'p-element') out.push({ group: s.name, sep: true, items }); else out[0].items.push(...items);
      }
      return out;
    })(),
    start: [{ items: [
      { id: 'home', label: 'Overview', href: 'wisereport.html' }, // 옛 이름 「소개」 — 다른 구역 Overview 와 맞춤(사용자, 2026-12-01)
      { id: 'principle', label: 'Design Principles', href: 'principle.html' }, // 디자인 시스템 원칙(2026-12-01, 쏘카프레임 참고). 12-02 사용자: Overview 다음으로
      { id: 'changelog', label: 'Changelog', href: 'changelog.html' },
    ] }],
    foundations: [{ items: [
      { id: 'foundations', label: 'Overview', href: 'foundations.html' },
      { id: 'design-token', label: 'Design Tokens', href: 'design-token.html' },
      { id: 'palette', label: 'Base Colors', href: 'palette.html' },
      { id: 'color', label: 'Semantic Colors', href: 'color.html' },
      { id: 'typography', label: 'Typography', href: 'typography.html' },
      { id: 'radius', label: 'Corner Radius', href: 'radius.html' },
      { id: 'shadow', label: 'Shadows', href: 'shadow.html' },
      { id: 'blur', label: 'Blur', href: 'blur.html' },
      { id: 'gradient', label: 'Gradients', href: 'gradient.html' },
      { id: 'writing', label: 'UX Writing', href: 'writing.html' },
      { id: 'naming', label: 'Naming Convention', href: 'naming.html' }, // 새로 만드는 서비스용 이름 규칙(2026-12-09 사용자: UX Writing 밑에, plan/phase-9/04)
      { id: 'formatting', label: 'Data Formatting', href: 'formatting.html' }, // 금융 숫자 · 날짜 · 단위 표기(2026-12-01, 세 AI 브레인스토밍 최종안 1-1)
    ] }],
    // Components = Overview + 묶음 제목 아래 부품 이름(data/components.js 에서 만듦). 아이콘·로고는 한 줄로
    components: (function () {
      const out = [{ items: [{ id: 'components', label: 'Overview', href: 'components.html' }] }];
      const S = window.WR_COMP_SECTIONS, C = window.WR_COMPONENTS, slug = window.WR_SLUG;
      if (!S || !C || !slug) return out;
      for (const s of S) {
        if (s.tier === 'pattern') continue;
        if (s.id === 'icon') { const it = { label: 'Icon Library', count: (window.WR_ICON_ONLY || []).length, href: `components.html#sec-${s.id}` }; if (s.joinPrev && out.length > 1) out[out.length - 1].items.push(it); else out.push({ group: s.name, items: [it] }); continue; }
        out.push({ group: s.name, sep: s.id === 'element', items: C.filter(c => c.s === s.id && !(window.WR_SHOWN_IN_PARENT && WR_SHOWN_IN_PARENT(c))).map(c => ({ comp: slug(c.name), label: c.title || (window.WR_COMP_TITLE || {})[c.name] || c.name, mono: !(c.title || (window.WR_COMP_TITLE || {})[c.name]), href: `component.html?name=${encodeURIComponent(slug(c.name))}` }))
          .concat((window.WR_ICONS_IN ? WR_ICONS_IN(s.id) : []).map(([n]) => ({ label: (window.WR_COMP_TITLE || {})[n] || n, mono: !(window.WR_COMP_TITLE || {})[n], href: `components.html#logo-${slug(n)}` }))) });
      }
      return out;
    })(),
    // Patterns = Overview + 페이지 묶음 아래 부품 이름(data/patterns.js 가 tier: 'pattern' 묶음을 더함). 아직 부품이 없는 묶음은 안 보임
    patterns: (function () {
      const out = [{ items: [{ id: 'patterns', label: 'Overview', href: 'patterns.html' }, { id: 'states', label: 'Screen States', href: 'states.html' }] }]; // Screen States: 상태 화면 가이드(12-01, 최종안 2-1)
      const S = window.WR_COMP_SECTIONS, C = window.WR_COMPONENTS, slug = window.WR_SLUG;
      if (!S || !C || !slug) return out;
      for (const s of S.filter(x => x.tier === 'pattern')) {
        const items = C.filter(c => c.s === s.id && !(window.WR_SHOWN_IN_PARENT && WR_SHOWN_IN_PARENT(c))).map(c => ({ comp: slug(c.name), label: c.title || c.name, mono: !c.title, href: `component.html?name=${encodeURIComponent(slug(c.name))}` }));
        if (!items.length) continue;
        if (s.id === 'p-element') out.push({ group: s.name, sep: true, items }); else out[0].items.push(...items); // 사용자(12-01, 메뉴명 v4): 페이지 묶음 제목은 걷어 내고 한 줄씩
      }
      return out;
    })(),
  };

  // 비슷한 부품 비교표(data/components.js 의 WR_COMPARE) — 부품 목록 묶음 첫머리 · 부품 상세 「비슷한 부품」이 같이 씀 (2026-12-01, 최종안 2-2)
  window.WR_CMP_TABLE = (secId, cur) => {
    const C = window.WR_COMPONENTS || [];
    const hit = (r, n) => !!n && (r[0] === n || (C.find(x => x.name === r[0]) || {}).into === n); // 사이트에서 묶은 부품(tag-basic → tag)은 묶음 쪽에서도 보이게
    const g = (window.WR_COMPARE || []).find(x => cur ? x.rows.some(r => hit(r, cur)) : x.sec === secId);
    if (!g) return '';
    const e = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const name = n => { const lbl = (window.WR_COMP_TITLE || {})[n]; return `<a class="font-mono text-[14px] font-semibold ${n === cur ? 'text-tx-primary' : 'text-tx-brand hover:underline'}" href="component.html?name=${encodeURIComponent(window.WR_SLUG(n))}" ${n === cur ? 'aria-current="true"' : ''}>${e(n)}</a>${lbl ? `<span class="block text-[13px] text-tx-tertiary">${e(lbl)}</span>` : ''}`; };
    return `<div class="mt-4 rounded-xl border border-bd-light">
      <p class="flex gap-2 border-b border-bd-light px-4 py-3 text-[15px]"><i data-lucide="split" class="mt-0.5 h-4 w-4 shrink-0 text-ic-brand"></i><span><span class="font-semibold">비슷한 부품 고르기</span> <span class="text-tx-secondary">${e(g.q)}</span></span></p>
      <div class="hidden gap-4 px-4 pt-3 text-[13px] font-semibold text-tx-tertiary lg:grid lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,1fr)_180px]"><span>부품</span><span>이럴 때</span><span>이럴 땐 말고</span><span>화면 예</span></div>
      ${g.rows.map(([n, yes, no, ex]) => `<div class="grid gap-1 border-t border-bd-subtle px-4 py-3 lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,1fr)_180px] lg:gap-4 ${hit([n], cur) ? 'bg-bg-area' : ''}">
        <div>${name(n)}</div><p class="text-[15px]">${e(yes)}</p><p class="text-[15px] text-tx-secondary"><span class="lg:hidden">말고: </span>${e(no)}</p><p class="text-[14px] text-tx-tertiary">${e(ex)}</p></div>`).join('')}
      ${g.more ? `<p class="border-t border-bd-light px-4 py-3 text-[14px]"><a class="font-semibold text-tx-brand hover:underline" href="${g.more[0]}">${e(g.more[1])}</a></p>` : ''}
    </div>`;
  };
  const page = document.body.dataset.page;
  // 상세 쪽(component.html · fn-component.html)은 부품이 속한 묶음의 tier 로 위 메뉴를 정함
  const compTier = (() => {
    if (page === 'component' && window.WR_COMPONENTS) {
      const n = (new URLSearchParams(location.search).get('name') || '').toLowerCase();
      const c = WR_COMPONENTS.find(x => WR_SLUG(x.name) === n);
      const sec = c && (window.WR_COMP_SECTIONS || []).find(x => x.id === c.s);
      return sec && sec.tier === 'pattern' ? 'patterns' : null;
    }
    if (page === 'fn-component' && window.FN_COMPONENTS) {
      const n = (new URLSearchParams(location.search).get('name') || '').toLowerCase();
      const c = FN_COMPONENTS.find(x => x.img === n);
      return c && c.tier === 'pattern' ? 'fn-patterns' : null;
    }
    return null;
  })();
  const FSEC = page === 'fnguide' ? (new URLSearchParams(location.search).get('sec') || '') : '';
  const FN = page === 'fnguide' || page === 'fn-principle' || page === 'fn-changelog' || page === 'fn-components' || page === 'fn-component' || page === 'fn-patterns' || page === 'fn-states' || FN_FOUND.includes(page);
  if (FN) document.documentElement.dataset.service = 'fn';
  const isTop = t => page === 'fnguide' ? t.key === (FSEC ? 'fn-' + FSEC : 'fnguide') : compTier ? t.key === compTier : t.ids.includes(page);
  const MENU = FN ? TOP_FN : TOP, svc = SERVICES.find(x => x.key === (FN ? 'fnguide' : 'start'));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 머리
  const hd = document.getElementById('app-header');
  hd.outerHTML = `
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bg-primary focus:px-4 focus:py-2 focus:shadow-modal">본문 바로가기</a>
  <header id="app-header" class="sticky top-0 z-40 bg-bg-primary transition-shadow duration-300">
    <div class="mx-auto flex h-16 max-w-page items-center gap-4 px-4 md:gap-8 md:pl-[0.8rem] md:pr-6">
      <button id="menu-open" class="icon-btn -ml-2 lg:hidden" aria-label="메뉴 열기" aria-controls="app-side" aria-expanded="false"><i data-lucide="menu" class="h-5 w-5"></i></button>
      <!-- 넓은 화면: 위 메뉴 첫 글자를 본문 시작선에 맞춤 = 옆 메뉴 240 + 본문 여백 48 − 머리 왼쪽 여백 12.8(0.8rem) − 사이 32 (2026-12-01 · 12-03 사용자) -->
      <a href="index.html" class="flex shrink-0 items-center gap-2 lg:w-[243.2px]" aria-label="FnGuide 디자인시스템 처음으로">
        <span class="text-[22px] font-normal leading-none tracking-tight lg:text-[30px]"><span class="text-tx-brand">Design</span> <span class="logo-sys">System</span></span>
      </a>
      <span class="hd-svc-name -ml-2 whitespace-nowrap text-[14px] font-semibold text-tx-secondary lg:hidden">${svc.label}</span>
      <nav class="hidden items-center gap-[34px] lg:flex" aria-label="주 메뉴">
        <div class="relative">
          <button type="button" id="svc-btn" class="hd-svc inline-flex items-center gap-1" data-svc="${FN ? 'fn' : 'wr'}" aria-haspopup="true" aria-expanded="false" aria-controls="svc-menu" ${isTop(MENU[0]) ? 'aria-current="page"' : ''}>${svc.label}<i data-lucide="chevron-down" class="h-4 w-4"></i></button>
          <div id="svc-menu" class="absolute left-0 top-full z-50 mt-2 hidden w-56 border border-bd-light bg-bg-primary p-1.5 shadow-modal" role="menu" aria-label="서비스 고르기">
            <p class="px-3 pb-1 pt-2 text-[13px] text-tx-tertiary">서비스</p>
            ${SERVICES.map(x => `<a role="menuitem" href="${x.href}" class="flex items-center justify-between gap-2 px-3 py-2 text-[17px] font-normal hover:bg-bg-secondary ${x === svc ? (FN ? 'svc-active-fn' : 'text-tx-brand') : 'text-tx-primary'}" ${x === svc ? 'aria-current="true"' : ''}><span>${x.label}</span>${x === svc ? '<i data-lucide="check" class="h-4 w-4"></i>' : x.soon ? '<span class="badge-soon">준비 중</span>' : ''}</a>`).join('')}
          </div>
        </div>
        ${MENU.slice(1).map(t => `<a class="hd-link" href="${t.href}" ${isTop(t) ? 'aria-current="page"' : ''}>${ko(t)}</a>`).join('')}
      </nav>
      <div class="ml-auto flex items-center gap-2">
        <a href="../index.html" class="hd-bim mr-2 hidden items-center gap-1 whitespace-nowrap px-1 text-[15px] font-semibold text-[#B9023D] underline-offset-4 hover:underline xl:inline-flex" title="FnGuide Brand Identity">FnGuide Brand Identity<i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></a>
        <button id="search-open" class="icon-btn sm:hidden" aria-label="찾기 열기" aria-controls="gsearch" aria-expanded="false"><i data-lucide="search" class="h-[18px] w-[18px]"></i></button>
        <form id="gsearch" class="search-box relative hidden h-9 w-56 items-center gap-2 bg-bg-secondary px-3 text-tx-tertiary sm:flex" role="search">
          <i data-lucide="search" class="h-4 w-4 shrink-0"></i>
          <input id="q" name="q" class="w-full bg-transparent text-[15px] text-tx-primary outline-none placeholder:text-tx-tertiary" placeholder="색 · 글자 · 부품 찾기" aria-label="사이트 전체에서 찾기" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="gs-list" aria-autocomplete="list">
          <kbd class="hidden border border-bd-default px-1.5 text-[12px] text-tx-tertiary md:inline">/</kbd>
        </form>
      </div>
    </div>
  </header>`;

  // 왼쪽 메뉴
  const side = document.getElementById('app-side');
  side.className = 'fixed inset-y-0 left-0 z-50 w-72 -translate-x-full overflow-y-auto bg-bg-side px-3 pb-12 pt-4 transition-transform lg:sticky lg:mt-[29px] lg:top-[93px] lg:z-30 lg:h-[calc(100vh-93px)] lg:w-60 lg:shrink-0 lg:translate-x-0 lg:pt-0';
  side.setAttribute('aria-label', '쪽 목록');
  // BIM: 굴렸을 때만 머리 아래 그림자
  { const h = document.getElementById('app-header'); const lift = () => h && h.classList.toggle('is-lift', scrollY > 4); addEventListener('scroll', lift, { passive: true }); lift(); }
  // 12-07 사용자: BIM 으로 갈 때 지금 머리 글자를 적어 둠 → BIM 이 이 모습에서 자기 머리로 바꿈(BIM app.js hdrArrive, 첫 화면 index.html 도 같음)
  document.querySelector('.hd-bim')?.addEventListener('click', e => {
    const nav = document.querySelector('#app-header nav[aria-label="주 메뉴"]');
    const menu = nav ? [nav.querySelector('#svc-btn'), ...nav.querySelectorAll('.hd-link')].filter(Boolean).map(a => a.textContent.trim()) : [];
    try { sessionStorage.setItem('hdrFrom', JSON.stringify({ site: 'ds', word: 'Design System', menu, link: 'FnGuide Brand Identity', extRight: document.documentElement.clientWidth - e.currentTarget.getBoundingClientRect().right })); } catch (e) {}
  });
  // 12-07 사용자: 첫 화면 ↔ 이 쪽 머리 바뀜(같은 것은 이어 움직이기, assets/hdr-move.js). 로고 「Design System」을 누르면 첫 화면으로 가며 적어 둠
  if (window.HdrMove) {
    const HERE = FN ? 'fn' : 'wr';
    const hdrParts = () => {
      const h = document.getElementById('app-header');
      return [{ key: 'word', el: h.querySelector('a[href="index.html"] > span') }, { key: 'svc-' + HERE, el: document.getElementById('svc-btn') }]
        .concat([...h.querySelectorAll('.hd-link')].map(a => ({ key: 'l-' + a.textContent.trim(), el: a })))
        .concat([{ key: 'ext', el: h.querySelector('.hd-bim') }, { key: 'search', el: document.getElementById('gsearch') }]);
    };
    document.querySelector('#app-header a[href="index.html"]')?.addEventListener('click', () => HdrMove.save(HERE, 'home', hdrParts()));
    if (HdrMove.pending(HERE)) document.documentElement.classList.add('hdr-wait'), document.getElementById('app-header').style.visibility = 'hidden'; // 움직임 준비 전까지 머리를 숨김(끝 모습이 잠깐 보였다 사라지지 않게)
    document.addEventListener('DOMContentLoaded', () => { window.icons && icons(); HdrMove.arrive(HERE, hdrParts()); document.getElementById('app-header').style.visibility = ''; }); // 아이콘(화살표)을 먼저 그린 뒤 잼(두 번 불러도 괜찮음)
  }
  const cur = MENU.find(isTop) || MENU[0];
  const curComp = (page === 'component' || page === 'fn-component') ? ((n => page === 'fn-component' && n === 'button' ? 'button-fill' : n)(new URLSearchParams(location.search).get('name'))) : null;
  // S-03: 메뉴에 없는 하위 부품(묶음 · 요소) 쪽이면 그 부품이 보이는 묶음 줄을 지금 위치로
  const curHost = (() => {
    if (!curComp) return null;
    if (page === 'component' && window.WR_COMPONENTS) {
      let c = WR_COMPONENTS.find(x => WR_SLUG(x.name) === curComp);
      for (let i = 0; c && i < 4 && WR_SHOWN_IN_PARENT(c); i++) { const h = c.into || (c.in || []).find(n => WR_COMPONENTS.some(x => x.name === n)); c = WR_COMPONENTS.find(x => x.name === h); }
      return c ? WR_SLUG(c.name) : null;
    }
    if (page === 'fn-component' && window.FN_COMPONENTS) {
      let c = FN_COMPONENTS.find(x => x.img === curComp);
      for (let i = 0; c && i < 4 && (c.into || (c.in && c.in.length)); i++) { const h = c.into || c.in[0]; c = FN_COMPONENTS.find(x => x.img === h); }
      return c ? c.img : null;
    }
    return null;
  })();
  const isCur = i => (i.id && i.id === page) || (i.comp && (i.comp === curComp || i.comp === curHost));
  side.innerHTML = `<div class="flex items-center justify-between px-3 lg:hidden"><span class="font-semibold">메뉴</span><button id="menu-close" class="icon-btn" aria-label="메뉴 닫기"><i data-lucide="x" class="h-5 w-5"></i></button></div>` +
    // 좁은 화면엔 위 메뉴가 숨으므로 구역 바꾸기를 메뉴 맨 위에
    `<nav class="mt-3 flex flex-wrap gap-1 px-3 lg:hidden [&>a]:whitespace-nowrap" aria-label="서비스">${SERVICES.map(x => `<a class="side-tab" href="${x.href}" ${x === svc ? 'aria-current="true"' : ''}>${x.label}</a>`).join('')}</nav>` +
    (MENU.length > 1 ? `<nav class="mt-2 flex flex-wrap gap-1 px-3 lg:hidden [&>a]:whitespace-nowrap" aria-label="구역">${MENU.slice(1).map(t => `<a class="side-tab" href="${t.href}" ${t === cur ? 'aria-current="true"' : ''}>${ko(t)}</a>`).join('')}</nav>` : '') +
    `<div class="side-title">${cur.label}</div>` +
    NAV[cur.key].map(g => (g.group ? `<div class="side-group${g.sep ? ' mt-8 border-t border-bd-light pt-6' : ''}">${g.group}</div>` : '') + g.items.map(i =>
      `<a class="side-link${i.mono ? ' side-comp' : ''}" href="${i.href}" ${isCur(i) ? 'aria-current="page"' : ''}><span class="truncate">${esc(i.label)}</span>${i.count ? `<span class="text-[13px] tabular-nums text-tx-tertiary">${i.count}</span>` : ''}</a>`).join('')).join('');
  // 서비스 펼침 목록 — 누르면 열고, 바깥을 누르거나 Esc 면 닫음
  const svcBtn = document.getElementById('svc-btn'), svcMenu = document.getElementById('svc-menu');
  const setSvc = o => { svcMenu.classList.toggle('hidden', !o); svcBtn.setAttribute('aria-expanded', o); if (o) svcMenu.querySelector('a').focus(); };
  svcBtn.addEventListener('click', e => { e.stopPropagation(); setSvc(svcMenu.classList.contains('hidden')); });
  document.addEventListener('click', e => { if (!e.target.closest('#svc-menu')) setSvc(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !svcMenu.classList.contains('hidden')) { setSvc(false); svcBtn.focus(); } });
  // 부품이 많아 지금 쪽이 메뉴 아래로 숨으면 보이게 굴림
  const curLink = side.querySelector('[aria-current="page"]');
  if (curLink && curLink.offsetTop > side.clientHeight - 80) side.scrollTop = curLink.offsetTop - side.clientHeight / 3;
  // 같은 쪽 안 자리로 가는 하위 메뉴를 누르면 좁은 화면 메뉴는 닫음(쪽이 다시 안 열려서)
  side.addEventListener('click', e => { if (e.target.closest('a[href*="#"]') && menuOpen) setMenu(false, false); });
  const dim = document.createElement('div');
  dim.className = 'fixed inset-0 z-40 hidden bg-bg-dim lg:hidden';
  document.body.appendChild(dim);
  const openBtn = () => document.getElementById('menu-open');
  const narrow = window.matchMedia('(max-width: 1023.98px)');
  let menuOpen = false;
  // 좁은 화면에서 닫힌 메뉴는 Tab 으로 못 들어가게(inert), 넓은 화면에선 늘 쓸 수 있게
  function setMenu(open, refocus = true) {
    menuOpen = open;
    side.classList.toggle('-translate-x-full', !open);
    dim.classList.toggle('hidden', !open);
    openBtn().setAttribute('aria-expanded', open);
    side.inert = narrow.matches && !open;
    if (open) side.querySelector('a, button').focus();
    else if (refocus && narrow.matches) openBtn().focus();
  }
  const syncInert = () => { if (!narrow.matches && menuOpen) setMenu(false, false); side.inert = narrow.matches && !menuOpen; };
  syncInert();
  if (narrow.addEventListener) narrow.addEventListener('change', syncInert); else narrow.addListener(syncInert);
  side.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !menuOpen) return;
    const f = [...side.querySelectorAll('a, button')], first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener('click', e => {
    if (e.target.closest('#menu-open')) setMenu(true);
    if (e.target.closest('#menu-close') || e.target === dim) setMenu(false);
    const so = e.target.closest('#search-open');
    if (so) {
      // 머리 아래에 찾기 칸을 펼침
      const open = document.getElementById('gsearch').classList.toggle('is-open');
      so.setAttribute('aria-expanded', open);
      if (open) document.getElementById('q').focus();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menuOpen) setMenu(false);
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { const q = document.getElementById('q'); if (!q) return; e.preventDefault(); if (!q.offsetParent) document.getElementById('search-open').click(); else q.focus(); }
  });

  // 사이트 전체 찾기(머리) — 동작은 assets/search.js. 쪽 안 거르기 칸(#q-page)과는 따로
  document.getElementById('gsearch').addEventListener('submit', e => e.preventDefault());
  const ss = document.createElement('script'); ss.src = 'assets/search.js?v=' + window.DS_V; document.body.appendChild(ss);

  // 쪽 아래
  const main = document.getElementById('main');
  main.insertAdjacentHTML('beforeend', `<footer class="mx-auto mt-24 flex max-w-content flex-wrap justify-between gap-2 border-t border-bd-light pt-6 text-[14px] text-tx-tertiary">
    <span class="flex flex-wrap gap-x-4"><span class="font-semibold text-tx-secondary">${FN ? 'FnGuide.com 디자인시스템' : '와이즈리포트 디자인시스템'}</span><span>figma <span class="tabular-nums">${esc(FN && window.FN_META ? FN_META.asof : WR_META.asof)}</span> · site update <span class="tabular-nums">${window.DS_UPDATED}</span></span></span><a href="../index.html" class="inline-flex items-center gap-1 font-semibold text-tx-secondary transition-colors hover:text-[#B9023D]" title="FnGuide Brand Identity">FnGuide Brand Identity<i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></a></footer>`);

  // 주소 #이름 → 그 자리로 옮겨 가 잠깐 강조
  let revealed = false;
  window.revealHash = function () {
    if (!location.hash) return;
    let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    const el = document.getElementById(id);
    if (!el || id === 'main') return;  // 본문 바로가기는 브라우저 기본 이동
    revealed = true;
    for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    el.scrollIntoView({ block: el.tagName === 'H2' ? 'start' : 'center' });
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });  // 키보드 · 화면 읽기 프로그램도 이 자리에서 이어 가게
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  };
  window.addEventListener('hashchange', () => window.revealHash());

  // 오른쪽 목차는 없앰(2026-11-30, 사용자: 본문을 넓게). 쪽 스크립트가 부르므로 함수는 남기고 # 자리 찾기만 함
  window.buildToc = function () { if (!revealed) window.revealHash(); };

  // 도우미
  window.WRU = {
    esc,
    slug: name => String(name).trim().replace(/[\/\s]+/g, '-').replace(/[^\w-]/g, '').replace(/-+$/, '').toLowerCase(),
    swatch(hex, size = 'h-10 w-10', label = '') {
      const a = hex.length > 7;
      return `<span class="swatch ${size} ${a ? 'checker' : ''}" role="img" aria-label="${esc(label || hex)}"><span style="background:${hex}"></span></span>`;
    },
    // 대비(WCAG). 투명색은 바탕에 겹쳐 계산
    contrast(fg, bg) {
      const p = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)).concat(h.length > 6 ? parseInt(h.substr(6, 2), 16) / 255 : 1); };
      const [r1, g1, b1, a] = p(fg), [r2, g2, b2] = p(bg);
      const mix = (c1, c2) => c1 * a + c2 * (1 - a);
      const lum = (r, g, b) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const L1 = lum(mix(r1, r2), mix(g1, g2), mix(b1, b2)), L2 = lum(r2, g2, b2);
      return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    },
    debounce(fn, ms = 120) { let t; const d = (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; d.cancel = () => clearTimeout(t); return d; },
  };

  // 카드 미리보기 맞춤(S-15): 높이는 다 보이게(최소 0.3배), 넓은 부품은 0.55배 아래로 줄이지 않고 왼쪽부터 잘라 보임, 아주 작은 부품은 1.5배까지 키움
  window.DS_FIT = (box, el) => {
    const kh = (box.clientHeight - 24) / el.scrollHeight, kw = (box.clientWidth - 24) / el.scrollWidth;
    let k = Math.min(kh, Math.max(kw, .55));
    if (k >= 1) k = Math.min(1.5, kh, kw, el.scrollWidth < 120 && el.scrollHeight < 48 ? 1.5 : 1);
    if (Math.abs(k - 1) > .01) el.style.zoom = Math.max(k, .3).toFixed(3);
    box.style.justifyContent = kw < .55 ? 'flex-start' : '';
  };
  window.icons = () => window.lucide && lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });
  document.addEventListener('DOMContentLoaded', () => { buildToc(); icons(); });
})();

// 라이트만(12-04 사용자: 다크 단추 없앰). 각 쪽 <head> 에서 data-theme="light" 로 고정

// 복사
function copyText(text) {
  const isFn = document.documentElement.dataset.service === 'fn';
  const done = () => showToast(isFn ? `${text} 복사되었습니다` : `${text} 복사했어요`);
  const fail = () => showToast(isFn ? '복사하지 못했습니다. 이름을 직접 선택해 복사해 주세요.' : '복사하지 못했어요. 이름을 직접 골라 복사해 주세요.');
  const fallback = () => (fallbackCopy(text) ? done() : fail());
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove(); return ok;
}
let toastTimer;
function showToast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-copy]'); if (b) copyText(b.dataset.copy); });
