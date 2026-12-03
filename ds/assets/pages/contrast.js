// 의미 색 쪽 아래 「지표 방향 색과 상태 색은 달라요」 구분표(최종안 2-3, plan/phase-6/21, 2026-12-01)
// 짝 대비(글자 · 바탕 짝마다 대비)는 12-02 사용자가 빼기로 함 → data/contrast.js · scripts/contrast_pairs_site.py 는 _trash 로
(function () {
  const el = document.getElementById('pairs'); if (!el) return;
  const { esc } = WRU;
  const by = Object.fromEntries(WR.semantic.map(s => [s.name, s]));
  const DIR = [['tx-increase', '오름'], ['tx-decrease', '내림'], ['tx-flat', '보합']];
  const ST = [['tx-error', '오류'], ['tx-danger', '위험 · 지울 때'], ['tx-warning', '경고'], ['tx-positive', '긍정(초록 글자)']];
  const sw = ([n, k]) => by[n] ? `<li class="flex items-center gap-3"><span class="h-4 w-4 shrink-0 rounded" style="background:${by[n].light.hex}"></span><span class="font-mono text-[14px] font-semibold">${esc(n)}</span><span class="text-[14px] text-tx-secondary">${esc(k)}</span><span class="ml-auto font-mono text-[14px] text-tx-tertiary">${esc(by[n].light.hex)}</span></li>` : '';
  el.innerHTML = `
    <h2 id="direction" class="h2">지표 방향 색과 상태 색은 달라요</h2>
    <p class="desc">오르내림(지표 방향)과 오류 · 경고(처리 상태)는 이름이 다른 색을 써요. 오름 빨강과 오류 빨강은 값이 같아서, 색만으로는 둘을 가를 수 없어요. 오르내림은 부호(+ −)나 ▲▼, 오류는 아이콘과 문구를 함께 써요. 숫자 표기는 <a class="font-semibold text-tx-brand hover:underline" href="formatting.html#sign">Data Formatting</a>을 봐요.</p>
    <div class="mt-4 grid gap-4 md:grid-cols-2">
      <div class="card p-5"><p class="mb-3 text-[14px] font-semibold text-tx-tertiary">지표 방향</p><ul class="space-y-2">${DIR.map(sw).join('')}</ul></div>
      <div class="card p-5"><p class="mb-3 text-[14px] font-semibold text-tx-tertiary">처리 상태</p><ul class="space-y-2">${ST.map(sw).join('')}</ul></div>
    </div>`;
})();
