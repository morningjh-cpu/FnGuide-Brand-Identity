// 공통 부품 목록 쪽
(function () {
  const { esc, debounce } = WRU;
  const SLUG = WR_SLUG;
  // 같은 스크립트를 공통 부품(components.html)과 페이지 부품(patterns.html, body data-tier="pattern")이 함께 씀
  const TIER = document.body.dataset.tier || 'common';
  const inTier = s => !!s && (s.tier || 'common') === TIER;
  const SECS = WR_COMP_SECTIONS.filter(inTier);
  const GROUPS = TIER === 'pattern' ? [...new Set(SECS.map(s => s.group))] : ['일반', '탐색', '입력', '데이터 표시', '피드백', '요소'];
  const secOf = Object.fromEntries(WR_COMP_SECTIONS.map(s => [s.id, s]));
  const ICONS = TIER === 'common' ? WR_ICONS : [];
  const VIS = WR_COMPONENTS.filter(c => !WR_SHOWN_IN_PARENT(c) && inTier(secOf[c.s])); // 큰 부품 쪽에 함께 나오는 요소는 목록에서 뺌
  const total = VIS.length + ICONS.length; // 로고 4개도 WR_ICONS 안에 있음
  let active = 'all';
  let query = (new URLSearchParams(location.search).get('q') || '').trim().toLowerCase();

  const countOf = g => VIS.filter(c => secOf[c.s].group === g).length + ICONS.filter(i => secOf[WR_ICON_PLACE[i[0]] || 'icon'].group === g).length;
  document.getElementById('filters').innerHTML = [['all', '전체', total], ...GROUPS.filter(g => TIER !== 'pattern' || countOf(g) > 0).map(g => [g, g, countOf(g)])]
    .map(([id, l, n]) => `<button class="chip" data-g="${esc(id)}" aria-pressed="${active === id}">${esc(l)} <span class="tabular-nums">${n}</span></button>`).join('');

  const LBL = c => c.title || (window.WR_COMP_TITLE || {})[c.name] || c.name; // 메뉴 이름과 같게(사용자 12-01)
  const card = c => `
    <a href="component.html?name=${encodeURIComponent(SLUG(c.name))}" class="card group flex flex-col overflow-hidden">
      ${window.WR_LIVE_UI && WR_LIVE_UI.has(c.merge && !WR_LIVE_UI.has(c.name) ? c.merge[0][0] : c.name)
        ? (n => `<div class="flex h-40 items-center [justify-content:safe_center] overflow-hidden border-b border-bd-light bg-bg-area p-6" inert data-pv>${WR_LIVE_UI.one(n).replace(/<a(\s|>)/g, '<span$1').replace(/<\/a>/g, '</span>')}</div>`)(c.merge && !WR_LIVE_UI.has(c.name) ? c.merge[0][0] : c.name)
        : `<div class="flex h-40 items-center justify-center overflow-hidden border-b border-bd-light p-6" style="background:#faf9fe">
        <img src="assets/components/thumb--${SLUG(c.name)}.png" alt="${esc(c.name)} 대표 모습" loading="lazy" class="max-h-full max-w-full object-contain">
      </div>`}
      <div class="p-4">
        <p class="flex flex-wrap items-center gap-2"><span class="${LBL(c) === c.name ? 'font-mono text-[14px]' : 'text-[17px]'} font-semibold group-hover:text-tx-brand">${esc(LBL(c))}</span>${c.tag ? `<span class="tag-flag">${esc(c.tag)}</span>` : ''}</p>${LBL(c) !== c.name ? `<p class="mt-0.5 font-mono text-[14px] text-tx-tertiary">${esc(c.name)}</p>` : ''}
        <p class="mt-1 line-clamp-2 text-[14px] text-tx-secondary">${esc(c.desc || c.do[0] || '')}</p>
        ${c.in && c.in.length ? `<p class="mt-2 truncate text-[13px] text-tx-tertiary">들어가는 곳 · <span class="font-mono">${esc(c.in.join(' · '))}</span></p>` : ''}
      </div>
    </a>`;
  const iconCard = ([name, cnt]) => `
    <button class="card flex flex-col items-center gap-2 p-3 text-center hover:border-bd-default" data-copy="${esc(name)}" aria-label="${esc(name)} 이름 복사">
      <span class="flex h-12 w-full items-center justify-center overflow-hidden rounded-md" style="background:#faf9fe"><img src="assets/components/icon--${SLUG(name)}.png" alt="" loading="lazy" width="176" height="72" class="h-auto max-h-full w-auto max-w-full object-contain"></span>
      <span class="w-full break-all font-mono text-[13px] font-semibold leading-[1.4]">${esc(name)}</span>
      <span class="text-[12px] text-tx-tertiary">${cnt > 1 ? `종류 ${cnt}개` : '종류 1개'}</span>
    </button>`;

  function render() {
    let html = '', shown = 0;
    for (const s of SECS) {
      if (active !== 'all' && active !== s.group) continue;
      if (s.id === 'icon') {
        const icons = WR_ICON_ONLY.filter(i => !query || i[0].toLowerCase().includes(query));
        if (!icons.length) continue; shown += icons.length;
        html += s.joinPrev ? `<h3 id="sec-${s.id}" class="mt-10 scroll-mt-24 text-[18px] font-bold">${s.name} 목록<span class="h2-count">${icons.length}</span></h3>` : `<h2 id="sec-${s.id}" class="h2 first:mt-6" data-toc="${s.name}"><span class="text-tx-tertiary">${s.group} /</span> ${s.name}<span class="h2-count">${icons.length}</span></h2>`;
        html += `
          <p class="desc">눌러서 이름을 복사해요. 색은 아이콘 의미 색(ic-…)을 써요.</p>
          <div class="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">${icons.map(iconCard).join('')}</div>`;
        continue;
      }
      const list = VIS.filter(c => c.s === s.id && (!query || c.name.toLowerCase().includes(query) || LBL(c).toLowerCase().includes(query)));
      const logos = WR_ICONS_IN(s.id).filter(i => !query || i[0].toLowerCase().includes(query)); // 아이콘 목록에서 이 묶음으로 온 것
      if (!list.length && !logos.length) continue; shown += list.length + logos.length;
      html += `<h2 id="sec-${s.id}" class="h2 first:mt-6" data-toc="${s.name}">${s.group !== s.name ? `<span class="text-tx-tertiary">${s.group} /</span> ` : ''}${s.name}<span class="h2-count">${list.length + logos.length + (WR_COMP_SECTIONS[WR_COMP_SECTIONS.indexOf(s) + 1]?.joinPrev ? WR_ICON_ONLY.filter(i => !query || i[0].toLowerCase().includes(query)).length : 0)}</span></h2>
        ${s.note ? `<p class="desc">${esc(s.note)}</p>` : ''}
        ${!query && window.WR_CMP_TABLE ? WR_CMP_TABLE(s.id) : ''}
        <div class="mt-4 grid gap-4 sm:grid-cols-2">${list.map(card).join('')}</div>${logos.length ? `<div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">${logos.map(l => iconCard(l).replace('<button class="card', `<button id="logo-${SLUG(l[0])}" class="card scroll-mt-24`)).join('')}</div>` : ''}`;
    }
    document.getElementById('list').innerHTML = html;
    document.getElementById('empty').classList.toggle('hidden', shown > 0);
    document.getElementById('result-count').textContent = query || active !== 'all' ? `${shown}개 보이는 중` : `모두 ${shown}개 · 자료 기준일 ${WR_COMP_META.asof}`;
    buildToc(); icons(); fitPreviews();
  }
  // 카드 미리보기: 부품이 칸(160px)보다 크면 줄여서 다 보이게(페이지 부품처럼 큰 카드 · 판, 2026-12-01)
  function fitPreviews() {
    document.querySelectorAll('[data-pv]').forEach(box => {
      const el = box.firstElementChild; if (!el) return; el.style.zoom = '';
      const k = Math.min(1, (box.clientHeight - 24) / el.scrollHeight, (box.clientWidth - 24) / el.scrollWidth);
      if (k < 1) { el.style.zoom = Math.max(k, .3).toFixed(3); box.classList.replace('justify-start', 'justify-center'); }
    });
  }
  window.addEventListener('resize', debounce(fitPreviews, 150));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    active = b.dataset.g; document.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x.dataset.g === active)); render();
  });
  const run = debounce(v => { query = v; render(); });
  // 쪽 안 거르기 칸은 12-02 사용자가 뺌(머리의 사이트 전체 찾기로 충분). 찾기에서 넘어온 ?q= 는 그대로 거름
  const qm = document.getElementById('q-page'); if (qm) { qm.value = query; qm.addEventListener('input', () => run(qm.value.trim().toLowerCase())); }
  // 왼쪽 하위 메뉴(#sec-…)로 왔는데 거르기 때문에 그 묶음이 숨어 있으면 '전체'로 되돌려 보여 줌
  window.addEventListener('hashchange', () => {
    if (!/^#(sec|logo)-/.test(location.hash) || document.getElementById(location.hash.slice(1))) return;
    active = 'all'; query = ''; qm.value = ''; run.cancel();
    document.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x.dataset.g === 'all'));
    render(); window.revealHash();
  });
  render();
})();
