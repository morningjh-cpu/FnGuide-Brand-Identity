// Naming Convention 쪽 — 원문 plan/phase-9/04 (2026-12-09 확정, 새로 만드는 서비스용)
(function () {
  const { esc } = WRU;
  // `이름` 을 코드 글꼴로
  const c = s => esc(s).replace(/`([^`]+)`/g, '<code class="font-mono text-[14px] font-semibold text-tx-primary">$1</code>');
  // 표: 머리 + 줄
  const table = (cols, head, rows) => `
    <div class="tbl mt-4">
      <div class="hidden gap-4 px-4 pt-3 md:grid ${cols}">${head.map(h => `<p class="tbl-head px-0">${esc(h)}</p>`).join('')}</div>
      ${rows.map(r => `<div class="tbl-row grid gap-1 px-4 py-3 md:gap-4 ${cols}">${r.map((v, i) => `<p class="${i === 0 ? 'font-semibold' : 'text-[15px] text-tx-secondary'}">${c(v)}</p>`).join('')}</div>`).join('')}
    </div>`;
  const G3 = 'md:grid-cols-[160px_minmax(0,1fr)_minmax(0,1fr)]';
  const G2 = 'md:grid-cols-[160px_minmax(0,1fr)]';

  const PRINCIPLES = [
    ['list-ordered', '정해진 순서', '이름은 `부위 → 대상·역할 → 강도 → 상태` 순서로 붙입니다.'],
    ['case-lower', '소문자와 하이픈', '영문 소문자와 `-` 만 씁니다. 폴더는 `/` 로 나눕니다. 밑줄 · 대문자 · 띄어쓰기는 쓰지 않습니다.'],
    ['book-a', '정해 둔 줄임말만', '줄임말 표에 없는 낱말은 줄이지 않고 영어 낱말 그대로 씁니다.'],
    ['palette', '색 이름 · 값 넣지 않기', '`red` · `14px` 처럼 색이나 값을 이름에 넣지 않습니다. 기초 색과 크기 단계만 예외입니다.'],
    ['layers', '서비스 이름 붙이지 않기', '서비스는 피그마 파일과 저장값 묶음으로 나눕니다. 로고 색 `ic-logo-{서비스}` 만 예외입니다.'],
  ];

  const FORMAT = [
    ['기초 색', '`색-단계` (100~1000 10단계, 필요하면 50 단위 사이 단계를 더함). `white` · `black` 은 고유 색이라 단계 없이 씁니다', '`red-500`, `gray-100`, `gray-150`, `white`'],
    ['투명 기초 색', '`색-단계-alpha-불투명도` (0~100%). `white` · `black` 은 `white-alpha-불투명도`', '`gray-1000-alpha-4` = 4% 불투명, `white-alpha-50`'],
    ['공통 의미 색', '`부위-[역할]-[강도]-[상태]`. 값을 직접 넣지 않고 기초 색에 연결합니다. 맞는 기초 색이 없으면 기초 색을 먼저 추가합니다', '`tx-primary`, `bg-danger-subtle`, `bd-primary-hover`'],
    ['컴포넌트 전용 색', '`부위-컴포넌트-[부분·종류]-[강도]-[상태]`', '`bg-btn-primary-hover`, `tx-tab-selected`'],
    ['차트 색', '`부위-chart-[종류]-번호` (두 자리)', '`bg-chart-01`, `bd-chart-01`, `bg-chart-legend-01`'],
    ['로고 색', '`ic-logo-{서비스}[-primary·secondary]`', '`ic-logo-wisereport`'],
    ['글자 스타일', '`역할/크기-굵기[-tight]`', '`heading/24-bold`, `body/14-regular`'],
    ['간격 · 모서리', '`space-숫자` · `radius-숫자` · `radius-full`', '`space-16`, `radius-8`'],
    ['그림자 · 흐림 · 그라데이션', '`종류/종류-용도[-상태]`', '`shadow/shadow-md`, `blur/blur-card`'],
    ['컴포넌트', '기능 · 역할 이름', '`checkbox`, `input-base`, `dialog-header`'],
    ['화면 전용 컴포넌트', '`화면-역할`', '`home-report-name`'],
    ['아이콘', '`icon/뜻` + `name` 속성(아이콘만, 맨 앞)', '`icon/close`'],
    ['컴포넌트 속성', '`type` · `size` · `state` (이 순서)', '`type=outline, size=md, state=hover`'],
  ];

  const ABBR = [
    ['`bg`', '바탕'], ['`tx`', '글자'], ['`bd`', '테두리'], ['`ic`', '아이콘'],
    ['`btn`', '버튼 (컴포넌트)'], ['`ddl`', '드롭다운 목록 (컴포넌트)'], ['`th`', '표 머리칸 (컴포넌트, HTML `th` 와 같음)'],
  ];

  const MEANING = [
    ['메시지', '`info` · `success` · `warning` · `danger`', '위험 · 삭제 경고 · 입력 오류의 색은 모두 `danger` 입니다.'],
    ['금융 데이터', '`increase` · `decrease` · `flat`', '상승 · 하락 · 보합. 메시지 낱말과 따로 씁니다.'],
  ];

  const STRENGTH = ['subtlest', 'subtler', 'subtle', '기본', 'bold', 'bolder', 'boldest'];

  const STATES = [
    ['기본', '`default`', '색 이름에서는 생략합니다.'],
    ['마우스 올림', '`hover`', ''],
    ['누름', '`pressed`', ''],
    ['초점', '`focus`', '`focused` 는 쓰지 않습니다.'],
    ['선택', '`selected` · `unselected`', '체크박스 · 라디오도 같습니다. `checked` 는 쓰지 않습니다.'],
    ['일부 선택', '`partial`', ''],
    ['비활성', '`disabled`', ''],
    ['오류', '`error`', '컴포넌트 `state` 값에만 씁니다. 색 이름에서는 `danger` 입니다.'],
    ['입력 중 · 입력 끝', '`typing` · `typed`', '입력 컴포넌트에만 씁니다.'],
  ];

  const FOLDERS = [
    ['`base/`', '기초 색', '`base/red/red-500`'],
    ['`semantic/`', '공통 의미 색 (하위 폴더 `background` · `text` · `border` · `icon`)', '`semantic/text/tx-primary`'],
    ['`component/`', '컴포넌트 전용 색 (컴포넌트별 하위 폴더)', '`component/btn/bg-btn-primary-hover`'],
  ];

  const AVOID = [
    ['`bg_primary`', '밑줄을 씀'],
    ['`BtnPrimary`', '대문자를 씀'],
    ['`text-primary`', '`tx` 대신 `text` 를 씀'],
    ['`bg-cp-selected`', '정하지 않은 줄임말 → `bg-chip-selected`'],
    ['`tx-red`', '색 이름을 씀 → `tx-danger`'],
    ['`bg-primary-light`', '`light` 를 강도로 씀 → `bg-primary-subtle`'],
  ];

  const DIFF = [
    ['컴포넌트 줄임말', '`btn` · `ddl` · `cp` · `segbtn` · `th` (와이즈리포트), `button` (FnGuide.com)', '`btn` · `ddl` · `th` 만 줄이고 `chip` · `segmented` 는 풀어 씀'],
    ['위험 색', '`danger` · `error` 둘 다', '색은 `danger`, 컴포넌트 상태는 `error`'],
    ['강도', '`subtle` · `light` · `bold` · `strong` 섞임', '`subtlest` ~ `boldest` 7단계'],
    ['초점 상태', '색 `focus` / 피그마 `focused`', '둘 다 `focus`'],
    ['체크 상태', '`checked` · `selected` 둘 다', '`selected` 하나'],
    ['컴포넌트 전용 색 폴더', '`semantic/button/` 등 `semantic` 아래', '`component/btn/` 처럼 따로'],
    ['차트 색', '`bar-bg-01` (와이즈리포트), `ct-g-01` (FnGuide.com)', '`bg-chart-01`'],
    ['간격 저장값', '없음', '`space-숫자` 로 만듦'],
    ['크기 단계', '`xxs` ~ `lg`', '`xs` ~ `xl` (필요하면 `xxs` · `xxl`)'],
    ['로고 색', '`ic-logo-wisereport` · `ic-logo-fnguide-primary`', '같은 형식'],
  ];

  document.getElementById('naming').innerHTML = `
    <div class="card mt-6 flex gap-3 p-5">
      <i data-lucide="info" class="mt-0.5 h-5 w-5 shrink-0 text-ic-brand"></i>
      <p class="text-[16px] leading-[1.7] text-tx-secondary">이 규칙은 앞으로 <strong class="font-semibold text-tx-primary">새로 만드는 서비스</strong>에 적용합니다. 와이즈리포트와 FnGuide.com은 개발 및 서비스 시기가 서로 다르고 현재 운영 중인 서비스이므로, 기존 네이밍 규칙을 바꾸지 않고 그대로 유지합니다. 새 규칙과 달라지는 부분은 <a class="font-semibold text-tx-brand hover:underline" href="#diff">기존 서비스와 다른 점</a>에 정리했습니다.</p>
    </div>

    <h2 id="principle" class="h2">기본 원칙</h2>
    <div class="mt-4 grid gap-4 sm:grid-cols-2">${PRINCIPLES.map(([ic, t, d]) => `<div class="card p-6"><i data-lucide="${ic}" class="h-5 w-5 text-ic-brand"></i><p class="mt-4 font-semibold">${esc(t)}</p><p class="mt-1 text-[15px] leading-[1.7] text-tx-secondary">${c(d)}</p></div>`).join('')}</div>

    <h2 id="format" class="h2">이름 형식</h2>
    <p class="desc">대괄호 칸은 필요할 때만 채웁니다. 기본 상태는 이름에서 생략합니다.</p>
    ${table(G3, ['구분', '형식', '예'], FORMAT)}
    <p class="mt-3 text-[14px] text-tx-tertiary">${c('글자 역할: `display` · `heading` · `title` · `body` · `label` · `caption`, 표 전용 `table`. 크기 단계: `xs` · `sm` · `md` · `lg` · `xl` (숫자 크기 `size=16` 은 아이콘만).')}</p>

    <h2 id="abbr" class="h2">줄임말</h2>
    <p class="desc">아래 일곱 개만 줄여 씁니다. 나머지는 <code class="font-mono text-[14px] font-semibold text-tx-primary">chip</code> · <code class="font-mono text-[14px] font-semibold text-tx-primary">segmented</code> 처럼 풀어 씁니다.</p>
    ${table(G2, ['줄임말', '뜻'], ABBR)}

    <h2 id="meaning" class="h2">뜻 낱말</h2>
    ${table(G3, ['쓰임', '낱말', '설명'], MEANING)}

    <h2 id="strength" class="h2">강도</h2>
    <p class="desc">기본을 가운데 두고 양쪽으로 세 단계까지 씁니다. 대부분 <code class="font-mono text-[14px] font-semibold text-tx-primary">subtle</code> · 기본 · <code class="font-mono text-[14px] font-semibold text-tx-primary">bold</code> 로 충분합니다. <code class="font-mono text-[14px] font-semibold text-tx-primary">light</code> · <code class="font-mono text-[14px] font-semibold text-tx-primary">mid</code> · <code class="font-mono text-[14px] font-semibold text-tx-primary">strong</code> 은 강도로 쓰지 않습니다.</p>
    <div class="mt-4 flex flex-wrap items-center gap-2">${STRENGTH.map((s, i) => `${i ? '<i data-lucide="chevron-right" class="h-4 w-4 text-ic-gray"></i>' : ''}<span class="rounded-[4px] border ${s === '기본' ? 'border-tx-primary font-semibold' : 'border-bd-light'} px-3 py-1 ${s === '기본' ? 'text-[15px]' : 'font-mono text-[14px] font-semibold'}">${esc(s)}</span>`).join('')}</div>
    <p class="mt-2 text-[14px] text-tx-tertiary">왼쪽일수록 옅고 오른쪽일수록 진합니다.</p>

    <h2 id="state" class="h2">상태</h2>
    <p class="desc">색 이름과 피그마 컴포넌트의 <code class="font-mono text-[14px] font-semibold text-tx-primary">state</code> 값에 같은 낱말을 씁니다. 상태가 겹치면 선택 상태를 먼저 씁니다. 예: <code class="font-mono text-[14px] font-semibold text-tx-primary">bg-checkbox-selected-hover</code></p>
    ${table(G3, ['상태', '낱말', '비고'], STATES)}

    <h2 id="folder" class="h2">색 저장값 폴더</h2>
    <p class="desc">컴포넌트 전용 색은 공통 의미 색으로 안 될 때만 만듭니다.</p>
    ${table(G3, ['폴더', '들어가는 것', '예'], FOLDERS)}

    <h2 id="space" class="h2">간격</h2>
    <p class="desc">간격도 저장값으로 만들어 디자인과 개발이 같은 숫자를 씁니다. 숫자는 px 입니다.</p>
    <div class="mt-4 flex flex-wrap gap-2">${[0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64].map(n => `<span class="rounded-[4px] border border-bd-light px-3 py-1 font-mono text-[14px] font-semibold tabular-nums">space-${n}</span>`).join('')}</div>
    <p class="mt-2 text-[14px] text-tx-tertiary">4의 배수를 기본으로 하고 2 만 예외입니다. 모서리도 같은 방식으로 <code class="font-mono">radius-숫자</code> · <code class="font-mono">radius-full</code> 을 씁니다.</p>

    <h2 id="new" class="h2">새 이름을 붙일 때</h2>
    <ol class="mt-4 space-y-2 text-[16px] leading-[1.7]">
      <li><span class="mr-2 font-bold text-tx-brand tabular-nums">1</span>하는 일을 한 문장으로 적습니다. 예: “카드 제목에 마우스를 올렸을 때 글자색”</li>
      <li><span class="mr-2 font-bold text-tx-brand tabular-nums">2</span>공통 의미 색에서 먼저 찾습니다. 같은 역할이 있으면 그것을 씁니다.</li>
      <li><span class="mr-2 font-bold text-tx-brand tabular-nums">3</span>없을 때만 위 형식으로 새 이름을 만듭니다. 줄임말 · 뜻 · 강도 · 상태 표의 낱말만 씁니다.</li>
      <li><span class="mr-2 font-bold text-tx-brand tabular-nums">4</span>이름 사전에 이름 · 뜻 · 쓰인 곳을 적습니다.</li>
    </ol>
    <p class="mt-6 mb-2 text-[14px] font-semibold text-tx-danger">이렇게 말고</p>
    <ul class="space-y-2">${AVOID.map(([n, why]) => `<li class="flex gap-3 rounded-lg bg-bg-secondary px-4 py-3"><i data-lucide="x" class="mt-1 h-4 w-4 shrink-0 text-tx-danger"></i><div class="min-w-0 text-[16px]">${c(n)}<p class="mt-1 text-[13px] text-tx-primary">${c(why)}</p></div></li>`).join('')}</ul>

    <h2 id="diff" class="h2">기존 서비스와 다른 점</h2>
    <p class="desc">운영 중인 와이즈리포트와 FnGuide.com은 기존 이름을 그대로 유지하며, 새로 만드는 서비스만 오른쪽 규칙을 따릅니다.</p>
    ${table(G3, ['항목', '와이즈리포트 · FnGuide.com (지금)', '새 서비스'], DIFF)}`;
  buildToc(); icons();
})();
