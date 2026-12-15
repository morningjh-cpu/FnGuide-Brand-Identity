// 바뀐 기록 쪽 — 개발 안내서(WiseReport-DS/out/…) 요약
(function () {
  const { esc } = WRU;
  // 12-01 부터 부품 · 글 변경도 적음. 확인된 이력만, 항목에 「옛 → 새 · 영향」(최종안 1-3, plan/phase-6/21)
  // FnGuide.com 바뀐 기록(S-17: 첫 공개부터) — fn-changelog.html
  const FN_LOG = [
    { date: '2026-12-04', title: '사용 규칙 · 한글 이름 검색', tag: '사이트',
      summary: '부품 상세에 원본 화면의 실제 쓰임으로 정한 사용 규칙을 싣고, 툴팁 · 체크박스 같은 한글 이름으로도 검색할 수 있게 했습니다.',
      items: [['사용 규칙', '부품 104개'], ['한글 검색', '부품마다 한글 이름'], ['짝 연결', '와이즈리포트 부품 상세에서도 FnGuide.com 짝으로 이동'], ['토큰 복사', '부품 상세에서 토큰 이름 · 값 클릭으로 복사']] },
    { date: '2026-12-03', title: '피그마 부품 설명서', tag: '부품',
      summary: '피그마 FnGuide 디자인시스템 파일에 부품 설명서를 만들고, 부품 상세의 「피그마 부품 설명서」 단추를 연결했습니다.',
      items: [['부품 설명서', '105장'], ['사용 규칙 근거', '원본 화면 24개 페이지의 실제 쓰임']] },
    { date: '2026-12-02', title: 'Screen Components · Screen States', tag: '부품',
      summary: '한 화면에서만 쓰는 화면 부품을 실제로 동작하는 모습으로 옮기고, 내용을 보여 줄 수 없을 때의 상태 화면 안내를 추가했습니다.',
      items: [['화면 부품', '28종 동작 화면'], ['새 페이지', 'Screen Components · Screen States']] },
    { date: '2026-12-02', title: 'FnGuide.com 디자인시스템 첫 공개', tag: '첫 공개',
      summary: '와이즈리포트와 같은 체계로 FnGuide.com의 기초 값과 공통 부품을 정리했습니다. FnGuide.com 서비스는 라이트 모드만 있습니다.',
      items: [['Foundations', '10개 페이지 · 색 · 글자 · 모양 · 글쓰기'], ['Components', '부품 46개 · 같음 23 · 비슷함 23'], ['검색', 'FnGuide.com 안에서만 검색']] },
  ];
  const LOG = document.body.dataset.page === 'fn-changelog' ? FN_LOG : [
    { date: '2026-12-15', title: 'cell-with-sign 기호 자리 변경', tag: '부품',
      summary: '오른쪽 맞춤 값 칸(align=right · state=present)에서 오름·내림 기호가 칸 왼쪽 끝이 아니라 숫자 바로 옆에 붙도록 바꿨어요.',
      items: [['바뀐 종류', 'align=right · state=present'], ['기호와 숫자 사이', '6px, 둘 다 오른쪽 맞춤']] },
    { date: '2026-12-09', title: '드래그로 텍스트 선택한 바탕색 변경', tag: '색',
      summary: '입력 칸에서 드래그로 텍스트를 선택했을 때 보이는 바탕색(bg-text-selection)을 더 잘 보이게 바꿨어요.',
      items: [['라이트', '#e7e4fc · iris-indigo-200 → #d0cbf9 · iris-indigo-300'], ['다크', '#252341 · iris-indigo-200 → #6a5dcd · iris-indigo-600'], ['부품 연결', 'input-base 의 state=drag']] },
    { date: '2026-12-09', title: 'Naming Convention 페이지 추가', tag: '이름',
      summary: '새로 만드는 서비스가 따를 이름 규칙을 한 페이지에 정리했어요. 운영 중인 와이즈리포트 · FnGuide.com 은 지금 이름을 그대로 써요.',
      items: [['새 페이지', 'Foundations > Naming Convention'], ['이름 순서', '부위 → 대상·역할 → 강도 → 상태'], ['기초 색 단계', '100~1000 기본, 필요하면 50 단위 사이 단계 · white · black 은 고유 색이라 단계 없음'], ['의미 색', '값을 직접 넣지 않고 기초 색에 연결']] },
    { date: '2026-12-01', title: 'Data Formatting 페이지 추가', tag: '글',
      summary: '금액 · 비율 · 날짜 같은 금융 숫자 표기를 한 페이지에 모았어요. 피그마 화면 다섯 묶음(리포트 · 시장 시그널 · 기업분석 · 종목 발굴 · ETF)의 실제 표기를 조사해 정리했어요.',
      items: [['새 페이지', 'Foundations > Data Formatting'], ['정한 규칙', '빈 값 「-」 · 기간 물결 띄어 쓰기 · 소수 기본 2자리'], ['재무 음수', '빼기표 + 빨강, 소수 2자리(-939.50), 지표 하락은 파랑']] },
    { date: '2026-12-01', title: 'service-main 모습 정리', tag: '부품',
      summary: '모양이 같던 default 와 listing 가운데 쓰는 화면이 없던 default 를 지웠어요.',
      items: [['삭제', 'type=default'], ['남은 모습', 'list-view · listing · date-range'], ['기본 모습', 'default → listing'], ['영향', '없음 · 쓰는 화면이 없었어요']] },
    { date: '2026-12-01', title: '플랜 뱃지 색 토큰 추가', tag: '색',
      summary: '서비스 소개의 「가장 많이 선택해요」 뱃지 바탕 색을 토큰으로 만들었어요. 다크 값은 브랜드 바탕과 같은 규칙을 따라요.',
      items: [['새로 추가', '1개 · bg-plan-badge'], ['라이트', '#7e7aff (기초 색에 없어 값 그대로)'], ['다크', '#6a5dcd · iris-indigo-600'], ['부품 연결', '서비스 소개 뱃지 바탕']] },
    { date: '2026-11-26', title: '컬러 토큰 이름 정리 v1', tag: '이름',
      summary: '그때그때 지어 쓰던 색 토큰 이름을 "부위-대상-변형-상태" 규칙 하나로 정리했어요. 색 값은 바뀌지 않아요.',
      items: [['이름만 바뀜', '67개'], ['합침', '4개'], ['새로 추가', '1개 · tx-calendar-holiday'], ['부품 연결 변경', '2곳 · 달력 휴일 글자, 표 하락 아이콘']] },
    { date: '2026-11-26', title: '옆 메뉴 바탕 · 안 쓰는 토큰 정리', tag: '색',
      summary: '옆 메뉴 바탕 전용 회색 gray-light 를 더하고 쓰는 곳이 없는 토큰을 지웠어요.',
      items: [['새로 추가', '1개 · gray-light (#FAFAFB / #18181A)'], ['연결 변경', '2개 · bg-sidemenu-main, bg-sidemenu-sub'], ['삭제', '39개']] },
    { date: '2026-11-25', title: '회색 15단계로 정리', tag: '색',
      summary: '기초 회색을 31단계에서 15단계로 줄였어요. 번호는 메인 색과 같게(0 · 50 · 100 … 900 · 1000) 맞췄고 색은 쓰던 색 가운데서 골랐어요.',
      items: [['회색 단계', '31 → 15'], ['같은 이름인데 색이 바뀐 단계', '8개']] },
    { date: '2026-11-25', title: '다크 모드 색', tag: '다크',
      summary: '다크 모드 값을 새로 설계했어요. 라이트 값과 메인 색 iris-indigo 는 그대로예요.',
      items: [['dark 값 새로 설계', '210개'], ['페이지 바탕', '#0B0C0E'], ['카드 바탕', '#141414'], ['기본 글자', '#E4E6EB']] },
    { date: '2026-11-20', title: '메인 색 iris-indigo 14단계', tag: '색',
      summary: '메인 색을 와이즈리포트 전용 14단계(50 ~ 1000)로 다시 만들었어요.',
      items: [['단계', '14개 · 50 100 150 200 250 300 350 400 500 600 700 800 900 1000']] },
  ];
  document.getElementById('log').innerHTML = `<ol class="relative mt-12 border-l border-bd-light">` + LOG.map((e, i) => `
    <li class="relative pb-12 pl-6 last:pb-0 md:pl-8">
      <span class="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-bg-brand' : 'bg-bd-default'}" aria-hidden="true"></span>
      <h2 id="log-${i}" class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[20px] font-bold tracking-[-0.01em]" data-toc="${esc(e.date)} ${esc(e.title)}">
        <time class="text-[15px] font-semibold tabular-nums text-tx-tertiary" datetime="${e.date}">${e.date}</time>${esc(e.title)}
        <span class="rounded bg-bg-secondary px-1.5 py-0.5 text-[12px] font-semibold text-tx-secondary">${esc(e.tag)}</span>
      </h2>
      <p class="mt-2 text-[16px] text-tx-secondary">${esc(e.summary)}</p>
      <dl class="mt-4 grid gap-px overflow-hidden rounded-xl border border-bd-light bg-bd-light sm:grid-cols-2">
        ${e.items.map(([k, v], j) => `<div class="bg-bg-primary px-4 py-3 ${j === e.items.length - 1 && j % 2 === 0 ? 'sm:col-span-2' : ''}"><dt class="text-[13px] text-tx-tertiary">${esc(k)}</dt><dd class="mt-0.5 text-[15px] font-semibold tabular-nums">${esc(v)}</dd></div>`).join('')}
      </dl>
    </li>`).join('') + `</ol>`;
  buildToc(); icons();
})();
