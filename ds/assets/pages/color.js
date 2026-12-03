// 의미 색 쪽
(function () {
  const { esc, swatch, contrast, debounce } = WRU;
  const BASE = [['background', '바탕'], ['text', '글자'], ['border', '테두리'], ['icon', '아이콘'], ['divider', '구분선']];
  const COMP = [['button', '버튼'], ['input', '입력'], ['select', '선택'], ['dropdown-list', '펼침 목록'], ['menu', '메뉴'], ['table', '표'], ['chip', '칩'], ['chart', '차트']];
  const LABEL = Object.fromEntries([...BASE, ...COMP]);
  const ORDER = [...BASE, ...COMP].map(x => x[0]);
  const BG = { light: '#ffffff', dark: '#141414' };
  const SKIP = /inverse|on-color|fill-primary|fill-secondary|segbtn-selected|tab-selected|btn-ot-tertiary-hover|bubble-tx|cp-tx|logo|tooltip-sub/;

  let active = (p => ORDER.includes(p) ? p : 'all')(new URLSearchParams(location.search).get('g'));
  let query = (new URLSearchParams(location.search).get('q') || '').trim().toLowerCase();

  const chip = (id, label, n) => `<button class="chip" data-g="${id}" aria-pressed="${active === id}">${label}${n != null ? ` <span class="tabular-nums">${n}</span>` : ''}</button>`;
  const countOf = g => WR.semantic.filter(c => c.group === g).length;
  document.getElementById('filters-base').innerHTML = `<span class="w-14 shrink-0 text-[13px] font-semibold text-tx-tertiary">부위</span>` + chip('all', '전체', WR.semantic.length) + BASE.map(([g, l]) => chip(g, l, countOf(g))).join('');
  document.getElementById('filters-comp').innerHTML = `<span class="w-14 shrink-0 text-[13px] font-semibold text-tx-tertiary">부품</span>` + COMP.map(([g, l]) => chip(g, l, countOf(g))).join('');

  function cpill(c) {
    const isTx = c.name.startsWith('tx-');
    const isIc = c.name.startsWith('ic-');
    if (!(isTx || isIc) || SKIP.test(c.name) || c.group === 'chart' || c.group === 'chip') return '';
    const need = isIc ? 3 : 4.5;
    return ['light', 'dark'].map(m => {
      const r = contrast(c[m].hex, BG[m]);
      const ok = r >= need;
      return `<span class="${ok ? 'pill-pass' : 'pill-fail'}" title="${m === 'light' ? '라이트' : '다크'} 기본 바탕 대비 ${r.toFixed(2)} (기준 ${need})">${m === 'light' ? 'L' : 'D'} ${r.toFixed(1)}</span>`;
    }).join(' ');
  }
  const baseTxt = (v) => v.base ? `<span class="font-mono">${esc(v.base)}</span>` : '<span class="text-tx-tertiary">직접 값</span>';

  function row(c) {
    return `<div id="tok-${esc(c.name)}" class="tbl-row grid grid-cols-[88px_1fr] items-center gap-x-4 gap-y-1 px-4 py-3 md:grid-cols-[88px_minmax(0,1.3fr)_minmax(0,1fr)]">
      <div class="flex gap-2 md:row-span-1">${swatch(c.light.hex, 'h-9 w-9', '라이트 ' + c.light.hex)}${swatch(c.dark.hex, 'h-9 w-9', '다크 ' + c.dark.hex)}</div>
      <div class="min-w-0">
        <button class="token" data-copy="${esc(c.name)}" aria-label="${esc(c.name)} 복사">${esc(c.name)}</button>
        <div class="mt-1 flex flex-wrap items-center gap-1">${cpill(c)}</div>
      </div>
      <div class="col-start-2 text-[13px] leading-[1.7] text-tx-secondary md:col-start-auto md:text-[14px]">
        <div><span class="inline-block w-4 text-tx-tertiary">L</span>${baseTxt(c.light)} <button class="hex" data-copy="${c.light.hex}" aria-label="라이트 값 ${c.light.hex} 복사">${c.light.hex}</button></div>
        <div><span class="inline-block w-4 text-tx-tertiary">D</span>${baseTxt(c.dark)} <button class="hex" data-copy="${c.dark.hex}" aria-label="다크 값 ${c.dark.hex} 복사">${c.dark.hex}</button></div>
      </div>
    </div>`;
  }

  function render() {
    let html = '', total = 0;
    for (const g of ORDER) {
      if (active !== 'all' && active !== g) continue;
      const rows = WR.semantic.filter(c => c.group === g && (!query || c.name.includes(query)));
      if (!rows.length) continue;
      total += rows.length;
      html += `<h2 id="g-${g}" class="h2 first:mt-8" data-toc="${LABEL[g]}">${LABEL[g]} <span class="font-mono text-[17px] font-medium text-tx-tertiary">${g}</span><span class="h2-count">${rows.length}</span></h2>
        <div class="tbl-head mt-4 hidden grid-cols-[88px_minmax(0,1.3fr)_minmax(0,1fr)] gap-4 md:grid"><span>라이트 · 다크</span><span>이름</span><span>연결된 기초 색</span></div>
        <div class="tbl mt-2 md:mt-0">${rows.map(row).join('')}</div>`;
    }
    document.getElementById('groups').innerHTML = html;
    document.getElementById('empty').classList.toggle('hidden', total > 0);
    document.getElementById('result-count').textContent = query || active !== 'all' ? `${total}개 보이는 중` : `모두 ${total}개`;
    buildToc(); icons();
  }

  function setActive(g) {
    active = g;
    document.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === active));
    render();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (b) setActive(b.dataset.g);
    if (e.target.closest('#reset')) { run.cancel(); query = ''; const q0 = document.getElementById('q-page'); if (q0) q0.value = ''; setActive('all'); }
  });
  const run = debounce(v => { query = v; render(); });
  // 쪽 안 거르기 칸은 12-02 사용자가 뺌. 찾기에서 넘어온 ?q= 는 그대로 거름
  const qm = document.getElementById('q-page');
  if (qm) { qm.value = query; qm.addEventListener('input', () => run(qm.value.trim().toLowerCase())); }
  render();
})();
