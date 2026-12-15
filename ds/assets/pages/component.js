// 공통 부품 상세 쪽 — component.html?name=<slug>
(function () {
  const { esc, swatch } = WRU;
  const SLUG = WR_SLUG;
  const secOf = Object.fromEntries(WR_COMP_SECTIONS.map(s => [s.id, s]));
  const slug = (new URLSearchParams(location.search).get('name') || '').toLowerCase();
  const i = WR_COMPONENTS.findIndex(c => SLUG(c.name) === slug);
  const el = document.getElementById('detail');
  const NONE = '연결된 것 없음';

  if (i < 0) {
    el.innerHTML = `<div class="empty mt-12"><i data-lucide="file-question" class="mx-auto h-6 w-6 text-tx-tertiary"></i>
      <p class="mt-2 font-semibold">이 부품을 찾지 못했어요</p><p class="mt-1 text-[15px] text-tx-secondary">주소가 바뀌었거나 이름이 달라졌을 수 있어요.</p>
      <a href="components.html" class="mt-4 inline-flex h-9 items-center rounded-lg border border-bd-default px-4 text-[15px] font-semibold hover:bg-bg-secondary">Components 목록으로</a></div>`;
    icons(); return;
  }
  const c = WR_COMPONENTS[i], s = secOf[c.s];
  // 이전 · 다음: 목록(왼쪽 메뉴)에 보이는 부품만, 메뉴 순서대로. 목록에서 뺀 부품(요소 · 묶인 부품)은 이전 = 들어간 큰 부품, 다음 = 그 큰 부품의 다음 (2026-12-01, 사용자)
  const TIERP = s && s.tier === 'pattern', HOME = TIERP ? 'patterns.html' : 'components.html';
  const LIST = WR_COMP_SECTIONS.filter(sec => (sec.tier === 'pattern') === TIERP).flatMap(sec => WR_COMPONENTS.filter(x => x.s === sec.id && !WR_SHOWN_IN_PARENT(x)));
  let k = LIST.indexOf(c), host = null;
  if (k < 0) { const hn = c.into || (c.in || []).find(n => LIST.some(x => x.name === n)); host = LIST.find(x => x.name === hn) || null; k = host ? LIST.indexOf(host) : -1; }
  const prev = host || (k > 0 ? LIST[k - 1] : null), next = k >= 0 ? LIST[k + 1] : null;
  // 사용자(12-01): 메뉴 이름과 쪽 제목을 맞춤 — 제목은 메뉴 이름(title), 부품 이름(name)은 제목 아래에
  const LABEL = c.title || (window.WR_COMP_TITLE || {})[c.name] || c.name;
  document.title = `${LABEL} · 와이즈리포트 디자인시스템`;
  const colorOf = Object.fromEntries(WR.colors.map(x => [x.name, x]));

  const ex = (txt, kind) => `<li class="flex gap-3 rounded-lg border border-bd-light bg-bg-primary px-4 py-3">
    <i data-lucide="${kind === 'good' ? 'check' : 'x'}" class="mt-1 h-4 w-4 shrink-0 ${kind === 'good' ? 'text-tx-success' : 'text-tx-danger'}"></i><span class="min-w-0 text-[16px]">${esc(txt)}</span></li>`;
  const split = v => (!v || v.startsWith(NONE)) ? [] : v.split(' · ').map(x => x.trim()).filter(Boolean);
  // 색은 쓰임별(앞 글자) 목록으로 — 한 줄에 이름 · 라이트 · 다크 (2026-12-01, 사용자: 칩 나열은 보기 힘듦)
  const ROLE = [['bg', '배경'], ['bd', '테두리'], ['ic', '아이콘'], ['tx', '글자']];
  const hexCell = (hex, mode) => `<button type="button" data-copy="${esc(hex)}" class="inline-flex w-[108px] items-center gap-1.5 rounded hover:text-tx-primary" title="${mode} 값 복사">${swatch(hex, 'h-4 w-4 shrink-0 !rounded', mode + ' ' + hex)}<span class="font-mono text-[14px] text-tx-tertiary">${esc(hex)}</span></button>`;
  const colorRow = n => {
    const t = colorOf[n];
    if (!t) return `<li class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-dashed border-bd-default px-3 py-2" title="사이트 색 목록에 없는 이름이에요. 피그마에서 연결을 확인해 주세요.">
      <button type="button" data-copy="${esc(n)}" class="inline-flex min-w-0 basis-full items-center gap-1.5 break-all rounded text-left font-mono text-[14px] font-semibold hover:text-tx-brand sm:basis-0 sm:flex-1" title="이름 복사">${esc(n)}<i data-lucide="copy" class="h-3.5 w-3.5 shrink-0 text-tx-tertiary"></i></button><span class="text-[13px] text-tx-tertiary">목록에 없음</span></li>`;
    return `<li class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-3 py-1.5 hover:bg-bg-area" data-n="${esc(n)}">
      <button type="button" data-copy="${esc(n)}" class="inline-flex min-w-0 basis-full items-center gap-1.5 break-all rounded text-left font-mono text-[14px] font-semibold hover:text-tx-brand sm:basis-0 sm:flex-1" title="이름 복사">${esc(n)}<i data-lucide="copy" class="h-3.5 w-3.5 shrink-0 text-tx-tertiary"></i></button>
      <span class="flex gap-2">${hexCell(t.light.hex, '라이트')}${hexCell(t.dark.hex, '다크')}</span>
      ${t.kind === 'base' || WR.common.includes(t) ? `<a href="${t.kind === 'base' ? 'palette.html' : 'color.html?q=' + encodeURIComponent(n)}" class="grid h-8 w-8 place-items-center rounded text-ic-secondary hover:bg-bg-secondary hover:text-tx-brand" aria-label="${esc(n)} ${t.kind === 'base' ? 'Base Colors' : 'Semantic Colors'} 쪽에서 보기"><i data-lucide="arrow-right" class="h-4 w-4"></i></a>` : '<span class="h-8 w-8" aria-hidden="true"></span>'}</li>`; // 부품 전용 색은 Semantic Colors 쪽에 없어(12-07) 화살표 안 둠
  };
  const colorList = v => {
    const list = split(v);
    if (!list.length) return `<span class="text-[15px] text-tx-tertiary">${esc(v || NONE)}</span>`;
    const pre = n => (ROLE.find(([p]) => n.startsWith(p + '-')) || ['etc'])[0];
    const groups = [...ROLE, ['etc', '기타']].map(([p, label]) => [label, list.filter(n => pre(n) === p)]).filter(([, l]) => l.length);
    const STS = ['hover', 'pressed', 'focus', 'selected', 'active', 'error', 'disabled'].filter(st => list.some(n => n.includes('-' + st)));
    return `${STS.length ? `<div class="mb-4 flex flex-wrap items-center gap-2" aria-label="상태로 골라 보기"><span class="text-[13px] text-tx-tertiary">상태로 골라 보기</span>${['all', ...STS].map(st => `<button type="button" class="chip" data-tokst="${st}" aria-pressed="${st === 'all'}">${st === 'all' ? '전체' : st}</button>`).join('')}</div>` : ''}
      <div class="mb-1 hidden max-w-[640px] items-center gap-x-3 px-3 text-[13px] text-tx-tertiary sm:flex"><span class="flex-1">이름 · 누르면 복사</span><span class="w-[108px]">라이트</span><span class="w-[108px]">다크</span><span class="w-8"></span></div>
      <p class="mb-2 text-[13px] text-tx-tertiary sm:hidden">이름 · 값을 누르면 복사돼요. 값은 라이트, 다크 순서예요.</p>
      <div class="space-y-5">${groups.map(([label, l]) => `<div><p class="mb-1 text-[14px] font-semibold text-tx-secondary">${label} <span class="font-normal text-tx-tertiary">${l.length}</span></p>
      <ul class="grid max-w-[640px] gap-x-4">${l.map(colorRow).join('')}</ul></div>`).join('')}</div>`;
  };
  const plainChip = n => `<span class="inline-flex items-center rounded-lg border border-bd-light px-2.5 py-1 font-mono text-[14px] font-semibold">${esc(n)}</span>`;
  const tokRow = (k, v, chip) => {
    const list = split(v);
    return `<div class="tbl-row grid gap-2 px-4 py-4 md:grid-cols-[80px_minmax(0,1fr)] md:gap-4"><p class="text-[15px] font-semibold">${k}</p>
      <div class="flex flex-wrap gap-2">${list.length ? list.map(chip).join('') : `<span class="text-[15px] text-tx-tertiary">${esc(v || NONE)}</span>`}</div></div>`;
  };
  const navBtn = (c2, dir) => c2 ? `<a href="component.html?name=${encodeURIComponent(SLUG(c2.name))}" class="card flex flex-1 flex-col gap-1 p-4 ${dir === 'next' ? 'items-end text-right' : ''}">
      <span class="text-[13px] text-tx-tertiary">${dir === 'next' ? '다음' : '이전'}</span><span class="font-mono text-[14px] font-semibold">${esc(c2.name)}</span></a>` : '<span class="flex-1"></span>';

  // 위계: 요소면 들어가는 곳, 큰 부품이면 들어 있는 요소 (2026-11-30)
  const link = n => (window.WR_COMP_HIDE || []).includes(n) ? `<span class="rounded-md bg-bg-primary px-2 py-0.5 font-mono text-[14px] text-tx-tertiary">${esc(n)}</span>` : `<a class="rounded-md bg-bg-primary px-2 py-0.5 font-mono text-[14px] font-semibold text-tx-brand hover:underline" href="component.html?name=${encodeURIComponent(SLUG(n))}">${esc(n)}</a>`;
  const rel = c => {
    if (c.into) return `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="text-tx-secondary">사이트에서는 이 부품을 함께 보여요</span>${link(c.into)}</div>`;
    if (c.merge) return `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="text-tx-secondary">${c.site ? '피그마 부품' : '함께 보는 피그마 부품'}</span>${c.merge.map(([n, v]) => `${link(n)}<span class="text-[14px] text-tx-tertiary">${esc(v)}</span>`).join('')}</div>`;
    if (c.in) return `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="font-semibold">요소</span><span class="text-tx-secondary">다른 부품 안에 들어가는 조각이에요.${c.in.length ? ' 들어가는 곳' : ''}</span>${c.in.map(link).join('')}</div>`;
    const kids = WR_COMPONENTS.filter(x => x.in && x.in.includes(c.name)).map(x => x.name);
    return kids.length ? `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="text-tx-secondary">들어 있는 요소</span>${kids.map(link).join('')}</div>` : '';
  };
  const live = window.WR_LIVE_UI && WR_LIVE_UI.has(c.name);
  const mergeLive = (c.merge || []).filter(([n]) => window.WR_LIVE_UI && WR_LIVE_UI.has(n));
  const mergeHtml = mergeLive.map(([n, v], k) => `<h3 class="${!live && k === 0 ? 'mt-6' : 'mt-10'} text-[18px] font-bold">${esc(v)} · <a class="font-mono text-tx-brand hover:underline" href="component.html?name=${encodeURIComponent(SLUG(n))}">${esc(n)}</a></h3>
    <p class="desc">${live ? '사이트에서 이 부품과 함께 보여 주는 다른 모양이에요. 피그마에서는 따로 된 부품이에요. ' : '피그마에서는 이 이름의 부품이에요. '}${WR_LIVE[n].custom ? (WR_LIVE[n].customNote || '피그마 원본 그림을 크기별로, 실제 쓰이는 모습과 함께 보여 줘요.') : `줄은 ${esc(WR_LIVE[n].rows[0])}, 칸은 ${esc(WR_LIVE[n].cols[0])}예요.`}${WR_LIVE[n].note ? ' ' + esc(WR_LIVE[n].note) : ''}</p>
    ${WR_LIVE[n].custom ? `<div class="mt-4 overflow-x-auto">${WR_LIVE_UI.matrix(n)}</div>` : `<div class="mt-4 overflow-x-auto" tabindex="0" aria-label="${esc(n)} 표, 좁은 화면에서는 옆으로 밀어 볼 수 있어요"><div class="min-w-[560px]">${WR_LIVE_UI.matrix(n)}</div></div>`}${WR_LIVE[n].demo ? `<h4 class="mt-6 text-[16px] font-bold">실제 쓰임</h4><p class="desc">실제 서비스 화면처럼 놓았어요.${WR_LIVE[n].demoNote ? ' ' + WR_LIVE[n].demoNote : ''}</p><div class="lv-demo mt-3 overflow-x-auto rounded-xl border border-bd-light bg-bg-primary p-6">${WR_LIVE[n].demo()}</div>` : ''}`).join(''); // 묶음 쪽에서도 부품마다 실제 쓰임(안티그라비티 확인에서 나옴, 12-01)
  // 상자 · 칸 묶음: 이 부품 안에 들어가는 요소의 표를 같은 쪽 아래에 함께(사용자: contents-list-box 안에 contents-list-item 함께 표시)
  const hasLive = n => !!(window.WR_LIVE_UI && WR_LIVE_UI.has(n));
  // 사이트에서 묶은 요소(merge)는 묶인 부품들의 표로 펼침(사용자: report-search 를 service-search-bar 요소로, 12-01)
  const kidsAll = WR_COMPONENTS.filter(x => x.in && x.in.includes(c.name)).flatMap(x => !hasLive(x.name) && x.merge ? x.merge.map(([n]) => WR_COMPONENTS.find(y => y.name === n)).filter(Boolean) : [x]);
  const GRP = x => !!x.grp && (x.in || []).includes(c.name); // 묶음 카드는 그 묶음을 단 큰 부품 쪽에서만
  const kidsLive = kidsAll.filter(x => hasLive(x.name) && !GRP(x)); // 묶음(grp) 요소는 아래 묶음 카드로만(사용자 12-01: 링크가 많아지지 않게)
  const kidsImg = kidsAll.filter(x => !hasLive(x.name) || GRP(x));
  // 그림 요소를 묶음(grp)으로: 넓은 판(wideImg)은 같은 높이로 옆으로 밀어 보기, 작은 조각은 같은 크기 카드 — 사용자(12-01): 「Side Menu 에 캡춰해서 넣은 이미지가 중구난방이야, 정리」
  function imgGroups(list) {
    const G = []; for (const k of list.filter(k => k.grp)) { let g = G.find(x => x.n === k.grp); if (!g) G.push(g = { n: k.grp, ks: [] }); g.ks.push(k); }
    const src = k => `assets/components/${SLUG(k.name)}.png?v=20261215a`;
    const nm = k => `<span class="font-mono text-[14px] font-semibold">${esc(k.name)}</span>`; // 링크 없이 이름만
    // 동작하는 요소는 종류마다 작은 견본을 늘어놓음(표 대신)
    const live = k => `<div class="flex items-center justify-center" style="min-height:72px">${WR_LIVE_UI.one(k.name)}</div>`; // 대표 모습 하나만(사용자 12-01: 「복잡하지 않고 쉽고 편하게」)
    return `<h3 class="mt-10 text-[18px] font-bold">들어 있는 요소</h3><p class="desc">이 부품 안에 들어가는 조각을 쓰임별로 모았어요. 메뉴 판은 피그마 그림(옆으로 밀어 보기)이고, 작은 조각은 대표 모습 하나씩이고, 마우스를 올리거나 눌러 볼 수 있어요.</p>` + G.map(g => `
      <h4 class="mt-8 text-[16px] font-bold">${esc(g.n)} <span class="font-normal text-tx-tertiary">${g.ks.length}</span></h4>
      ${g.ks.filter(k => k.wideImg).map(k => `<div class="mt-3">${nm(k)}<p class="mt-1 text-[14px] text-tx-secondary">${esc(k.desc || '')}</p>
        <figure class="mt-2 overflow-x-auto rounded-xl border border-bd-light p-4" style="background:#faf9fe" tabindex="0" aria-label="${esc(k.name)} 그림, 옆으로 밀어 볼 수 있어요"><img src="${src(k)}" alt="${esc(k.name)}의 모든 종류 모습" style="height:380px;width:auto;max-width:none" class="block"></figure></div>`).join('')}
      ${g.ks.some(k => !k.wideImg) ? `<div class="mt-3 grid gap-4" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${g.ks.filter(k => !k.wideImg).map(k => `<div class="card flex flex-col overflow-hidden">
        ${hasLive(k.name) ? `<div class="border-b border-bd-light p-4" style="background:#faf9fe">${live(k)}</div>` : `<div class="flex items-center justify-center overflow-hidden border-b border-bd-light p-3" style="background:#faf9fe;height:104px"><img src="${src(k)}" alt="${esc(k.name)} 모습" loading="lazy" class="max-h-full max-w-full object-contain"></div>`}
        <div style="padding:10px 12px">${nm(k)}<p class="text-tx-secondary" style="margin-top:2px;font-size:13px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(k.desc || '')}</p></div></div>`).join('')}</div>` : ''}`).join('');
  }
 // 그림으로 둔 요소는 그림으로 함께
  el.innerHTML = `
    <!-- 12-04 사용자: 제목 영역은 다른 쪽(제목 + 설명)과 같게 — 위치 줄 · FnGuide 짝 줄 뺌 -->
    <h1 class="break-all ${LABEL === c.name ? 'font-mono ' : 'page-title '}text-[34px] font-bold leading-[1.2] md:text-[44px]">${esc(LABEL)}</h1>${LABEL !== c.name ? `<p class="mt-2 font-mono text-[16px] text-tx-tertiary">${esc(c.name)}</p>` : ''}
    ${c.tag ? `<p class="mt-2"><span class="tag-flag">${esc(c.tag)}</span></p>` : ''}
    <p class="lead">${esc(c.desc || '용도 설명이 아직 없어요.')}</p>
    ${rel(c)}
    <div class="mt-6 flex flex-wrap gap-2">
      <button class="inline-flex h-9 items-center gap-2 rounded-lg border border-bd-default px-3 text-[15px] font-semibold hover:bg-bg-secondary" data-copy="${esc(c.name)}"><i data-lucide="copy" class="h-4 w-4"></i>이름 복사</button>
      <a class="inline-flex h-9 items-center gap-2 rounded-lg border border-bd-default px-3 text-[15px] font-semibold hover:bg-bg-secondary" href="https://www.figma.com/design/${WR_META.figmaFile}/?node-id=${(window.WR_COMP_DOC || {})[c.name] || WR_COMP_META.page}" target="_blank" rel="noopener noreferrer">피그마 부품 설명서<i data-lucide="arrow-up-right" class="h-4 w-4"></i></a>
    </div>

    <h2 id="look" class="h2">부품 모습</h2>
    ${!live && mergeLive.length ? `${mergeLive.every(([n]) => WR_LIVE[n].custom) ? '' : '<p class="desc">실제로 동작하는 부품이에요. default 칸은 마우스를 올리거나 눌러 쓰면 실제로 바뀌어요.</p>'}${mergeHtml}` : live && window.WR_LIVE[c.name].custom ? `<p class="desc">피그마 원본 그림을 크기별로, 실제 쓰이는 모습과 함께 보여 줘요.</p><div class="mt-4 overflow-x-auto">${WR_LIVE_UI.matrix(c.name)}</div>` : live ? `<p class="desc">실제로 동작하는 부품이에요. 줄은 ${esc(window.WR_LIVE[c.name].rows[0])}, 칸은 ${esc(window.WR_LIVE[c.name].cols[0])}예요. default 칸은 마우스를 올리거나 눌러 쓰면 실제로 바뀌어요. — 는 피그마에 없는 조합이에요.${window.WR_LIVE[c.name].note ? ' ' + esc(window.WR_LIVE[c.name].note) : ''}</p>
    <div class="mt-4 overflow-x-auto" tabindex="0" aria-label="부품 모습 표, 좁은 화면에서는 옆으로 밀어 볼 수 있어요"><div class="min-w-[560px]">${WR_LIVE_UI.matrix(c.name)}</div></div>` : `<p class="desc">종류(variant)마다 하나씩 놓은 모습이에요. 피그마 라이트 화면 그대로예요.</p>
    <figure class="mt-4 overflow-x-auto rounded-xl border border-bd-light" style="background:#faf9fe" tabindex="0" aria-label="부품 모습 그림, 좁은 화면에서는 옆으로 밀어 볼 수 있어요">
      <img src="assets/components/${SLUG(c.name)}.png?v=20261215a" alt="${esc(c.name)}의 모든 종류 모습" class="mx-auto block h-auto max-w-none md:max-w-full">
    </figure>
    <p class="mt-2 text-[13px] text-tx-tertiary md:hidden">그림이 넓으면 옆으로 밀어 보세요.</p>`}
    ${live && WR_LIVE[c.name].demo ? `<h3 class="mt-10 text-[18px] font-bold">실제 쓰임</h3><p class="desc">실제 서비스 화면처럼 놓았어요.${WR_LIVE[c.name].demoNote ? ' ' + WR_LIVE[c.name].demoNote : ''}</p><div class="lv-demo mt-4 overflow-x-auto rounded-xl border border-bd-light bg-bg-primary p-6">${WR_LIVE[c.name].demo()}</div>` : ''}
    ${live ? mergeHtml : ''}
    ${kidsImg.some(GRP) ? imgGroups(kidsImg.filter(GRP)) : ''}
    ${kidsImg.filter(k => !GRP(k)).map(k => `<h3 class="mt-10 text-[18px] font-bold">들어 있는 요소 · <a class="font-mono text-tx-brand hover:underline" href="component.html?name=${encodeURIComponent(SLUG(k.name))}">${esc(k.name)}</a></h3>
    <p class="desc">이 부품 안에 들어가는 조각이에요. 피그마 라이트 화면 그림이에요.</p>
    <figure class="mt-4 overflow-x-auto rounded-xl border border-bd-light" style="background:#faf9fe" tabindex="0" aria-label="${esc(k.name)} 그림, 좁은 화면에서는 옆으로 밀어 볼 수 있어요"><img src="assets/components/${SLUG(k.name)}.png?v=20261201b" alt="${esc(k.name)}의 모든 종류 모습" class="mx-auto block h-auto max-w-none md:max-w-full"></figure>`).join('')}
    ${kidsLive.map(k => `<h3 class="mt-10 text-[18px] font-bold">들어 있는 요소 · <a class="font-mono text-tx-brand hover:underline" href="component.html?name=${encodeURIComponent(SLUG(k.name))}">${esc(k.name)}</a></h3>
    <p class="desc">이 부품 안에 들어가는 조각이에요. 줄은 ${esc(WR_LIVE[k.name].rows[0])}, 칸은 ${esc(WR_LIVE[k.name].cols[0])}예요.</p>
    <div class="mt-4 overflow-x-auto" tabindex="0" aria-label="${esc(k.name)} 표, 좁은 화면에서는 옆으로 밀어 볼 수 있어요"><div class="min-w-[560px]">${WR_LIVE_UI.matrix(k.name)}</div></div>`).join('')}

    ${c.props.length ? `<h2 id="props" class="h2">속성(Properties)<span class="h2-count">${c.props.length}</span></h2>
    <p class="desc">피그마에서 부품을 고른 뒤 오른쪽 속성(Properties) 칸에서 바꾸는 값이에요.</p>
    <div class="tbl mt-4">${c.props.map(([k, v]) => `<div class="tbl-row grid gap-1 px-4 py-3 md:grid-cols-[180px_minmax(0,1fr)] md:gap-4">
      <p class="font-mono text-[14px] font-semibold">${esc(k)}</p><p class="text-[15px] text-tx-secondary">${esc(v)}</p></div>`).join('')}</div>` : ''}

    <h2 id="rules" class="h2">사용 규칙</h2>
    <div class="mt-4 grid gap-4 md:grid-cols-2">
      <div><p class="mb-2 text-[14px] font-semibold text-tx-success">이렇게</p><ul class="space-y-2">${c.do.map(t => ex(t, 'good')).join('')}</ul></div>
      <div><p class="mb-2 text-[14px] font-semibold text-tx-danger">이렇게 말고</p><ul class="space-y-2">${c.dont.map(t => ex(t, 'bad')).join('')}</ul></div>
    </div>
    <p class="mt-3 text-[14px] text-tx-tertiary">피그마 부품 설명서에서 가져온 규칙이에요. 실제 쓰임과 다르면 설명서를 먼저 고쳐 주세요. 사이트도 그에 맞춰 바꿔요.</p>
    ${window.WR_CMP_TABLE && WR_CMP_TABLE(null, c.name) ? `<h3 id="similar" class="mt-10 text-[18px] font-bold">비슷한 부품</h3>${WR_CMP_TABLE(null, c.name)}` : ''}

    <h2 id="tokens" class="h2">쓰는 토큰</h2>
    <p class="desc">이 부품 안에 연결된 토큰이에요. 이름이나 값을 누르면 복사되고, 끝의 화살표를 누르면 Semantic Colors 쪽에서 찾아 줘요. 위 부품 모습 표의 상태(hover · selected …)마다 쓰는 색은 「상태로 골라 보기」로 모아 볼 수 있어요.</p>
    <div class="tbl mt-4">
      <div class="tbl-row grid gap-2 px-4 py-4 md:grid-cols-[80px_minmax(0,1fr)] md:gap-4"><p class="text-[15px] font-semibold">색</p><div class="min-w-0">${colorList(c.tok['색'])}</div></div>
      ${c.tok['글자'] !== undefined ? tokRow('글자', c.tok['글자'], plainChip) : ''}
      ${c.tok['모서리'] !== undefined ? tokRow('모서리', c.tok['모서리'], plainChip) : ''}
      ${c.tok['그림자'] !== undefined ? tokRow('그림자', c.tok['그림자'], plainChip) : ''}
    </div>

    <div class="mt-16 flex gap-4">${navBtn(prev, 'prev')}${navBtn(next, 'next')}</div>`;
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-tokst]'); if (!b) return;
    const st = b.dataset.tokst;
    el.querySelectorAll('[data-tokst]').forEach(x => x.setAttribute('aria-pressed', x === b));
    el.querySelectorAll('#tokens ~ .tbl li[data-n]').forEach(li => { li.hidden = st !== 'all' && !li.dataset.n.includes('-' + st); });
    el.querySelectorAll('#tokens ~ .tbl ul').forEach(ul => { ul.parentElement.hidden = ![...ul.children].some(li => !li.hidden); });
  });
  buildToc(); icons();
})();
