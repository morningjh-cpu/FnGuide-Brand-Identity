// 글쓰기 쪽 — 자료는 data/writing.js
(function () {
  const { esc } = WRU;
  const { principles: PRINCIPLES, rules: RULES, fin: FIN } = WR_WRITING;
  const ex = (txt, src, kind) => `<li class="flex gap-3 rounded-lg ${kind === 'good' ? 'bg-bg-area' : 'bg-bg-secondary'} px-4 py-3">
      <i data-lucide="${kind === 'good' ? 'check' : 'x'}" class="mt-1 h-4 w-4 shrink-0 ${kind === 'good' ? 'text-tx-success' : 'text-tx-danger'}"></i>
      <div class="min-w-0 text-[16px]">${kind === 'good' ? esc(txt) : `<span class="text-tx-secondary">${esc(txt)}</span>`}
        ${src ? `<p class="mt-1 text-[13px] ${kind === 'good' ? 'text-tx-tertiary' : 'text-tx-primary'}">${kind === 'good' ? esc(src) : '→ ' + esc(src)}</p>` : ''}</div></li>`;

  document.getElementById('writing').innerHTML = `
    <h2 id="principle" class="h2">원칙</h2>
    <div class="mt-4 grid gap-4 sm:grid-cols-3">${PRINCIPLES.map(([ic, t, d]) => `<div class="card p-6"><i data-lucide="${ic}" class="h-5 w-5 text-ic-brand"></i><p class="mt-4 font-semibold">${t}</p><p class="mt-1 text-[15px] text-tx-secondary">${d}</p></div>`).join('')}</div>
    <p class="mt-4 text-[14px] text-tx-tertiary">좋은 예 아래에 화면 이름이 붙은 것은 와이즈리포트 화면에 실제로 쓰인 문구예요. 고칠 예는 화살표 뒤가 고친 문구예요.</p>
    ${RULES.map(r => `
      <h2 id="${r.id}" class="h2">${esc(r.title)}</h2>
      <p class="desc">${esc(r.desc)}</p>
      <div class="mt-4 grid gap-4 ${r.bad.length ? 'md:grid-cols-2' : ''}">
        <div><p class="mb-2 text-[14px] font-semibold text-tx-success">이렇게</p><ul class="space-y-2">${r.good.map(([t, s]) => ex(t, s, 'good')).join('')}</ul></div>
        ${r.bad.length ? `<div><p class="mb-2 text-[14px] font-semibold text-tx-danger">이렇게 말고</p><ul class="space-y-2">${r.bad.map(([t, s]) => ex(t, s, 'bad')).join('')}</ul></div>` : ''}
      </div>`).join('')}
    <h2 id="finance" class="h2">숫자 · 날짜 · 단위 표기</h2>
    <p class="desc">금융 화면에서 자주 쓰는 표기예요. 표 · 숫자의 자세한 규칙(정렬 · 소수 자리 · 음수 · 없는 값)은 <a class="font-semibold text-tx-brand hover:underline" href="formatting.html">Data Formatting</a>에 있어요.</p>
    <div class="tbl mt-4">${FIN.map(([k, v, d, fix]) => `
      <div class="tbl-row grid gap-2 px-4 py-4 md:grid-cols-[96px_220px_minmax(0,1fr)] md:gap-4">
        <p class="font-semibold">${esc(k)}</p>
        <p class="font-mono text-[14px] font-semibold tabular-nums">${esc(v)}</p>
        <div class="text-[15px] text-tx-secondary">${esc(d)}${fix ? `<p class="mt-1 text-[13px] text-tx-tertiary">${esc(fix)}</p>` : ''}</div>
      </div>`).join('')}</div>`;
  buildToc(); icons();
})();
