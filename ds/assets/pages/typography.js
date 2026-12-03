// 글자 쪽
(function () {
  const { esc } = WRU;
  const GROUPS = [['display', '디스플레이', '첫 화면 큰 숫자 · 제목'], ['heading', '제목', '쪽 · 구역 제목'], ['title', '소제목', '카드 · 목록 제목'], ['body', '본문', '본문 · 버튼 · 입력'], ['label', '라벨', '입력 이름 · 작은 버튼'], ['table', '표', '표 안 글자'], ['caption', '캡션', '날짜 · 도움말 · 작은 설명']];
  const W = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
  const WK = { Regular: '보통', Medium: '중간', SemiBold: '약간 굵게', Bold: '굵게' };
  const SAMPLE = { display: '1,284', heading: '오늘의 리포트 요약', title: '많이 보는 리포트', body: '업종별 실적 전망과 목표주가 변화를 한눈에 확인하세요.', label: '조회 기간', table: '매출액 12,345 억원', caption: '2026.11.29 기준 · 단위 억원' };
  const css = t => {
    const lh = t.lh === 'auto' ? 'normal' : (parseFloat(t.lh) / 100).toString();
    return `font-size:${t.size}px; font-weight:${W[t.weight]}; line-height:${lh}; letter-spacing:${t.ls === '0%' ? '0' : t.ls};`;
  };
  const lhTxt = t => t.lh === 'auto' ? '자동' : t.lh;
  const lsTxt = t => t.ls === '0%' ? '0' : t.ls;

  let html = `
    <h2 id="font" class="h2">글꼴</h2>
    <div class="mt-4 card overflow-hidden">
      <div class="wr-font bg-bg-area px-6 py-8 md:px-8">
        <p class="text-[40px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[56px]">가나다 Aa 123</p>
        <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[20px]">
          ${Object.entries(W).map(([k, v]) => `<span style="font-weight:${v}">${k} ${v}</span>`).join('')}
        </div>
      </div>
      <dl class="grid grid-cols-1 gap-4 p-6 text-[15px] sm:grid-cols-3">
        <div><dt class="text-tx-tertiary">글꼴</dt><dd class="mt-1 font-semibold">Wanted Sans Variable</dd></div>
        <div><dt class="text-tx-tertiary">쓰는 굵기</dt><dd class="mt-1 font-semibold">400 · 500 · 600 · 700</dd></div>
        <div><dt class="text-tx-tertiary">스타일</dt><dd class="mt-1 font-semibold tabular-nums">${WR.text.length}개</dd></div>
      </dl>
    </div>`;

  for (const [g, label, use] of GROUPS) {
    const list = WR.text.filter(t => t.name.startsWith(g + '/'));
    if (!list.length) continue;
    html += `<h2 id="t-${g}" class="h2" data-toc="${label}">${label} <span class="font-mono text-[17px] font-medium text-tx-tertiary">${g}</span><span class="h2-count">${list.length}</span></h2>
      <p class="desc">${use}에 써요.</p>
      <div class="tbl mt-4">` + list.map(t => `
        <div id="ts-${WRU.slug(t.name)}" class="tbl-row grid gap-3 px-4 py-4 md:grid-cols-[minmax(0,1fr)_260px] md:items-center md:gap-6">
          <p class="wr-font min-w-0 truncate" style="${css(t)}" title="${esc(SAMPLE[g])}">${esc(SAMPLE[g])}</p>
          <div class="min-w-0">
            <button class="token" data-copy="${esc(t.name)}" aria-label="${esc(t.name)} 복사">${esc(t.name)}</button>
            <p class="mt-1 text-[13px] tabular-nums text-tx-tertiary">${t.size}px · ${WK[t.weight]} ${W[t.weight]} · 줄간격 ${lhTxt(t)} · 자간 ${lsTxt(t)}</p>
          </div>
        </div>`).join('') + `</div>`;
  }
  html += `<p class="mt-8 text-[14px] text-tx-tertiary">줄간격 "자동"은 피그마의 Auto 값이에요. 글꼴에 들어 있는 기본 줄간격을 따라요.</p>`;
  document.getElementById('type').innerHTML = html;
  buildToc(); icons();
})();
