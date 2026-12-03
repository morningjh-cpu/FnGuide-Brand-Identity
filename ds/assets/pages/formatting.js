// Data Formatting 쪽 — 자료는 data/writing.js 의 WR_WRITING.format · formatCheck (2026-12-01)
// 보기 값 글꼴은 Wanted Sans (.fmt-num, 12-02 사용자: 와이즈리포트 예시 폰트도 Wanted 로 통일)
// 색 견본은 live.js 가 만드는 의미 색 CSS 변수(--c-이름)를 씀 → 다크 모드에서도 맞음
(function () {
  const { esc } = WRU;
  const F = WR_WRITING.format, CHECK = WR_WRITING.formatCheck || [];
  const col = (t, c) => `<span style="color:var(--c-${c})">${esc(t)}</span>`;
  // 부호 · 색 구역은 보기를 실제 색으로
  const PAINT = {
    '+3.72': () => col('+3.72', 'tx-increase'),
    '939': () => col('939', 'tx-increase'),
    '939 ': () => col('939', 'tx-decrease'), // 내림 줄(열쇠가 겹치지 않게 끝에 빈칸)
    '보합 0.00': () => `보합 ${col('0.00', 'tx-flat')}`,
    '-939.50': () => col('-939.50', 'tx-increase'),
    '-1.61': () => col('-1.61', 'tx-decrease'),
  };
  const sample = v => PAINT[v] ? PAINT[v]() : esc(v);
  // 정렬 구역: 표 칸(점선 상자) 안에 값 하나를 실제 정렬로 놓아 어디에 붙는지 한눈에 (12-02 사용자: 값 여러 개는 복잡 → 하나만)
  const ALIGN = {
    '220,000': ['right', ['220,000']],
    '20.07%': ['right', ['20.07%']],
    '1 · 2 · 3': ['center', ['1']],
    '2026.06.06': ['center', ['2026.06.06']],
    '삼성전자': ['left', ['삼성전자']],
  };
  const AL_KO = { right: '오른쪽', center: '가운데', left: '왼쪽' };
  const alignBox = ([al, vals]) => `<div class="relative rounded-md border border-dashed border-bd-default px-3 py-2 fmt-num text-[16px] font-semibold tabular-nums leading-[1.6] text-${al}" aria-label="${AL_KO[al]} 정렬 예">
      ${al === 'center' ? ['top-0', 'bottom-0'].map(t => `<span class="pointer-events-none absolute ${t} left-1/2 h-1.5 w-0.5 -translate-x-1/2 rounded-full bg-bg-brand opacity-60" aria-hidden="true"></span>`).join('')
        : `<span class="pointer-events-none absolute inset-y-1 w-0.5 rounded-full bg-bg-brand opacity-60 ${al === 'right' ? 'right-1' : 'left-1'}" aria-hidden="true"></span>`}
      ${vals.map(x => `<span class="block">${esc(x)}</span>`).join('')}</div>`;
  // 한눈에 보기: 구역마다 대표 보기 하나
  const QUICK = [['금액', '1,452,000원', 'digits'], ['비율 · 등락률', '20.07%', 'digits'], ['배수', '14.34배', 'unit'], ['재무 음수', '-939.50', 'negative'], ['지표 하락', '-1.61', 'negative'], ['없는 값', '-', 'empty'], ['날짜', '2026.07.10', 'date'], ['기간', '2026.06.27 ~ 2026.06.29', 'date']];

  document.getElementById('formatting').innerHTML = `
    <style>.fmt-num{font-family:'Wanted Sans Variable','Wanted Sans',sans-serif}</style>
    <h2 id="quick" class="h2">한눈에 보기</h2>
    <p class="desc">자주 쓰는 값의 표기예요. 누르면 자세한 규칙으로 가요.</p>
    <div class="mt-4 grid gap-2 sm:grid-cols-2">${QUICK.map(([k, v, id]) => `
      <a href="#${id}" class="card flex items-center justify-between gap-4 px-4 py-3">
        <span class="text-[15px] text-tx-secondary">${esc(k)}</span>
        <span class="fmt-num text-[17px] font-semibold tabular-nums">${sample(v)}</span></a>`).join('')}</div>
    <p class="mt-4 text-[14px] text-tx-tertiary">와이즈리포트 피그마 화면(리포트 · 시장 시그널 · 기업분석 · 종목 발굴 · ETF)에 실제로 쓰인 표기를 모아 정리했어요. 출처가 비어 있는 보기는 설명을 위해 만든 값이에요.</p>
    ${F.map(s => `
      <h2 id="${s.id}" class="h2">${esc(s.title)}</h2>
      <p class="desc">${esc(s.desc)}</p>
      <div class="tbl mt-4">${s.rows.map(([v, d, src]) => `
        <div class="tbl-row grid gap-1 px-4 py-3 md:grid-cols-[360px_minmax(0,1fr)_160px] md:items-center md:gap-4">
          ${s.id === 'align' && ALIGN[v] ? alignBox(ALIGN[v]) : `<p class="fmt-num text-center text-[16px] font-semibold tabular-nums">${sample(v)}</p>`}
          <p class="text-[15px] text-tx-secondary">${esc(d)}</p>
          <p class="text-[13px] text-tx-tertiary md:text-right">${esc(src)}</p>
        </div>`).join('')}</div>
      ${s.fix.length ? `<div class="mt-3 space-y-2">${s.fix.map(([b, g, src]) => `
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-bg-secondary px-4 py-3 text-[15px]">
          <i data-lucide="x" class="h-4 w-4 shrink-0 text-tx-danger"></i><span class="fmt-num text-tx-secondary line-through">${esc(b)}</span>
          <i data-lucide="arrow-right" class="h-4 w-4 shrink-0 text-tx-tertiary"></i><span class="fmt-num font-semibold">${esc(g)}</span>
          ${src ? `<span class="text-[13px] text-tx-tertiary">${esc(src)}</span>` : ''}</div>`).join('')}</div>` : ''}`).join('')}
    ${CHECK.length ? `<h2 id="check" class="h2">피그마에서 확인할 곳</h2>
    <p class="desc">조사하다 발견한, 위 규칙과 다른 곳이에요. 사이트는 규칙대로 적었고 피그마 원본은 아직 그대로예요.</p>
    <ul class="mt-4 space-y-2">${CHECK.map(t => `<li class="flex gap-3 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><i data-lucide="search" class="mt-0.5 h-4 w-4 shrink-0 text-tx-tertiary"></i><span>${esc(t)}</span></li>`).join('')}</ul>` : ''}
    <p class="mt-10 text-[15px] text-tx-secondary">문장 속 숫자 · 말투는 <a class="font-semibold text-tx-brand hover:underline" href="writing.html">UX Writing</a>, 표 칸 부품은 <a class="font-semibold text-tx-brand hover:underline" href="component.html?name=cell-num">Number Cells</a>에서 봐요.</p>`;
  buildToc(); icons();
})();
