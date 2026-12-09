// 페이지 부품(Patterns) — 피그마 「📘 부품 설명」 8. 페이지 부품 · 9. 배너 · 7-2. 요소(2026-12-01, plan/phase-6/17)를 사이트로 옮김
// data/components.js 뒤에 읽음. 묶음(WR_COMP_SECTIONS)에 tier: 'pattern' 을 붙여 더하고, 부품은 WR_COMPONENTS 에 같은 꼴로 더함
// → 들어가는 곳(in) · 묶기(merge) · 이전/다음 · 찾기 · 쓰는 저장값이 공통 부품과 똑같이 동작. 위 메뉴 Patterns(app.js)가 tier 로 거름
// 부품 칸: { s, name, title?, desc, props, do, dont, tok, in?, merge?, tag? } — tag: '개발 오픈 후 적용' · '어드민 배너' · '화면 미사용'
// 페이지 안 조각(요소)은 s: 'element' + in: [큰 부품] 으로 넣으면 (들어가는 큰 부품이 없는 페이지 조각은 s: 'p-element' = Patterns › 요소 · 부품 안 조각) 큰 부품 쪽 아래 「들어 있는 요소」 표로 나옴(목록 · 메뉴에선 빠짐)
(function () {
  const W = window;
  // 쓰임새 묶음 — 사용자(12-01): 「페이지별로 그 안에 있는 부품을 정리하는 개념이 아니라 쓰임새로 정리」. 부품 줄의 옛 페이지 묶음(p-main 등)은 아래 PAGE_TO_USE 로 옮김
  const SECTIONS = [
    { id: 'p-data', name: 'Data Display', note: '서비스 데이터를 보여 주는 부품이에요. 홈 카드, 막대 · 선 차트, 일정 캘린더처럼 숫자와 일정을 한눈에 보게 해요.' },
    { id: 'p-billing', name: 'Plans & Billing', note: '플랜을 비교해 고르고 결제와 결제 수단을 관리하는 부품이에요. 디자인시스템에는 미리 준비해 두고, 개발에는 오픈 후 적용해요.' },
    { id: 'p-info', name: 'Notices & Promotions', note: '공지 · 서비스 소개 · 배너처럼 소식과 혜택을 알리는 부품이에요.' },
    { id: 'p-element', name: 'Screen Component Parts', note: '화면 부품 안에 들어가거나 여러 화면에서 함께 쓰는 작은 조각이에요. 보통 혼자 쓰지 않아요.' },
  ];
  const PAGE_TO_USE = { 'p-main': 'p-data', 'p-report': 'p-data', 'p-screener': 'p-data', 'p-signal': 'p-data', 'p-analysis': 'p-data', 'p-schedule': 'p-data', 'p-member': 'p-data', 'p-pay': 'p-billing', 'p-board': 'p-info', 'p-banner': 'p-info' };
  W.WR_COMP_SECTIONS.push(...SECTIONS.map(s => ({ ...s, group: s.name, tier: 'pattern' })));
  // 부품 — 묶음마다 채워 나감(진행 순서: plan 0~13)
  const N = null;
  const ITEMS = [
    // ── 1단계: popover(Components 의 popover 묶음에 더함, 2026-12-01) ──
    { s: 'popover', name: 'calendar', desc: '날짜나 기간을 고르는 달력 판이에요. 리포트 · 부가정보의 기간 필터를 누르면 열려요.', props: [['type', 'range · date · calendar-month']],
      do: ['기간 필터를 누르면 열어요. 기간은 range, 하루는 date, 달 단위는 calendar-month 예요.', '오늘 이후처럼 고를 수 없는 날짜는 흐리게 막아 둬요.'], dont: ['달력 없이 날짜를 글자로만 받지 않아요.'],
      tok: { 색: 'bd-btn-ot-primary · bd-ddl-box · bd-primary · bg-btn-fill-primary · bg-btn-ot-primary · bg-calendar-range · bg-primary · ic-brand · ic-primary · ic-tertiary · tx-btn-fill-primary · tx-btn-ot-primary · tx-calendar-range-unselected · tx-disabled · tx-inverse · tx-primary · tx-sidemenu-selected · tx-text', 글자: 'body/14-semibold-tight · caption/12-medium', 모서리: 'radius-4 · radius-6 · radius-8', 그림자: 'shadow/shadow-lg' } },
    { s: 'popover', name: 'select-page-count', desc: '한 쪽에 몇 쪽짜리 리포트를 볼지 고르는 판이에요. 직접입력을 고르면 범위를 적는 칸이 열려요.', props: [['type', 'default · direct-input']],
      do: ['리포트 목록 위 페이지수 필터를 누르면 열어요.'], dont: ['페이지수를 고르는 곳 말고는 쓰지 않아요.'],
      tok: { 색: 'bd-btn-ot-primary · bd-ddl-box · bd-primary · bd-subtle · bg-btn-fill-primary · bg-btn-ot-primary · bg-primary · bg-secondary · divider-gap · ic-brand · tx-btn-fill-primary · tx-btn-ot-primary · tx-inverse · tx-label · tx-primary · tx-sidemenu-selected · tx-text', 글자: 'body/14-medium-tight · caption/12-medium', 모서리: 'radius-4 · radius-6', 그림자: 'shadow/shadow-md' } },
    { s: 'p-schedule', name: 'monthly-select', into: 'event-calendar', desc: '부가정보 일정에서 달을 넘겨 고르는 줄이에요. 화살표로 한 달씩 넘기고 오늘을 누르면 이번 달로 돌아와요.', props: [],
      do: ['달 단위로 넘겨 보는 화면 맨 위에 써요.'], dont: ['날짜 하나를 고르는 곳에는 쓰지 않아요. 그때는 calendar 예요.'],
      tok: { 색: 'bd-btn-ot-primary · bd-tab · bd-tab-unselected · bg-btn-ot-primary · bg-primary · ic-menu-default · tx-btn-ot-primary · tx-count · tx-text', 글자: 'caption/12-medium', 모서리: 'radius-6', 그림자: N } },
    { s: 'element', name: 'search-dropdown-list', in: ['service-search-bar'], desc: '검색 결과 판(searchbar-keyword-new) 안의 결과 한 줄이에요. 판 전체가 아니라 줄 하나의 모양 — 종목 이름 · 코드 · 시장 표시, 베스트 애널리스트 표시, 더보기 줄 — 을 다뤄요. 리포트와 ETF 화면에서 써요.',
      props: [['text · num · same-keyword · first', '글자 (기본: 산업 · 028050 · 동원 · (주))'], ['state', 'default · hover'], ['type', 'none-keyword · sub-text · none-sub · more-btn'], ['tag', 'false · true'], ['best-analyst', 'false · true']],
      do: ['검색어와 같은 글자는 브랜드 색으로 보여 줘요.', '결과가 없으면 none-keyword 로 "일치하는 검색 결과가 없습니다."를 보여 줘요.'], dont: ['결과가 없을 때 빈 판으로 두지 않아요.'],
      tok: { 색: 'bg-code · bg-primary · bg-row-hover · bg-tag-brand · bg-tag-market-5 · ic-warning · tx-brand · tx-description · tx-link · tx-tag-market-3 · tx-text · tx-ticker · tx-tooltip', 글자: 'body/14-medium', 모서리: 'radius-4 · radius-8', 그림자: N } },
    { s: 'popover', name: 'select-event', desc: '일정 종류를 체크로 고르는 판이에요. 부가정보 › 이벤트 일정 화면에서 「이벤트 구분」을 누르면 열리고 고른 뒤 「적용하기」로 달력을 거르고 「취소」로 닫아요.', props: [],
      do: ['전체 선택으로 한 번에 켜고 끌 수 있게 둬요.'], dont: ['일정 색 점을 일정 종류와 다르게 섞지 않아요.'],
      tok: { 색: 'bd-btn-ot-primary · bd-ddl-box · bd-primary · bg-btn-fill-primary · bg-btn-ot-primary · bg-ddl · bg-primary · cp-dot-purple · cp-dot-red · cp-dot-teal · cp-dot-unselected · cp-dot-yellow · divider-gap · tx-btn-fill-primary · tx-btn-ot-primary · tx-ddl', 글자: 'caption/12-medium', 모서리: 'radius-10 · radius-2 · radius-6', 그림자: 'shadow/shadow-md' } },
    { s: 'element', name: 'calendar-m-btn', in: ['calendar', 'select-page-count'], desc: '달력 · 페이지수 판 안에서 달이나 범위를 고르는 칸이에요.', props: [['state', 'default · hover · disabled · selected']],
      do: ['고른 칸은 selected 로 채워 보여 줘요.'], dont: ['판 밖에서 일반 버튼으로 쓰지 않아요.'], tok: { 색: 'bd-btn-ot-primary · bg-btn-fill-primary · bg-primary · tx-btn-fill-primary · tx-disabled · tx-primary', 글자: N, 모서리: 'radius-3', 그림자: N } },
    { s: 'element', name: 'dropdown-input', in: ['calendar', 'select-page-count'], desc: '달력 · 페이지수 판 위쪽의 값 칸이에요. 지금 고르는 칸은 테두리가 브랜드 색으로 바뀌어요.', props: [['state', 'unselected · selected'], ['type', 'date · fix-text']],
      do: ['지금 값을 넣는 칸만 selected 로 보여 줘요.'], dont: ['판 밖에서 일반 입력 칸으로 쓰지 않아요. 그때는 input-base 예요.'], tok: { 색: 'bd-light · tx-primary · tx-sidemenu-selected', 글자: N, 모서리: 'radius-4', 그림자: N } },
    // ── 2단계: 메인 (2026-12-01) ──
    { s: 'p-main', name: 'main-home', title: 'Main Home', site: true, desc: '메인 화면의 카드예요. 한 종목이 담긴 ETF 를 보여 주는 카드(etf-holdings)와 목표주가가 바뀐 리포트를 보여 주는 카드(target-price)가 있어요. 피그마에서는 home-card-etf-holdings · home-card-target-price 두 부품이에요.',
      props: [['type (사이트 묶음)', 'etf-holdings · target-price — 피그마에서는 부품 이름으로 골라요'], ['state', 'default · hover · active(target-price 만)']],
      do: ['메인 화면 카드 영역에 정해진 크기로 나란히 놓아요.', '카드 안 줄은 home-list-item · home-tx-author-area 같은 요소를 그대로 써요.'], dont: ['카드 안 줄 수를 넘치게 늘리지 않아요. 더 보기는 링크로 넘겨요.'],
      tok: { 색: 'bd-card-hover · bd-main-card · bd-symbol · bg-card-hover · bg-primary · divider-light · ic-increase · ic-on-color · ic-ui · tx-cell · tx-description · tx-increase · tx-label · tx-primary · tx-tertiary · tx-text · tx-text-light', 글자: 'body/14-medium', 모서리: 'radius-6 · radius-full', 그림자: N },
      merge: [['home-card-etf-holdings', 'type = etf-holdings'], ['home-card-target-price', 'type = target-price']] },
    { s: 'p-main', name: 'home-card-etf-holdings', into: 'main-home', desc: '한 종목(예: SK하이닉스)이 담긴 ETF 와 7일 수익률을 보여 주는 메인 카드예요.', props: [['state', 'default · hover']], do: ['종목 하나에 ETF 3줄까지 보여 줘요.'], dont: ['ETF 가 아닌 목록에 빌려 쓰지 않아요.'], tok: { 색: 'bd-card-hover · bd-main-card · bg-primary · divider-light · tx-cell · tx-description · tx-increase · tx-label · tx-tertiary', 글자: N, 모서리: 'radius-6', 그림자: N } },
    { s: 'p-main', name: 'home-card-target-price', into: 'main-home', desc: '목표주가가 바뀐 리포트를 종목 · 목표주가 · 작성자로 보여 주는 메인 카드예요. 누르면 고른 상태(active)가 돼요.', props: [['state', 'default · active · hover']], do: ['오르면 빨강 세모, 내리면 파랑 세모로 목표주가 변화를 보여 줘요.'], dont: ['목표주가 숫자 없이 카드만 두지 않아요.'], tok: { 색: 'bd-card-hover · bd-main-card · bd-symbol · bg-card-hover · bg-primary · ic-increase · ic-on-color · ic-ui · tx-description · tx-primary · tx-text · tx-text-light', 글자: N, 모서리: 'radius-full', 그림자: N } },
    { s: 'p-main', name: 'home-service-ready-area', desc: '아직 준비 중인 서비스를 메인에서 알리는 띠 영역이에요. 뒤 내용을 흐리게 비치고(blur-card) 가운데 안내 카드를 띄워요.', props: [],
      do: ['준비 중인 서비스를 미리 알릴 때만 써요.'], dont: ['열린 서비스의 배너로 쓰지 않아요. 그때는 Patterns › 배너예요.'], tok: { 색: 'bg-primary', 글자: N, 모서리: N, 그림자: 'blur/blur-card' } },
    { s: 'element', name: 'membership-blur-area', in: ['main-home'], desc: '로그인 전에 회원만 볼 수 있는 내용을 흰 안개(blur-membership)로 가리고 그 위에 로그인 · 가입 안내 카드를 띄우는 영역이에요. 05 기업분석에서 써요.', props: [],
      do: ['회원만 볼 수 있는 내용을 가릴 때 써요.'], dont: ['내용을 완전히 지우지 않아요. 흐리게 비쳐 무엇이 있는지는 보이게 해요.'], tok: { 색: 'bd-btn-ot-primary · bg-btn-fill-primary · bg-btn-ot-primary · bg-primary · ic-secondary · tx-btn-fill-primary · tx-btn-ot-primary · tx-description · tx-primary', 글자: N, 모서리: 'radius-6 · radius-8', 그림자: 'blur/blur-card · blur/blur-membership' } },
    { s: 'element', name: 'home-list-item', in: ['main-home'], desc: '메인 카드 안의 목록 한 줄이에요. 리포트 줄(report-list)과 ETF 줄(symbol-list)이 있고 마우스를 올리면 바탕이 연해져요.', props: [['comp', '글자 (기본: 삼성전자)'], ['type', 'report-list · symbol-list'], ['state', 'default · hover'], ['symbol', 'true · false']], do: ['카드 안에서 같은 꼴 줄을 이어 놓아 써요.'], dont: ['카드 밖에 한 줄만 떼어 쓰지 않아요.'], tok: { 색: 'bg-ui-hover · tx-cell · tx-date · tx-increase · tx-inverse · tx-link · tx-text', 글자: N, 모서리: 'radius-6 · radius-10 · radius-full', 그림자: N } },
    { s: 'element', name: 'home-report-name', in: ['home-list-item'], desc: '목록 줄 안에서 리포트 이름을 보여 주는 줄이에요. 본문 제한 · 베스트 애널리스트 · 속보 표시가 앞에 붙을 수 있어요.', props: [['type', 'default · lock-contents · best-analyst · flash'], ['state', 'default · hover']], do: ['리포트 성격에 맞는 표시 하나만 앞에 붙여요.', '마우스를 올리면 리포트 이름만 색이 바뀌고 밑줄이 생겨요. 앞 표시는 그대로예요.'], dont: ['표시를 두 개 넘게 겹쳐 붙이지 않아요.'], tok: { 색: 'bg-tag · ic-caution · ic-warning · tx-badge · tx-text · tx-text-hover', 글자: 'caption/11-medium', 모서리: 'radius-4', 그림자: N } },
    { s: 'element', name: 'home-tx-author-area', in: ['main-home'], desc: '목표주가 카드 아래의 작성자 · 증권사 줄이에요. 날짜를 켜면 오른쪽 끝에 붙어요.', props: [['date', 'false · true']], do: ['작성자와 증권사 사이는 점으로 나눠요.'], dont: ['증권사 이름을 줄여 쓰지 않아요.'], tok: { 색: 'ic-ui · tx-description · tx-text-light', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'home-house-list-item', in: ['main-home'], desc: '증권사 이름 줄이에요. 증권사 로고(symbol)를 앞에 붙일 수 있어요.', props: [['symbol', 'true · false']], do: ['로고가 있는 증권사만 symbol 을 켜요.'], dont: ['로고 대신 임의의 아이콘을 넣지 않아요.'], tok: { 색: 'ic-on-color · tx-text-light', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'home-tx-target-price', in: ['main-home'], desc: '목표주가 숫자예요. 올랐으면 빨강 세모(up), 내렸으면 파랑 세모(down)가 앞에 붙어요.', props: [['type', 'up · down']], do: ['변화 방향에 맞는 type 을 골라요.'], dont: ['세모 없이 색만 바꾸지 않아요.'], tok: { 색: 'ic-decrease · ic-increase · tx-primary', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'symbol-box', in: ['main-home'], desc: '종목 로고 상자예요. 로고가 없으면 no-data 그림으로 바뀌어요.', props: [['type', 'corp'], ['state', 'default · no-data']], do: ['로고가 없을 때는 no-data 를 써요.'], dont: ['다른 종목 로고로 대신 채우지 않아요.'], tok: { 색: 'bd-symbol · ic-on-color · ic-ui-bold', 글자: N, 모서리: 'radius-full', 그림자: N } },
    { s: 'element', name: 'tx-updown-data', in: ['main-home', 'home-list-item'], desc: '오름 · 내림을 색과 기호로 붙여 보여 주는 숫자예요. 세모가 붙는 icon 꼴과 +/- 기호를 쓰는 text 꼴이 있고 크기는 13~16이에요.', props: [['type', 'icon · text'], ['data', 'up · down · flat'], ['size', '16 · 15 · 14 · 13']],
      do: ['오르면 빨강, 내리면 파랑 상태를 골라 써요.'], dont: ['글자 색만 바꿔 오르내림을 흉내 내지 않아요.'], tok: { 색: 'ic-decrease · ic-increase · tx-decrease · tx-flat · tx-increase', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'service-tag', in: ['home-report-name', 'cell-text-link'], desc: '리포트 이름 앞에 붙는 작은 표시예요. 플랜 상태(membership), 리포트 성격(report), 검색 범위(search) 세 무리가 있어요.', props: [['type', 'membership · report · search'], ['state', 'using · reservation · cancel-holding · cancel · lock-content · tag-stock · tag-subject-contents · tag-subject · tag-author · flash · award']],
      do: ['리포트가 어떤 것인지 짧게 알릴 때 써요.'], dont: ['10 부가정보의 일정 표시(service-tag, 부가정보)와는 이름만 같은 다른 부품이에요. 섞어 쓰지 않아요.'], tok: { 색: 'bg-search-tag-author · bg-search-tag-subject · bg-success · bg-tag · bg-tag-brand · bg-warning · ic-caution · ic-warning · tx-badge · tx-caption · tx-info · tx-link · tx-search-tag-author · tx-search-tag-subject · tx-warning', 글자: 'caption/11-medium · label/13-medium-tight', 모서리: 'radius-4', 그림자: N } },
    { s: 'element', name: 'flash', in: ['home-report-name', 'cell-text-link'], desc: '방금 들어온 속보 리포트에 붙는 번개 표시예요.', props: [['size', '16']], do: ['새로 들어온 속보에만 붙여요.'], dont: ['강조용 장식으로 빌려 쓰지 않아요.'], tok: { 색: 'ic-caution · ic-warning', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'home-service-ready', in: ['membership-blur-area'], desc: '준비 중 · 로그인 안내를 담는 유리 카드예요. 흰 카드(white)와 로그인 · 회원가입 단추가 있는 카드(membership-service)가 있어요.', props: [['type', 'white · membership-service']], do: ['안내 문구와 버튼으로 짧게 써요.'], dont: ['긴 설명을 넣지 않아요.'], tok: { 색: 'bd-btn-ot-primary · bg-btn-fill-primary · bg-btn-fill-secondary · bg-btn-ot-primary · ic-secondary · tx-btn-fill-primary · tx-btn-fill-secondary · tx-btn-ot-primary · tx-description · tx-primary', 글자: N, 모서리: 'radius-6 · radius-8', 그림자: 'blur/blur-card' } },
    { s: 'element', name: 'home-chart-bubble', in: ['chart'], desc: '메인 차트의 거품(원) 하나예요. 값이 클수록 원이 크고 진해요(01 > 02 · 03 > 04 · 05 > 기타).', props: [['type', 'bubble-01 · bubble-02 · bubble-03 · bubble-04 · bubble-05 · bubble-etc-s · bubble-etc-xs']], do: ['값 순서대로 01 부터 크기를 골라 써요.'], dont: ['차트 밖 장식으로 쓰지 않아요.'], tok: { 색: 'bubble-bg-01 · bubble-bg-02 · bubble-bg-03 · bubble-bg-04 · bubble-bg-05 · bubble-bg-etc · bubble-tx-01 · bubble-tx-02 · bubble-tx-03 · bubble-tx-04 · bubble-tx-05 · bubble-tx-etc', 글자: 'body/14-medium · title/16-semibold', 모서리: 'radius-full', 그림자: N } },
    // ── 3단계: 리포트 (2026-12-01) ──
    { s: 'p-report', name: 'filter-items', desc: '리포트 목록 위에서 기간 · 산업 · 제공사 · 페이지수 조건을 한 줄로 고르는 필터 줄이에요. 날짜 상자와 글자 고르기 상자는 공통 부품(box-date-select · box-text-select)을 그대로 써요.', props: [['reset', 'true · false']],
      do: ['목록을 거르는 조건을 한 줄로 모아 둬요.', '조건을 하나라도 바꾸면 초기화(reset)를 보여 줘요.'], dont: ['조건이 많다고 두 줄로 늘이지 않아요. 그때는 condition-folding 이에요.'],
      tok: { 색: 'bd-segbtn-area · bd-select · bg-area-hover · bg-segbtn-area · bg-segbtn-selected · bg-segbtn-unselected · bg-select · ic-inverse · ic-menu-selected · ic-select · ic-ui-light · tx-segbtn-selected · tx-segbtn-unselected · tx-select · tx-select-label · tx-text-selected', 글자: 'body/13-medium-tight · body/14-medium-tight', 모서리: 'radius-4 · radius-full', 그림자: N } },
    { s: 'p-report', name: 'condition-folding', desc: '조건이 많을 때 「조건 선택 펼치기 / 접기」로 조건 영역을 열고 닫는 글자 단추예요. 04 시장 시그널 · 03-α 스크리너에서도 써요.', props: [['state', 'default · hover'], ['icon', 'true · false'], ['fold', 'false · true']],
      do: ['조건이 한 줄을 넘을 때 접어서 써요.'], dont: ['조건이 적은 곳에 굳이 접기를 두지 않아요.'], tok: { 색: 'ic-menu-selected · ic-menu-selected-hover · tx-text-selected · tx-text-selected-hover', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-element', name: 'modal-check-label', desc: '필터 창에서 체크로 여러 항목을 고르는 라벨이에요. 1단(굵게 · 보통), 2단(접기 · 펼치기), 3단 하위 항목이 있어요. 옆 메뉴의 섹터 추가에서도 써요.', props: [['type', '1d-bold · 1d-regular · 2d-fold · 2d-unfold · 3d-sub']],
      do: ['여러 개를 고를 수 있는 목록에 써요.'], dont: ['하나만 고르는 곳에는 쓰지 않아요. 그때는 radio 예요.'], tok: { 색: 'bd-primary · bg-primary · bg-ui-select · ic-inverse · ic-quaternary · ic-ui · tx-primary', 글자: 'body/14-semibold', 모서리: 'radius-2', 그림자: N } },
    { s: 'element', name: 'report-search', in: ['service-search-bar'], site: true, desc: '리포트 화면 맨 위의 검색이에요. 평소 검색 줄(search-field), 눌렀을 때 열리는 최근 검색어 · 인기 키워드 판(searchbar-focus), 글자를 넣으면 뜨는 결과 판(searchbar-keyword-new)으로 이어져요. 피그마에서는 세 부품이에요.',
      props: [['type (사이트 묶음)', 'field · focus · keyword — 피그마에서는 부품 이름으로 골라요']], do: ['리포트 화면 맨 위 검색에 써요.', '결과 판에서는 종목명 · 작성자 · 제목 · 제목·본문 표시로 어디서 찾았는지 알려 줘요.'], dont: ['홈 검색에는 쓰지 않아요. 그때는 home-search-bar 예요.'],
      tok: { 색: 'bd-btn-ot-secondary · bd-ddl-box · bd-default · bd-select · bd-tag · bg-btn-ot-secondary · bg-row-hover · bg-search-tag-author · bg-search-tag-subject · bg-select · bg-tag-brand · divider-gap · ic-ui · tx-brand · tx-caption · tx-description · tx-link · tx-search-tag-author · tx-search-tag-subject · tx-select · tx-select-label · tx-text · tx-ticker', 글자: 'body/14-medium', 모서리: 'radius-4 · radius-8 · radius-full', 그림자: 'shadow/shadow-md' },
      merge: [['search-field', 'type = field'], ['searchbar-focus', 'type = focus'], ['searchbar-keyword-new', 'type = keyword']] },
    { s: 'p-report', name: 'search-field', into: 'report-search', desc: '리포트 화면 맨 위의 검색 줄이에요. 오른쪽에 리포트 스크리너로 가는 단추가 붙어요.', props: [], do: ['종목 · 작성자 · 제목을 한 칸에서 찾게 해요.'], dont: ['단추를 검색창 안으로 넣지 않아요.'], tok: { 색: 'bd-select · ic-ui · tx-brand · tx-placeholder', 글자: N, 모서리: 'radius-full', 그림자: N } },
    { s: 'p-report', name: 'searchbar-focus', into: 'report-search', desc: '검색 줄을 누르면 열리는 판이에요. 최근 검색어(× 로 하나씩, 전체 삭제로 모두 지움)와 인기 키워드를 보여 줘요.', props: [['type', 'history · history-keyword'], ['data', 'false · true']], do: ['최근 검색어가 없으면 "최근 검색한 내용이 없어요."를 보여 줘요.'], dont: ['검색어를 지우는 × 를 빼지 않아요.'], tok: { 색: 'bd-ddl-box · bd-tag · bg-primary · ic-ui · tx-caption · tx-description · tx-select-label · tx-text', 글자: N, 모서리: 'radius-4 · radius-8 · radius-full', 그림자: 'shadow/shadow-md' } },
    { s: 'p-report', name: 'searchbar-keyword-new', into: 'report-search', desc: '검색어를 넣으면 뜨는 결과 판이에요. 종목 · 작성자 · 제목 · 제목·본문 결과를 표시와 함께 보여 주고 결과가 없으면 안내를 띄워요.', props: [['type', 'all · stock-keyword · no-data-title-body · no-data · compact-stock']], do: ['검색어와 같은 글자는 브랜드 색으로 보여 줘요.'], dont: ['결과가 없을 때 빈 판으로 두지 않아요.'], tok: { 색: 'bd-ddl-box · bg-row-hover · bg-search-tag-author · bg-search-tag-subject · bg-tag-brand · divider-gap · tx-brand · tx-description · tx-link · tx-search-tag-author · tx-search-tag-subject · tx-text · tx-ticker', 글자: 'body/14-medium', 모서리: 'radius-4 · radius-8', 그림자: 'shadow/shadow-md' } },
    { s: 'p-element', name: 'report-name', desc: '리포트 뷰어 맨 위의 어두운 제목 줄이에요. 제목 아래에 종목 · 업종 · 증권사 · 작성자 · 날짜가 붙고 오른쪽 북마크로 저장해요.', props: [], do: ['리포트 제목을 한 줄로 보여 줄 때 써요.'], dont: ['목록 줄로 쓰지 않아요.'], tok: { 색: 'bg-report-viewer · ic-secondary · ic-unselected · tx-inverse · tx-report-description', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-report', name: 'report-summary', site: true, desc: '리포트 요약 화면의 조각이에요. 관련 리포트 줄(label-list-item), 기준을 적는 한 줄(summary-item), 차트 옆 세로 눈금(ruler)이 있어요. 피그마에서는 세 부품이에요.',
      props: [['type (사이트 묶음)', 'label-list-item · summary-item · ruler']], do: ['요약 화면에서 정해진 순서로 써요.'], dont: ['다른 화면 목록에 빌려 쓰지 않아요.'], tok: { 색: 'divider-gap · ic-ui-bold · tx-body · tx-date · tx-error · tx-text', 글자: N, 모서리: N, 그림자: N },
      merge: [['label-list-item', 'type = label-list-item'], ['summary-item', 'type = summary-item'], ['ruler', 'type = ruler']] },
    { s: 'p-report', name: 'label-list-item', into: 'report-summary', desc: '요약 화면의 관련 리포트 한 줄이에요. 제목이 길면 말줄임으로 자르고 날짜를 붙여요.', props: [], do: ['제목은 한 줄로 잘라 보여 줘요.'], dont: ['날짜를 빼지 않아요.'], tok: { 색: 'divider-gap · tx-date · tx-text', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-report', name: 'summary-item', into: 'report-summary', desc: '요약 숫자의 기준을 적는 작은 한 줄이에요.', props: [], do: ['숫자를 어떻게 셌는지 짧게 적어요.'], dont: ['본문처럼 길게 쓰지 않아요.'], tok: { 색: 'tx-body', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-report', name: 'ruler', into: 'report-summary', desc: '요약 차트 옆의 세로 눈금이에요.', props: [], do: ['차트 높이에 맞춰 써요.'], dont: ['구분선으로 빌려 쓰지 않아요.'], tok: { 색: 'tx-error', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'summary-tooltip', in: ['tooltip'], desc: '리포트 요약을 마우스로 짚으면 뜨는 말풍선이에요. 핵심 세 줄을 점 목록으로 보여 줘요. 그림자는 shadow-sm 이에요.', props: [], do: ['요약을 짧게 미리 보여 줄 때 써요.'], dont: ['꼭 알아야 할 정보를 말풍선에만 두지 않아요.'], tok: { 색: 'bd-tooltip-summary · bg-area · tx-text', 글자: N, 모서리: 'radius-6', 그림자: 'shadow/shadow-sm' } },
    { s: 'p-report', name: 'table-report', site: true, desc: '리포트 목록 표예요. 전체(all), 기업(company), 많이 보는 리포트(hot) 세 가지가 있고, 종목 · 투자의견 · 목표주가 열이 들어가요. 피그마에서는 table-default-all · company · hot 세 부품이에요(company 는 11 내 관심에서도 써요).',
      props: [['type (사이트 묶음)', 'all · company · hot']], do: ['목록 종류에 맞는 표를 골라 써요.', '숫자 열(목표주가 · 페이지)은 오른쪽으로 맞춰요.'], dont: ['열을 마음대로 빼거나 순서를 바꾸지 않아요.'],
      tok: { 색: 'bd-light · bg-row-hover · bg-table-th · bg-tag · bg-tag-market-1 · divider-gap · ic-caution · ic-decrease · ic-flat · ic-increase · ic-new · tx-cell · tx-increase · tx-link · tx-text · tx-th', 글자: 'body/14-regular-tight · caption/11-medium · table/13-medium', 모서리: 'radius-4 · radius-6', 그림자: N },
      merge: [['table-default-all', 'type = all'], ['table-default-company', 'type = company'], ['table-default-hot', 'type = hot']] },
    { s: 'p-report', name: 'table-default-all', into: 'table-report', desc: '전체 리포트 목록 표예요.', props: [], do: ['발간일 최신순으로 보여 줘요.'], dont: ['열 순서를 바꾸지 않아요.'], tok: { 색: 'bg-table-th · tx-cell · tx-th', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-report', name: 'table-default-company', into: 'table-report', desc: '기업 리포트 목록 표예요. 종목명과 EPS 열이 들어가요.', props: [], do: ['종목명을 누르면 기업 화면으로 옮겨 가요.'], dont: ['열 순서를 바꾸지 않아요.'], tok: { 색: 'bg-table-th · tx-cell · tx-link · tx-th', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-report', name: 'table-default-hot', into: 'table-report', desc: '많이 보는 리포트 표예요. 순위와 조회 수 열이 들어가요.', props: [], do: ['순위 열을 맨 앞에 둬요.'], dont: ['열 순서를 바꾸지 않아요.'], tok: { 색: 'bg-table-th · tx-cell · tx-th', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-element', name: 'middle-type', desc: '업종처럼 두 단계로 된 항목을 펼쳐서 체크로 고르는 묶음이에요. 위 항목을 체크하면 아래 항목도 함께 체크돼요.', props: [['open', 'true · false']], do: ['하위 항목이 있는 분류를 고를 때 써요.'], dont: ['한 단계뿐인 목록에는 쓰지 않아요. 그때는 modal-check-label 이에요.'], tok: { 색: 'bd-primary · bg-primary · bg-ui-select · ic-inverse · ic-ui · tx-primary', 글자: N, 모서리: 'radius-2', 그림자: N } },
    { s: 'element', name: 'service-main', in: ['service-tab'], desc: 'service-tab 의 큰 탭 줄이에요. 오른쪽에 개수 · 보기 개수 · 기간이 붙는 세 가지 꼴(list-view · listing · date-range)이 있어요.', props: [['type', 'list-view · listing · date-range']], do: ['화면에 맞는 오른쪽 정보를 골라 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-tab-selected · tx-count · tx-linetab-selected · tx-linetab-unselected', 글자: 'body/14-bold-tight', 모서리: N, 그림자: N } },
    { s: 'element', name: 'main-menu', in: ['service-tab'], desc: 'service-tab 의 큰 탭 묶음(전체 · 기업 · 산업 …)이에요.', props: [], do: ['고른 탭은 밑줄로 보여 줘요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-tab-selected · tx-linetab-selected · tx-linetab-unselected', 글자: 'body/14-bold-tight', 모서리: N, 그림자: N } },
    { s: 'element', name: 'sub-menu', in: ['service-tab'], desc: 'service-tab 아래의 작은 탭 줄이에요.', props: [], do: ['큰 탭에 딸린 세부 분류를 보여 줘요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-tab · bg-select-sub · bg-tab-fill-primary-selected · bg-tab-unselected · tx-tab-selected · tx-tab-unselected', 글자: N, 모서리: 'radius-4', 그림자: N } },
    { s: 'element', name: 'img/new-label', in: ['tab'], desc: '탭 이름 옆에 붙는 NEW 표시예요.', props: [], do: ['새로 생긴 탭에만 붙여요.'], dont: ['오래된 메뉴에 남겨 두지 않아요.'], tok: { 색: 'ic-brand', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'dropdown-focus-type', in: ['report-search'], desc: '검색 줄을 눌렀을 때 열리는 판의 칸이에요. 최근 검색어 없음(none) · 있음(history) · 인기 키워드(popular) 세 가지예요.', props: [['type', 'none · history · popular']], do: ['searchbar-focus 판 안에서 위아래로 쌓아 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-select · bd-tag · bg-primary · bg-select · ic-ui · tx-caption · tx-description · tx-select · tx-select-label · tx-text', 글자: N, 모서리: 'radius-4 · radius-full', 그림자: N } },
    { s: 'element', name: 'search-code-new', in: ['search-dropdown-list'], desc: '검색 결과 줄 오른쪽의 종목 코드 표시예요. 코드 둘(code-2), 하나(code-1), 제공사 상자(provider)가 있어요.', props: [['type', 'code-2 · code-1 · provider']], do: ['결과 줄 오른쪽 끝에 둬요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-tag · bg-code · divider-vertical · tx-ticker', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'bookmark', in: ['report-name'], desc: '리포트를 저장하는 북마크 단추예요. 누르면 채워진 모양(selected)으로 바뀌어요.', props: [['state', 'default · hover · selected']], do: ['누를 때마다 저장과 해제가 바뀌게 해요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'ic-flash · ic-unselected', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-element', name: 'cell-summary', desc: '요약을 담는 표 칸이에요. 리포트(cell-summary), 기업(cell-summary-comp), 비즈니스 현황(cell-summary-business) 세 가지가 있어요. 03 리포트 · 05 기업분석 · 06 섹터분석 표에서 써요.', props: [], do: ['요약은 점 목록 세 줄 안으로 써요.'], dont: ['칸 안에 긴 문단을 넣지 않아요.'], tok: { 색: 'ic-ui-bold · tx-body · tx-link · tx-text', 글자: 'body/14-regular · body/14-semibold-tight', 모서리: N, 그림자: N },
      merge: [['cell-summary-comp', '기업 · cell-summary-comp'], ['cell-summary-business', '비즈니스 현황 · cell-summary-business']] },
    { s: 'element', name: 'cell-summary-comp', into: 'cell-summary', desc: '종목 이름과 코드가 붙는 요약 표 칸이에요.', props: [], do: ['기업 요약 표에서 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'tx-body · tx-link · tx-text', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'cell-summary-business', into: 'cell-summary', desc: '비즈니스 현황 요약 표 칸이에요.', props: [], do: ['비즈니스 현황 표에서 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'tx-body', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'sub-part/2', in: ['middle-type'], desc: 'middle-type 안의 하위 항목 한 줄이에요.', props: [], do: ['위 항목 아래에 들여 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-primary · bg-ui-select · ic-inverse · tx-primary', 글자: N, 모서리: 'radius-2', 그림자: N } },

    // ── 4단계: 리포트 스크리너 (2026-12-01) ──
    { s: 'p-screener', name: 'condition-item', desc: '리포트 스크리너의 조건 판 하나예요. 희소성 · 시장 관심 · 추정치 변화 · 컨센서스 경신 · 투자주체 · 단기 주가 등락 여섯 가지가 있고 조건을 켜면 판 전체가 고른 상태(active)로 바뀌어요.', props: [['type', '희소성 · 시장의 관심 · 추정치 · 컨센서스 · 투자주체 · 단기 주가 (6가지)'], ['active', 'false · true']],
      do: ['체크 · 스위치 · 숫자 칸으로 조건을 정하게 해요.', '켠 조건이 하나라도 있으면 판을 active 로 보여 줘요.'], dont: ['조건 줄을 따로 떼어 다른 화면 필터로 쓰지 않아요. 그때는 filter-items 예요.'],
      tok: { 색: 'bd-card-hover · bd-input · bd-input-focus · bd-light · bg-area · bg-card-hover · bg-input-focus · bg-primary · bg-switch-selected · bg-switch-unselected · ic-ui · tx-brand · tx-label · tx-primary · tx-text', 글자: N, 모서리: 'radius-4 · radius-8 · radius-full', 그림자: N } },
    { s: 'element', name: 'condition-item-all', in: ['condition-item'], desc: '스크리너 조건 판을 여러 개 나란히 담는 묶음이에요.', props: [['active', 'false · true']], do: ['조건 판을 같은 너비로 나란히 놓아요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-light · bg-area', 글자: N, 모서리: 'radius-8', 그림자: N } },
    { s: 'element', name: 'input-spinner', in: ['condition-item'], desc: '숫자를 올리고 내려 고르는 작은 칸이에요. 누르면 테두리가 브랜드 색으로 바뀌어요.', props: [['state', 'default · hover · focus (6가지)']], do: ['개월 · 건 · % 같은 숫자 조건에 써요.'], dont: ['긴 글자를 넣지 않아요.'], tok: { 색: 'bd-input · bd-input-focus · bg-input-focus · bg-primary · tx-primary', 글자: N, 모서리: 'radius-4', 그림자: N } },
    { s: 'element', name: 'input-item', in: ['condition-item'], desc: '조건 문장 안에 들어가는 숫자 칸이에요.', props: [], do: ['문장 중간에 숫자만 넣어요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-input · bg-primary · tx-primary', 글자: N, 모서리: 'radius-4', 그림자: N } },
    { s: 'element', name: 'check-select-item', in: ['condition-item'], desc: '체크 상자와 글자가 붙은 한 칸이에요(예: 기관 · 외국인).', props: [], do: ['여러 개를 함께 고를 수 있는 값에 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-primary · bg-ui-select · tx-text', 글자: N, 모서리: 'radius-2', 그림자: N } },
    { s: 'element', name: 'bullet-label', in: ['condition-item'], desc: '조건 줄 앞의 점 이름표예요(예: · 투자의견 변화).', props: [], do: ['조건 줄 맨 앞에 둬요.'], dont: ['제목으로 쓰지 않아요.'], tok: { 색: 'ic-ui · tx-label', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'switch-item', in: ['condition-item'], desc: '작은 스위치와 글자가 붙은 한 칸이에요(예: 상향 · 하향).', props: [], do: ['둘 중 하나를 켜는 조건에 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bg-switch-selected · bg-switch-unselected · tx-text', 글자: N, 모서리: 'radius-full', 그림자: N } },
    // ── 5단계: 시장 시그널 ──
    { s: 'element', name: 'back-btn', in: ['btn-uiform'], desc: '상세 화면 맨 위에서 이전 화면으로 돌아가는 글자 단추예요. 06 섹터분석에서도 써요.', props: [['state', 'default · hover']], do: ['상세 화면 맨 위 왼쪽에 둬요.'], dont: ['브라우저 뒤로 가기와 다른 곳으로 보내지 않아요.'], tok: { 색: 'ic-brand · ic-ui-bold · tx-brand · tx-text', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-element', name: 'corp-name', desc: '시그널 화면의 종목 이름 줄이에요. 이름 옆에 종목코드 · 시장 · 업종이 붙어요.', props: [], do: ['화면 맨 위에서 어떤 종목인지 알릴 때 써요.'], dont: ['목록 줄로 쓰지 않아요.'], tok: { 색: 'divider-vertical · tx-description · tx-primary', 글자: N, 모서리: N, 그림자: N } },
    // 사용자(12-01): signal-chart · chart/combo-sparse 를 chart 로 묶고 signal-area 는 안 요소로
    { s: 'p-signal', name: 'chart', site: true, desc: '화면 안에 들어가는 차트 상자예요. 시장 시그널의 막대 차트(오르면 빨강 · 내리면 파랑)와 ETF 의 막대 + 선 겹침 차트가 있어요. 막대에 마우스를 올리면 값이 떠요. 오름 · 내림 구간을 칠하는 띠(signal-area)가 안에 들어가요. 피그마에서는 m-chart-box-2 · m-chart-box-3 · chart/combo-sparse 세 부품이에요.',
      props: [['type (사이트 묶음)', 'm-chart-box-2 · m-chart-box-3 · chart/combo-sparse']], do: ['막대 위에 값을, 아래에 이름을 적어요.', '오름은 빨강, 내림은 파랑으로 써요.'], dont: ['칸 수를 맞추려고 빈 차트를 넣지 않아요.'], tok: { 색: 'ic-increase-chart · ic-decrease-chart · tx-increase-chart · tx-decrease-chart · divider-gap · divider-light · tx-description', 글자: N, 모서리: N, 그림자: N },
      merge: [['m-chart-box-2', '차트 2개 · m-chart-box-2'], ['m-chart-box-3', '차트 1개 · m-chart-box-3'], ['chart/combo-sparse', '막대 + 선 차트 · chart/combo-sparse']] },
    { s: 'p-signal', name: 'signal-chart', into: 'chart', site: true, desc: '제공사별 투자의견 · 목표주가 변동을 막대로 보여 주는 차트 상자예요. 오르면 빨강, 내리면 파랑 막대이고 막대에 마우스를 올리면 값이 떠요. 피그마에서는 차트 2개(m-chart-box-2) · 1개 넓게(m-chart-box-3) 두 부품이에요.',
      props: [['type (사이트 묶음)', 'm-chart-box-2 · m-chart-box-3']], do: ['막대 위에 값을, 아래에 제공사 이름을 적어요.'], dont: ['칸 수를 맞추려고 빈 차트를 넣지 않아요.'], tok: { 색: 'bd-light · divider-gap · divider-light · ic-decrease-chart · ic-increase-chart · ic-ui-light · tx-decrease-chart · tx-description · tx-increase-chart · tx-text', 글자: N, 모서리: 'radius-10', 그림자: N },
      merge: [['m-chart-box-2', '차트 2개 · m-chart-box-2'], ['m-chart-box-3', '차트 1개 · m-chart-box-3']] },
    { s: 'p-signal', name: 'm-chart-box-2', into: 'signal-chart', desc: '차트 두 개를 나란히 담는 상자예요.', props: [], do: ['상향 · 하향처럼 짝이 되는 차트에 써요.'], dont: ['빈 차트를 넣지 않아요.'], tok: { 색: 'ic-decrease-chart · ic-increase-chart', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-signal', name: 'm-chart-box-3', into: 'signal-chart', desc: '차트 하나를 넓게 담는 상자예요.', props: [], do: ['제공사가 많을 때 넓게 써요.'], dont: ['빈 차트를 넣지 않아요.'], tok: { 색: 'ic-decrease-chart · ic-increase-chart', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-signal', name: 'signal-table', site: true, desc: '시장 시그널 표예요. 목표주가(1) · EPS(2) · 투자의견(3) 상하향을 이전 값과 현재 값, 변동률로 보여 주고 표 아래에 비교 기준을 적어요. 피그마에서는 table-default-1 · 2 · 3 세 부품이에요.',
      props: [['type (사이트 묶음)', 'table-default-1 · 2 · 3']], do: ['오른 값 앞에는 빨강 세모를 붙여요.', '표 아래 설명으로 비교 기준을 꼭 밝혀요.'], dont: ['열 순서를 바꾸지 않아요.'], tok: { 색: 'bg-row-hover · bg-tag-market-1 · divider-gap · divider-light · ic-increase · tx-cell · tx-description · tx-tag-market-1 · tx-th · tx-th-selected', 글자: N, 모서리: N, 그림자: N },
      merge: [['table-default-1', '목표주가 · table-default-1'], ['table-default-2', 'EPS · table-default-2'], ['table-default-3', '투자의견 · table-default-3']] },
    { s: 'p-signal', name: 'table-default-1', into: 'signal-table', desc: '목표주가 상하향 표예요.', props: [], do: ['발간일 최신순으로 보여 줘요.'], dont: ['열 순서를 바꾸지 않아요.'], tok: { 색: 'tx-cell · tx-th', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-signal', name: 'table-default-2', into: 'signal-table', desc: 'EPS 상하향 표예요.', props: [], do: ['발간일 최신순으로 보여 줘요.'], dont: ['열 순서를 바꾸지 않아요.'], tok: { 색: 'tx-cell · tx-th', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-signal', name: 'table-default-3', into: 'signal-table', desc: '투자의견 상하향 표예요.', props: [], do: ['발간일 최신순으로 보여 줘요.'], dont: ['열 순서를 바꾸지 않아요.'], tok: { 색: 'tx-cell · tx-th', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'signal-area', in: ['chart'], site: true, desc: '차트의 오름(up) · 내림(down) 구간을 칠하는 띠예요. 그라데이션 gradient-increase · gradient-decrease 를 써요. 피그마에서는 up · down 두 부품이에요.', props: [['type (사이트 묶음)', 'up · down']], do: ['오름은 up, 내림은 down 을 써요.'], dont: ['다른 강조 바탕으로 빌려 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N },
      merge: [['up', '오름 · up'], ['down', '내림 · down']] },
    { s: 'p-signal', name: 'up', into: 'signal-area', desc: '오름 구간 띠예요(gradient-increase).', props: [], do: ['상승 차트 영역에 써요.'], dont: ['다른 곳에 빌려 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-signal', name: 'down', into: 'signal-area', desc: '내림 구간 띠예요(gradient-decrease).', props: [], do: ['하락 차트 영역에 써요.'], dont: ['다른 곳에 빌려 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'bar/cell-dow-nup', in: ['signal-table'], desc: '표 칸 안에서 상향 · 하향 비율을 빨강 · 파랑 막대 하나로 보여 줘요.', props: [], do: ['비율 숫자와 함께 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'ic-decrease · ic-increase', 글자: N, 모서리: N, 그림자: N } },
    // ── 6단계: 기업분석 · 섹터 · 종목 발굴 · ETF ──
    { s: 'p-analysis', name: 'comp-search', desc: '기업분석 맨 위의 종목 검색 · 정보 영역이에요. 종목 이름 · 코드 · 시장 · 업종과 PER · PBR 같은 핵심 지표를 보여 주고 내려가면 한 줄로 줄어든 꼴(compact)로 바뀌어요. 09 ETF 에서도 써요.', props: [['type', 'default · compact']],
      do: ['기업분석 화면 맨 위에서 한 번 써요.'], dont: ['한 화면에 두 번 두지 않아요.'], tok: { 색: 'bd-light · bd-select · divider-gap · divider-vertical · ic-ui · ic-ui-light · tx-description · tx-label · tx-placeholder · tx-primary', 글자: N, 모서리: 'radius-10 · radius-full', 그림자: 'shadow/shadow-md' } },
    { s: 'element', name: 'comp-info', in: ['comp-search'], desc: '종목 정보 줄이에요. 로고 · 이름 · 시장 정보와 지표 칸이 들어 있어요. 관심 아이콘(snb-menu-favorite-icons)도 이 안에 들어가요.', props: [['type', 'stock · compact (8가지)']], do: ['comp-search 안에서 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'divider-gap · divider-vertical · ic-ui-light · tx-description · tx-label · tx-primary', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'bg-multifactor', in: ['chart'], desc: '베타 · 변동성 · 밸류 같은 12개 지표를 한 그림으로 보여 주는 멀티팩터 그래프예요. 05 기업분석에서 써요.', props: [], do: ['지표 값을 12각형 위에 이어 그려요.'], dont: ['지표 수를 바꾸지 않아요.'], tok: { 색: 'divider-light · ic-brand · tx-label', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: '12-polygon', in: ['bg-multifactor'], desc: '멀티팩터 그래프의 12각형 눈금이에요.', props: [], do: ['bg-multifactor 안에서 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'divider-light', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-element', name: 'analysis-info', desc: '섹터 동향에서 업종 등락을 알려 주는 알약 표시예요. 오르면 빨강(up), 내리면 파랑(down)이에요. 06 섹터분석에서 써요.', props: [['type', 'up · down']], do: ['업종 이름과 등락률을 함께 적어요.'], dont: ['등락 방향과 색을 다르게 쓰지 않아요.'], tok: { 색: 'bg-ui-hover · tx-decrease · tx-increase', 글자: N, 모서리: 'radius-full', 그림자: N } },
    { s: 'p-element', name: 'current-card', desc: '지표 하나를 크게 보여 주는 카드예요. 변화 값(원 · %)을 함께 붙일 수 있어요. 06 섹터분석 · 09 ETF 에서 써요.', props: [['type', 'default · with-change']], do: ['카드 하나에 지표 하나만 담아요.'], dont: ['여러 지표를 한 카드에 섞지 않아요.'], tok: { 색: 'bd-light · bg-secondary · divider-vertical · tx-description · tx-increase · tx-label · tx-primary', 글자: N, 모서리: 'radius-10', 그림자: N } },
    { s: 'p-analysis', name: 'cf-list-sub', desc: '종목 발굴의 기관투자자 목록 한 칸이에요. 고르면 이름이 브랜드 색으로 바뀌어요. 없으면 "기관투자자가 없어요."를 보여 줘요. 07 종목 발굴에서 써요.', props: [['state', 'default · hover · selected · empty']], do: ['보유 종목 수와 최다 보유 종목을 함께 적어요.'], dont: ['목록이 비었을 때 빈 칸으로 두지 않아요.'], tok: { 색: 'bg-secondary · tx-brand · tx-description · tx-text', 글자: N, 모서리: 'radius-6', 그림자: N } },
    { s: 'p-analysis', name: 'chart/combo-sparse', into: 'chart', desc: 'ETF 화면의 월간 거래량(막대)과 거래대금(선)을 겹쳐 그린 차트예요. 왼쪽 축은 거래량, 오른쪽 축은 거래대금이에요. 막대에 마우스를 올리면 그 달 값이 떠요.', props: [], do: ['단위를 두 축 위에 적어요.'], dont: ['한 축에 단위가 다른 두 값을 섞지 않아요.'], tok: { 색: 'divider-gap · ic-decrease-chart · ic-increase-chart · tx-description · tx-text', 글자: N, 모서리: 'radius-10', 그림자: N } },




    // 7단계 부가정보 (피그마 08 부가정보)
    // 사용자(12-01): cal-cell · monthly-select 를 event calendar 로 묶음
    { s: 'p-schedule', name: 'event-calendar', title: 'event calendar', site: true, desc: '부가정보 일정 달력이에요. 달을 고르는 판(monthly-select)과 하루 칸(cal-cell)으로 이뤄져요. 칸 안에는 일정 칩 · 날짜가 들어가요. 피그마에서는 두 부품이에요.', props: [['type (사이트 묶음)', 'monthly-select · cal-cell']],
      do: ['오늘 날짜는 브랜드 색 동그라미로 표시해요.', '칸에 일정이 넘치면 「+n개 더보기」로 줄여요.'], dont: ['한 주의 칸 높이를 일정 수에 맞춰 다르게 하지 않아요.'], tok: { 색: 'bd-primary · bg-calendar-range · bg-brand · tx-inverse · cp-bg-* · cp-tx-*', 글자: N, 모서리: N, 그림자: N },
      merge: [['monthly-select', '달 고르기 · monthly-select'], ['cal-cell', '하루 칸 · cal-cell']] },
    { s: 'p-schedule', name: 'cal-cell', into: 'event-calendar', desc: '월간 달력의 하루 칸이에요. 위 오른쪽에 날짜를, 아래에 그날 일정 칩을 쌓아요. 칩이 넘치면 「+n개 더보기」로 줄여요. 지난달 · 다음 달 날짜 칸은 회색 바탕(disabled)이에요.', props: [['type', 'is-event · empty · disabled']],
      do: ['칩은 세 줄까지 보이고 나머지는 「+n개 더보기」로 묶어요.', '오늘 날짜는 date 의 today(브랜드 색 동그라미)로 표시해요.'], dont: ['칸 높이를 일정 수에 맞춰 늘리지 않아요. 한 주의 칸 높이는 같아요.'], tok: { 색: 'bd-primary · bg-calendar-range', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-schedule', name: 'chip', site: true, desc: '부가정보 일정을 색으로 나눠 보여 주는 칩이에요. 달력 위에서 일정 종류를 켜고 끄는 칩(cal-main-chip)과 주간 달력에 종목별로 놓이는 칩(event-chip-weekly)이 있어요. 피그마에서는 두 부품이에요.', props: [['type (사이트 묶음)', 'cal-main-chip · event-chip-weekly']],
      do: ['일정 종류마다 정해진 색(빨강 IPO · 초록 유상증자 · 보라 경제 …)을 그대로 써요.'], dont: ['같은 화면에서 한 종류에 두 색을 쓰지 않아요.'], tok: { 색: 'cp-bg-* · cp-dot-* · cp-tx-* · tx-secondary · tx-text-mid · tx-tag', 글자: N, 모서리: N, 그림자: N },
      merge: [['cal-main-chip', '일정 종류 칩 · cal-main-chip'], ['event-chip-weekly', '주간 일정 칩 · event-chip-weekly']] },
    { s: 'p-schedule', name: 'cal-main-chip', into: 'chip', desc: '달력 위에서 일정 종류(IPO · 유상증자 · 경제 · EB · FB · SB)를 켜고 끄는 칩이에요. 점 · 이름 · 건수가 들어가요. 끄면 회색(unselected)이 돼요.', props: [['type', 'red · green · purple · blue · teal · yellow · unselected'], ['state', 'selected · selected-hover · unselected · unselected-hover']],
      do: ['건수는 지금 보이는 기간의 일정 수예요.'], dont: ['끈 칩을 목록에서 빼지 않아요. 회색으로 남겨 다시 켤 수 있게 해요.'], tok: { 색: 'cp-bg-* · cp-dot-* · cp-tx-* · cp-bg-unselected · tx-unselected · tx-count · tx-secondary · tx-text-mid', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-schedule', name: 'event-chip-weekly', into: 'chip', desc: '주간 달력에 놓이는 종목 일정 칩이에요. 시장 · 종목 이름 · 일정 내용을 세 줄로 보여 줘요. 마우스를 올리면 색이 진해져요.', props: [['type', '배당 · 상호변경 · 유상/무상 증자 · 실적 · 합병/분할 감자 · IR · 액면변경'], ['state', 'default · hover']],
      do: ['종목 이름이 길면 말줄임(…)으로 한 줄에 맞춰요.', '실적 · IR 은 시각을 함께 적어요(예: 실적발표 · 09:00).'], dont: ['일정 종류와 다른 색을 쓰지 않아요.'], tok: { 색: 'cp-bg-*-light · cp-dot-*-light · cp-tx-* · bg-info-list · bd-bold · tx-tag · tx-text-mid', 글자: N, 모서리: 'radius-10', 그림자: N } },
    { s: 'element', name: 'service-tag-schedule', in: ['chip'], desc: 'IPO 일정의 상장 단계를 보여 주는 표시예요. 수요예측 → 상장 예정 → 납입 → 상장 진행중 → 상장 대기 → 상장 완료 순서로 색이 바뀌고 옆에 기간을 적어요. 피그마 이름은 service-tag 라서 사이트에서는 이름을 나눴어요.', props: [['state', 'scheduled-for-listing · forecast · unselect · listing-in-progress · listing-completed · pending-listing · pending-listing-2']],
      do: ['기간은 2026.08.01 ~ 2026.08.12 꼴로, 하루면 날짜 하나만 적어요.'], dont: ['리포트 이름 앞 표시(service-tag)와 섞어 쓰지 않아요.'], tok: { 색: 'cp-bg-yellow-light · cp-bg-yellow · cp-bg-red · cp-bg-violet-hover · cp-bg-unselected · tx-warning · tx-increase · tx-tag · tx-secondary', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'event-chip', in: ['cal-cell', 'event-calendar'], desc: '달력 칸 안의 일정 한 줄이에요. 이름과 건수를 양 끝에 두고 넘친 일정은 「+n개 더보기」(more-chip)로 보여 줘요.', props: [['type', 'purple · blue · teal · red · violet · green · yellow · more-chip'], ['state', 'default · hover']],
      do: ['건수는 「8건」처럼 숫자 뒤에 「건」을 붙여요.'], dont: ['한 칸에 같은 종류 칩을 두 번 놓지 않아요.'], tok: { 색: 'cp-bg-* · cp-tx-* · tx-description · bg-primary-hover', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'date', in: ['cal-cell', 'event-calendar'], desc: '달력 칸의 날짜 숫자예요. 오늘은 브랜드 색 동그라미, 다른 달 날짜는 흐린 글자예요.', props: [['type', 'default · disabled · today']],
      do: ['오늘 날짜에만 today 를 써요.'], dont: ['고른 날짜 표시로 빌려 쓰지 않아요.'], tok: { 색: 'tx-text · tx-calendar-range-unselected · bg-brand · tx-inverse', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'swiper-set', in: ['monthly-select', 'event-calendar'], desc: '달력의 이전 · 다음 기간으로 넘기는 단추 한 쌍이에요. 왼쪽 · 오른쪽 swiper 두 개를 붙여 놓았어요.', props: [],
      do: ['달력 제목(연 · 월) 옆에 둬요.'], dont: ['한쪽만 떼어 쓰지 않아요.'], tok: { 색: 'bg-primary · bd-tab-unselected · ic-ui', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'swiper', in: ['swiper-set'], desc: 'swiper-set 안의 화살표 단추 하나예요.', props: [['type', 'left · right']],
      do: ['swiper-set 안에서 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bg-primary · bd-tab-unselected · ic-ui', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'bullet-icon', in: ['chip', 'service-tag-schedule'], desc: '일정 종류 색을 보여 주는 8px 점이에요.', props: [['type', 'red · green · teal · blue · purple · yellow · gray']],
      do: ['칩 · 범례의 글자 앞에 둬요.'], dont: ['상태 알림 점으로 빌려 쓰지 않아요.'], tok: { 색: 'cp-dot-* · cp-dot-unselected', 글자: N, 모서리: N, 그림자: N } },





    // 8단계 회원가입 · 마이페이지 (피그마 10 회원가입)
    { s: 'p-member', name: 'input-case', desc: '입력 칸(input-base) 아래에 오류 · 성공 · 조건 확인 · 남은 시간 같은 안내 글을 붙인 묶음이에요. 로그인 · 가입 · 아이디 찾기 · 이용권 등록 화면에서 상황마다 한 가지를 골라 써요.', props: [['type', 'default · error-pw · error-id · error-login · success · default-message · validation-multi · validation · validation-error · only-time · comment-time · change-password']],
      do: ['오류 글은 무엇을 고치면 되는지까지 적어요(예: 5-12자의 영문, 숫자만 사용 가능합니다.).', '남은 시간은 오른쪽 끝에, 오류 글은 왼쪽에 둬요.'], dont: ['안내 글을 입력 칸 위에 두지 않아요.', '성공 글을 빨간색으로 쓰지 않아요.'], tok: { 색: 'bg-input · bg-input-error · bd-input · bd-input-error · tx-error · tx-positive · tx-caption · tx-link', 글자: N, 모서리: 'radius-8', 그림자: N } },
    { s: 'p-element', name: 'field-label', desc: '입력 칸 위의 이름표예요. 꼭 넣지 않아도 되는 칸은 「(선택)」을 함께 적어요. 크기는 입력 칸 크기에 맞춰 골라요.', props: [['size', 'sm · md · lg · xlg'], ['sub-text', 'true · false']],
      do: ['「(선택)」은 필수가 아닌 칸에만 붙여요.'], dont: ['필수 칸에 「(필수)」를 따로 적지 않아요. 선택 칸만 표시해요.'], tok: { 색: 'tx-primary · tx-caption', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-member', name: 'tx-login-link', desc: '로그인 화면 아래의 글자 링크예요(아이디 찾기 · 비밀번호 찾기 · 회원가입). 마우스를 올리면 진해져요.', props: [['state', 'default · hover · disabled']],
      do: ['여러 개를 나란히 둘 때는 세로 줄로 나눠요.'], dont: ['밑줄이나 색을 더하지 않아요.'], tok: { 색: 'tx-tertiary · tx-primary · tx-disabled', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'validation-check', in: ['input-case'], desc: '비밀번호 조건(영문 · 숫자 · 특수문자 · 길이 · 비연속성, 비밀번호 일치)을 채웠는지 보여 주는 글자와 체크예요. 채우면 초록으로 바뀌어요.', props: [['state', 'checked · unchecked']],
      do: ['조건 이름은 짧게 적어요(예: 8-20자 이내).'], dont: ['안 채운 조건을 빨간색으로 쓰지 않아요. 회색으로 둬요.'], tok: { 색: 'tx-positive · tx-caption', 글자: N, 모서리: N, 그림자: N } },








    // 9단계 결제 — 이전 버전(피그마 14 결제 14828:73528). 오픈 후 판은 10단계(같은 p-pay 구역, -new)
    { s: 'p-pay', name: 'card-plan', desc: '플랜을 고르는 카드예요. 이름 · 가격 · 들어 있는 서비스를 보여 줘요. 고른 카드는 보라 테두리와 체크로 표시해요. 추천 · 구독중 · 변경예약 뱃지를 붙일 수 있어요.', props: [['state', 'active · inactive · disabled'], ['badge', 'recommended · subscribed · scheduled · none']],
      do: ['할인 중이면 원래 가격을 줄을 그어 함께 보여 줘요.', '고를 수 없는 플랜은 disabled(회색 바탕)로 둬요.'], dont: ['한 화면에서 두 카드를 함께 active 로 두지 않아요.'], tok: { 색: 'bd-card-default · bd-card-selected · bg-primary · bg-secondary · tx-primary · tx-disabled · bg-ui-select', 글자: N, 모서리: 'radius-14', 그림자: N } },
    { s: 'p-pay', name: 'card-payment', site: true, desc: '결제 · 플랜 관리 화면의 카드예요. 결제 전 금액을 보여 주는 요약(card-payment-summary), 지금 쓰는 플랜(card-my-plan), 등록한 결제 수단(card-payment-method) 세 가지예요. 피그마에서는 세 부품이에요.', props: [['type (사이트 묶음)', 'card-payment-summary · card-my-plan · card-payment-method']],
      do: ['금액은 「132,000원」처럼 쉼표와 「원」을 붙여 적어요.'], dont: ['결제 금액을 브랜드 색 말고 다른 색으로 강조하지 않아요.'], tok: { 색: 'bg-info-list · bg-info-card · bd-card-default · divider-light · tx-brand · tx-primary · tx-secondary · tx-quaternary', 글자: N, 모서리: 'radius-10 · radius-14 · radius-16', 그림자: N },
      merge: [['card-payment-summary', '결제 요약 · card-payment-summary'], ['card-my-plan', '내 플랜 · card-my-plan'], ['card-payment-method', '결제 수단 · card-payment-method']] },
    { s: 'p-pay', name: 'card-payment-summary', into: 'card-payment', desc: '결제 전에 고른 플랜 · 공급가액 · 부가세 · 총 결제금액과 동의 체크를 보여 주는 카드예요. [필수] 동의에 체크해야 결제 단추가 켜져요. 이미 구독 중이면 restricted 꼴로 안내해요.', props: [['type', 'default · single · restricted']],
      do: ['[필수] · [고지] · [선택]을 글 앞에 적어요.'], dont: ['[필수] 동의 전에 결제 단추를 켜 두지 않아요.'], tok: { 색: 'bg-info-list · bg-info-card · divider-light · tx-brand · tx-secondary · tx-tertiary', 글자: N, 모서리: 'radius-16', 그림자: N } },
    { s: 'p-pay', name: 'card-my-plan', into: 'card-payment', desc: '플랜 관리에서 지금 쓰는 플랜을 보여 주는 카드예요. 이용 기간 · 결제 금액 · 결제 수단과 다음 결제 예정을 적어요. 구독이 없으면 플랜 살펴보기로 안내해요.', props: [['type', 'monthly · yearly · 1day · empty1 · empty2 · empty3']],
      do: ['다음 결제 예정은 카드 아래에 작게 적어요.'], dont: ['1일 이용권에는 결제 수단 · 결제 예정을 적지 않아요.'], tok: { 색: 'bg-info-card · bg-tag-brand · tx-tag-accent · tx-quaternary · divider-light', 글자: N, 모서리: 'radius-16', 그림자: N } },
    { s: 'p-pay', name: 'card-payment-method', into: 'card-payment', desc: '등록한 카드 한 장이에요. 카드 이름 · 종류와 삭제 · 변경 글자 단추, 현재 사용 중 · 결제 실패 표시가 들어가요.', props: [['status', 'in-use · failed · none'], ['delete', 'true · false'], ['change', 'true · false']],
      do: ['결제가 실패한 카드에는 결제 실패 표시를 붙여요.'], dont: ['현재 사용 중인 카드에 삭제 단추를 두지 않아요.'], tok: { 색: 'bd-card-default · bg-primary · tx-primary · tx-quaternary · tx-text-light', 글자: N, 모서리: 'radius-10', 그림자: N } },
    { s: 'p-pay', name: 'modal-cancel-plan', desc: '구독 해지 · 즉시 해지를 확인하는 창이에요. 해지할 상품 · 종료 예정일(즉시 해지는 환불 예상 금액까지)과 유의사항을 보여 줘요. 아래 두 단추로 고르게 해요.', props: [['type', 'default · immediate']],
      do: ['되돌릴 수 없는 내용은 빨간 글로 적어요.', '단추 글은 「네, 구독 해지 할게요」처럼 할 일을 그대로 적어요.'], dont: ['단추 글을 「확인 · 취소」로만 적지 않아요.'], tok: { 색: 'bd-ddl-box · bg-primary · divider-light · tx-description · tx-error · tx-brand', 글자: N, 모서리: 'radius-10', 그림자: 'shadow-xl' } },
    { s: 'p-pay', name: 'notice-list', desc: '결제 · 결제 수단 화면 아래의 유의사항 목록이에요. 제목(show-title)과 안쪽 여백(padding)을 켜고 끌 수 있어요.', props: [['show-title', 'true · false'], ['padding', 'true · false']],
      do: ['메뉴 위치는 [설정 > 쿠폰]처럼 대괄호로 묶고 브랜드 색으로 적어요.'], dont: ['한 줄에 두 가지 내용을 넣지 않아요.'], tok: { 색: 'tx-secondary · tx-description · tx-brand · ic-ui', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-pay', name: 'segment-filter-plan', desc: '플랜 화면 맨 위에서 월간 · 연간 · 1일을 고르는 단추 묶음이에요. 1일 이용권이 없는 화면은 daily-none(월간 · 연간)을 써요.', props: [['selected', '1 · 2 · 3 · daily-none']],
      do: ['고른 기간에 맞춰 아래 플랜 카드 가격을 바꿔요.'], dont: ['기간 말고 다른 거르기에 빌려 쓰지 않아요. 그때는 segment-filter 예요.'], tok: { 색: 'bg-segbtn-area · bd-segbtn-area · bg-segbtn-selected · tx-segbtn-selected · tx-segbtn-unselected', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'plan-list', in: ['card-plan'], desc: '플랜 카드 안의 서비스 한 줄이에요. 체크 아이콘과 서비스 이름이에요.', props: [], do: ['서비스가 여러 개면 「 · 」로 이어 적어요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'tx-secondary · ic-brand', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'price-row', in: ['card-plan'], desc: '플랜 가격이에요. 할인 중이면 원래 가격을 줄 그어 옆에 둬요.', props: [['discounted', 'true · false']], do: ['할인 가격을 앞에, 원래 가격을 뒤에 둬요.'], dont: ['원래 가격만 따로 쓰지 않아요.'], tok: { 색: 'tx-primary · tx-caption', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'badge-plan', in: ['card-plan'], desc: '플랜 카드 이름 옆의 뱃지예요(구독중 · 변경예약 · 추천해요).', props: [['type', 'subscribed · scheduled · recommend']], do: ['카드 하나에 하나만 붙여요.'], dont: ['다른 화면의 상태 표시로 빌려 쓰지 않아요.'], tok: { 색: 'bg-select-selected-hover · bg-success · bg-search-tag-author · tx-info', 글자: N, 모서리: 'radius-full', 그림자: N } },
    { s: 'element', name: 'plan-row', in: ['card-payment'], desc: '결제 카드 안의 이름 · 값 한 줄이에요. 값 옆에 「변경」 같은 글자 단추(tx-btn)를 붙일 수 있어요.', props: [['txt-btn', 'false · true']], do: ['이름은 왼쪽, 값은 오른쪽에 맞춰요.'], dont: ['값을 두 줄로 나누지 않아요.'], tok: { 색: 'tx-secondary · tx-primary', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'total-row', in: ['card-payment'], desc: '결제 요약의 총 결제금액 줄이에요. 금액은 브랜드 색으로 크게 적어요.', props: [], do: ['요약 카드 맨 아래 금액 줄에만 써요.'], dont: ['다른 금액 줄에 브랜드 색을 쓰지 않아요.'], tok: { 색: 'tx-primary · tx-brand', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'status-msg', in: ['card-payment'], desc: '결제 완료 · 구독 없음 같은 큰 안내 글이에요. 제목과 한두 줄 설명이에요.', props: [['type', 'success · empty']], do: ['다음에 할 일을 설명에 적어요.'], dont: ['설명을 세 줄 넘게 쓰지 않아요.'], tok: { 색: 'tx-primary · tx-secondary', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'status-payment', in: ['card-payment'], desc: '결제 수단 · 내 플랜의 상태 표시예요(현재 사용 중 · 결제 실패).', props: [['type', 'in-use · failed']], do: ['결제 실패는 빨강 계열로 둬요.'], dont: ['플랜 카드 뱃지 대신 쓰지 않아요.'], tok: { 색: 'bg-tag-brand · tx-tag-accent · bg-tag-market-4 · tx-tag-market-4', 글자: N, 모서리: 'radius-4', 그림자: N } },
    { s: 'element', name: 'tx-btn', in: ['card-payment'], desc: '카드 안의 글자 단추예요(변경 · 확인 · 삭제). 삭제는 마우스를 올리면 빨강이 돼요.', props: [['type', 'default · change · confirm · delete'], ['state', 'default · hover'], ['underline', 'true · false']], do: ['줄 끝에 작게 둬요.'], dont: ['주요 할 일에는 쓰지 않아요. 그때는 버튼이에요.'], tok: { 색: 'tx-text-light · tx-caption · tx-primary · tx-danger', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'bullet-list', in: ['notice-list', 'modal-cancel-plan'], desc: '유의사항 한 줄이에요. 앞에 작은 점이 붙어요.', props: [], do: ['한 줄에 한 가지만 적어요.'], dont: ['점 대신 숫자를 붙이지 않아요.'], tok: { 색: 'tx-description · ic-ui', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-element', name: 'btn-card-add', desc: '결제 수단 화면의 「카드 등록」 단추예요. 더하기 아이콘이 앞에 붙어요.', props: [], do: ['결제 수단 목록 위 오른쪽에 둬요.'], dont: ['다른 등록 단추로 빌려 쓰지 않아요.'], tok: { 색: 'tx-btn-ot-secondary', 글자: N, 모서리: 'radius-8', 그림자: N } },










    // 11단계 공지 · 서비스 소개 (피그마 15 공지 · 고객지원, 16 서비스 소개)
    // 사용자(12-01): notice-card · board-list-set · download-file 을 board 로 묶음
    { s: 'p-board', name: 'board', site: true, desc: '공지사항 · 고객지원 게시판의 부품이에요. 목록의 공지 카드(notice-card), 본문 아래 이전글 · 다음글(board-list-set), 본문의 첨부 파일(download-file)이 있어요. 피그마에서는 세 부품이에요.', props: [['type (사이트 묶음)', 'notice-card · board-list-set · download-file']],
      do: ['날짜는 2026.10.28 꼴로 적어요.', '새 글에는 NEW 를 붙여요.'], dont: ['게시판 말고 다른 화면의 카드 · 목록으로 빌려 쓰지 않아요.'], tok: { 색: 'bg-info-card · bg-card-pinned · divider-light · bd-card-subtle · tx-brand · tx-date · tx-accent · tx-caption', 글자: N, 모서리: 'radius-4 · radius-14', 그림자: N },
      merge: [['notice-card', '공지 카드 · notice-card'], ['board-list-set', '이전글 · 다음글 · board-list-set'], ['download-file', '첨부 파일 · download-file']] },
    { s: 'p-board', name: 'notice-card', into: 'board', desc: '공지사항 목록의 카드예요. 분류 · 날짜 · NEW 표시, 제목, 두 줄 요약이 들어가요. 위에 고정한 공지(pinned)는 보라 바탕에 제목도 브랜드 색이에요.', props: [['type', 'pinned · default'], ['state', 'default · hover']],
      do: ['요약은 두 줄 안으로 줄여 적어요.', '고정 공지는 꼭 알려야 할 것만 둬요.'], dont: ['한 화면에 고정 공지를 여러 개 두지 않아요.'], tok: { 색: 'bg-info-card · bg-info-card-hover · bg-card-pinned · bg-card-pinned-hover · bd-card-pinned · bd-tag-hover · tx-brand · tx-date · tx-accent · tx-secondary', 글자: N, 모서리: 'radius-14', 그림자: N } },
    { s: 'p-board', name: 'board-list-set', into: 'board', desc: '공지 본문 아래의 이전글 · 다음글 묶음이에요. 위가 다음글, 아래가 이전글이고 글이 없으면 「다음글이 없습니다.」처럼 흐리게 보여 줘요.', props: [],
      do: ['다음글을 위, 이전글을 아래에 둬요.'], dont: ['글이 없는 줄을 지우지 않아요. 흐린 줄로 남겨요.'], tok: { 색: 'divider-light · ic-menu-default · ic-quaternary · tx-caption', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-board', name: 'download-file', into: 'board', desc: '공지 본문의 첨부 파일 줄이에요. 마우스를 올리면 파일 이름이 링크 색으로 바뀌어요.', props: [['state', 'default · hover']],
      do: ['파일 이름은 확장자까지 그대로 적어요.'], dont: ['파일 이름을 줄여 쓰지 않아요.'], tok: { 색: 'bd-card-subtle · ic-quaternary · tx-primary · tx-link', 글자: N, 모서리: 'radius-4', 그림자: N } },
    { s: 'p-board', name: 'service-info', site: true, desc: '서비스 소개 화면을 이루는 조각들이에요. 플랜 비교 줄(Item), 강조 글(label), 큰 제목(h2), 후기 카드(card), 맨 위로 단추(top)예요. 피그마에서는 이 이름의 다섯 부품이고 사이트에서는 겹치지 않게 앞에 intro- 를 붙였어요.', props: [['type (사이트 묶음)', 'intro-item · intro-label · intro-h2 · intro-card · intro-top']],
      do: ['서비스 소개 화면 안에서만 써요.'], dont: ['다른 화면의 제목 · 카드로 빌려 쓰지 않아요. 그때는 heading-title · 공통 카드예요.'], tok: { 색: 'tx-brand · tx-text · bd-card-default · bd-uiform · divider-gap · ic-brand · ic-disabled', 글자: N, 모서리: 'radius-14 · radius-full', 그림자: N },
      merge: [['intro-item', '플랜 비교 줄 · Item'], ['intro-label', '강조 글 · label'], ['intro-h2', '큰 제목 · h2'], ['intro-card', '후기 카드 · card'], ['intro-top', '맨 위로 · top']] },
    { s: 'p-board', name: 'intro-item', title: 'Item', into: 'service-info', desc: '플랜 비교 표의 한 줄이에요. 되는 것은 체크, 안 되는 것은 줄표, 횟수 제한은 「월 100건」처럼 적어요.', props: [['type', 'possible · 100 · impossible']], do: ['오른쪽 끝에 맞춰 적어요.'], dont: ['안 되는 것을 빈칸으로 두지 않아요.'], tok: { 색: 'tx-text · ic-brand · ic-disabled · tx-brand · divider-gap', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-board', name: 'intro-label', title: 'label', into: 'service-info', desc: '큰 제목 위의 짧은 강조 글이에요.', props: [], do: ['한 줄로 적어요.'], dont: ['문장을 길게 쓰지 않아요.'], tok: { 색: 'tx-brand', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-board', name: 'intro-h2', title: 'h2', into: 'service-info', desc: '서비스 소개 각 구역의 큰 제목이에요.', props: [], do: ['구역마다 하나만 둬요.'], dont: ['다른 화면 제목에 쓰지 않아요.'], tok: { 색: 'tx-text', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-board', name: 'intro-card', title: 'card', into: 'service-info', desc: '이용 후기 카드예요. 따옴표 안의 후기와 나이대 · 직업, 이름(가려서)을 적어요.', props: [], do: ['이름은 「김OO 님」처럼 가려서 적어요.'], dont: ['실제 이름이나 연락처를 적지 않아요.'], tok: { 색: 'bd-card-default · tx-text · tx-description', 글자: N, 모서리: 'radius-14', 그림자: N } },
    { s: 'p-board', name: 'intro-top', title: 'top', into: 'service-info', desc: '긴 소개 화면에서 맨 위로 올라가는 둥근 단추예요.', props: [], do: ['화면 오른쪽 아래에 떠 있게 둬요.'], dont: ['짧은 화면에는 두지 않아요.'], tok: { 색: 'bd-uiform · bg-primary', 글자: N, 모서리: 'radius-full', 그림자: N } },
    { s: 'element', name: 'board-list-prevnext', in: ['board-list-set', 'board'], desc: '이전글 · 다음글 한 줄이에요. 화살표 · 글 정보 · 날짜가 들어가요.', props: [['type', 'next · prev'], ['state', 'default · hover · disabled-none']], do: ['글이 없으면 disabled-none 을 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'divider-light · ic-menu-default · tx-caption', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'content-list-info', in: ['board-list-set', 'board'], desc: '이전글 · 다음글 줄 안의 「이전글 + 제목 + NEW」 부분이에요.', props: [['type', 'next · prev'], ['state', 'default · none']], do: ['제목이 길면 한 줄에서 말줄임(…)으로 줄여요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'tx-primary · tx-caption · tx-accent', 글자: N, 모서리: N, 그림자: N } },



    // 12단계 배너 (피그마 공통 컴포넌트/패턴 「배너」). 어드민에서 바꿔 끼우는 배너는 tag '어드민 배너'
    // 사용자(12-01): 배너 7가지를 banner 로 묶음
    { s: 'p-banner', name: 'banner', site: true, desc: '화면 사이에 넣는 배너들이에요. 메인 위 큰 배너 · 가운데 띠 배너와, 어드민에서 바꿔 끼우는 이벤트 · 옆 · 아래 · 넓은 배너, 맨 위 띠 공지가 있어요. 피그마에서는 일곱 부품이에요.', props: [['type (사이트 묶음)', 'banner-main-top-area · banner-middle-area · banner-event-area · banner-side-area · banner-bottom-area · banner-comp-wide-area · banner-strip-area']],
      do: ['배너마다 정해진 크기를 그대로 지켜요.', '그림 배너에는 대체 글을 꼭 달아요.'], dont: ['한 화면에 배너를 세 개 넘게 두지 않아요.'], tok: { 색: 'gradient-banner-blue · gradient-banner-purple · gradient-banner-violet · gradient-banner-event · gradient-banner-strip-color · bg-strip-banner · tx-inverse · tx-brand', 글자: N, 모서리: 'radius-4 · radius-12 · radius-14', 그림자: N },
      merge: [['banner-main-top-area', '메인 위 큰 배너 · banner-main-top-area'], ['banner-middle-area', '가운데 띠 배너 · banner-middle-area'], ['banner-event-area', '이벤트 배너 (어드민 배너) · banner-event-area'], ['banner-side-area', '옆 배너 (어드민 배너) · banner-side-area'], ['banner-bottom-area', '아래 안내 배너 (어드민 배너) · banner-bottom-area'], ['banner-comp-wide-area', '넓은 배너 (어드민 배너) · banner-comp-wide-area'], ['banner-strip-area', '맨 위 띠 공지 (어드민 배너) · banner-strip-area']] },
    { s: 'p-banner', name: 'banner-main-top-area', into: 'banner', desc: '메인 화면 위쪽의 큰 이벤트 배너예요(625 × 328). 그림이 들어 있어 사이트에서는 피그마 그림으로 보여 줘요.', props: [],
      do: ['기간과 참여 방법을 배너 안에 함께 적어요.'], dont: ['글자를 그림 안에만 넣지 않아요. 화면 읽기 프로그램을 위해 대체 글을 둬요.'], tok: { 색: 'bd-banner', 글자: N, 모서리: 'radius-12', 그림자: N } },
    { s: 'p-banner', name: 'banner-middle-area', into: 'banner', desc: '메인 · 기업분석 화면 가운데의 띠 배너예요(1280 × 90). 바탕은 gradient-banner-blue 이고 그림이 들어 있어 사이트에서는 피그마 그림으로 보여 줘요.', props: [],
      do: ['한 줄 제목과 한 줄 설명, 단추 하나로 줄여요.'], dont: ['한 화면에 띠 배너를 두 개 넘게 두지 않아요.'], tok: { 색: 'gradient-banner-blue · tx-inverse', 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-banner', name: 'banner-event-area', into: 'banner', tag: '어드민 배너', desc: '어드민에서 바꿔 끼우는 이벤트 배너예요(680 × 90). 바탕은 gradient-banner-event(여러 겹이라 사이트는 그림)이고 흰 글자 두 줄이에요.', props: [],
      do: ['메인 타이틀은 한 줄로 적어요.'], dont: ['밝은 그림 바탕에 흰 글자를 올리지 않아요.'], tok: { 색: 'gradient-banner-event · tx-inverse', 글자: N, 모서리: 'radius-12', 그림자: N } },
    { s: 'p-banner', name: 'banner-side-area', into: 'banner', tag: '어드민 배너', desc: '어드민에서 바꿔 끼우는 옆 배너 자리예요(220 × 480). 피그마에는 크기만 적힌 빈 자리예요.', props: [],
      do: ['220 × 480 그림을 그대로 넣어요.'], dont: ['크기를 바꿔 넣지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'p-banner', name: 'banner-bottom-area', into: 'banner', tag: '어드민 배너', desc: '화면 아래쪽 안내 배너예요(1280 × 106). 제목 · 설명과 「일주일간 보지 않기」 · 「자세히 보기」(링크가 없으면 「닫기」) 단추가 있어요.', props: [['link', 'true · false']],
      do: ['링크가 없으면 link=false 로 「닫기」만 둬요.'], dont: ['단추를 세 개 넘게 두지 않아요.'], tok: { 색: 'gradient-banner-purple · tx-primary · tx-brand · tx-text-light', 글자: N, 모서리: 'radius-14', 그림자: N } },
    { s: 'p-banner', name: 'banner-comp-wide-area', into: 'banner', tag: '어드민 배너', desc: '기업분석 화면의 넓은 배너예요(1280 × 90). 왼쪽에 그림이 있는 꼴(image, 사이트는 피그마 그림)과 글자만 있는 꼴(text, 바탕 gradient-banner-violet)이 있어요.', props: [['type', 'image · text']],
      do: ['단추 글은 할 일을 그대로 적어요(예: 리타민 결합 요금제 안내).'], dont: ['설명을 두 줄로 늘리지 않아요.'], tok: { 색: 'gradient-banner-violet · bg-brand · tx-brand · tx-text · tx-text-mid · tx-inverse', 글자: N, 모서리: 'radius-14', 그림자: N } },
    { s: 'p-banner', name: 'banner-strip-area', into: 'banner', tag: '어드민 배너', desc: '화면 맨 위 띠 공지예요(1280 × 40). 바탕은 무지개 그라데이션(gradient-banner-strip-color) 또는 짙은 남색(bg-strip-banner)이고 「자세히 보기」 단추를 켜고 끌 수 있어요.', props: [['btn', 'true · false'], ['background', 'gradient · solid']],
      do: ['공지 문장은 한 줄로 적어요.'], dont: ['띠 공지를 두 줄로 쌓지 않아요.'], tok: { 색: 'gradient-banner-strip-color · bg-strip-banner · tx-inverse · bg-btn-fill-tertiary', 글자: N, 모서리: 'radius-4', 그림자: N } },



    // 13단계 옆 메뉴(01 GNB/SNB) 조각 — side-menu 의 요소. 피그마 그림(assets/components/<이름>.png)으로 보여 줌. 실제 동작은 side-menu 쪽 부품에서
    { s: 'element', name: 'menu/menu-left-content', in: ['side-menu'], desc: '왼쪽 메뉴 판의 내용이에요. 즐겨찾기 · 리포트 · 분석 · 탐색 · 내 관심 등 메뉴마다 판 하나씩, 일곱 가지예요.', props: [['property', 'favorite · log-out · favorite-none · analysis · find · insight …(7가지)']], do: ['레일 아이콘을 누르면 해당 판을 열어요.'], dont: ['판 두 개를 함께 열지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'menu/menu-right-content', in: ['side-menu'], desc: '오른쪽 메뉴 판의 내용이에요. 피드 · 관심 종목 · 관심 애널리스트와 편집 단계 등 열다섯 가지예요.', props: [['type', 'feed · stock-default · stock-edit-step1 · analyst-edit-step1 · stock-edit-step2 …(15가지)']], do: ['편집은 step1(고르기) → step2(순서 바꾸기)로 이어 가요.'], dont: ['편집 중에 다른 판으로 넘어가지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-menu-title', in: ['side-menu'], desc: '왼쪽 메뉴 판 맨 위의 제목이에요.', props: [], do: ['판 이름을 짧게 적어요.'], dont: ['두 줄로 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-menu-label', in: ['side-menu'], desc: '왼쪽 메뉴 판의 1단 메뉴 이름이에요. 아이콘을 켜고 끌 수 있어요.', props: [['state', 'default · hover'], ['show-icon', 'true · false']], do: ['아래 2단 메뉴를 묶는 이름으로 써요.'], dont: ['1단 이름을 눌러 화면을 바꾸지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-2d-menu-item', in: ['side-menu'], desc: '왼쪽 메뉴 판의 2단 메뉴 한 줄이에요. 고르면 브랜드 색, 즐겨찾기 별을 켤 수 있어요.', props: [['state', 'default · hover · selected'], ['favorite', 'true · false'], ['show-icon', 'false']], do: ['지금 보는 화면 메뉴를 selected 로 둬요.'], dont: ['한 판에 selected 를 두 개 두지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-favorite-menu-icon', in: ['side-menu'], desc: '2단 메뉴 옆 즐겨찾기 별이에요. 누르면 켜져요(active).', props: [['state', 'default · hover · active']], do: ['즐겨찾기한 메뉴는 관심 판에 모아 보여 줘요.'], dont: ['별을 메뉴 이름 앞에 두지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'detail-sidebar/no', in: ['side-menu'], desc: '오른쪽 판이 비었을 때(로그인 전 등) 보여 주는 빈 사이드바예요.', props: [], do: ['로그인 안내와 함께 써요.'], dont: ['내용이 있을 때 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-add-favorite-item', in: ['side-menu'], desc: '오른쪽 판의 관심 종목 · 업종 · 애널리스트 한 줄이에요. 편집 꼴(edit-)에서는 지우기 · 끌어 옮기기가 붙어요.', props: [['state', 'default · hover'], ['type', 'stock · sector · edit-stock · analyst · edit-analyst']], do: ['편집 중에는 edit- 꼴로 바꿔요.'], dont: ['편집 단추 없이 지우게 하지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-report-list-item', in: ['side-menu'], desc: '오른쪽 판 피드의 리포트 한 줄이에요.', props: [['state', 'default · hover'], ['type', 'default']], do: ['리포트 이름 · 증권사 · 날짜를 함께 적어요.'], dont: ['요약을 길게 붙이지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-rating-list-item', in: ['side-menu'], desc: '오른쪽 판의 투자의견 · 목표주가 변동 한 줄이에요.', props: [['state', 'default · hover']], do: ['오르면 빨강, 내리면 파랑으로 적어요.'], dont: ['색만으로 오르내림을 알리지 않아요. 화살표나 부호를 함께 둬요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-sub-title', in: ['side-menu'], desc: '오른쪽 판 안 묶음의 소제목이에요. 링크를 켜면 「더보기」로 이어져요.', props: [['link', 'true · false'], ['state', 'default · hover']], do: ['묶음마다 하나씩 둬요.'], dont: ['소제목만 있고 내용이 없는 묶음을 두지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'keyword-list', in: ['side-menu'], desc: '오른쪽 판의 키워드 목록 · 관심 추가 제목 줄이에요.', props: [['type', 'keyword-list · favorite-add-title']], do: ['키워드는 많이 본 순으로 놓아요.'], dont: ['키워드를 두 줄 넘게 늘어놓지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-report-like-icon', in: ['side-menu'], desc: '리포트 줄의 좋아요(관심) 아이콘이에요.', props: [['state', 'default · hover · selected']], do: ['누르면 selected 로 바꿔요.'], dont: ['다른 아이콘으로 바꿔 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-tx-toggle', in: ['side-menu'], desc: '오른쪽 판 목록의 정렬 바꾸기 글자 단추예요(가나다순 · 최신순).', props: [['state', 'default · hover'], ['type', 'alphabetically · newest']], do: ['지금 정렬을 글자로 보여 줘요.'], dont: ['정렬이 하나뿐이면 두지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-tx-btn', in: ['side-menu'], desc: '오른쪽 판의 작은 글자 단추예요(편집 · 완료 등).', props: [['state', 'default · hover']], do: ['판 제목 줄 오른쪽에 둬요.'], dont: ['주요 할 일에는 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'btn-favorite', in: ['side-menu'], desc: '관심 추가 둥근 단추예요(44 · 32 두 크기).', props: [['state', 'default · hover'], ['size', '44 · 32']], do: ['빈 목록 안내 아래에 둬서 바로 추가하게 해요.'], dont: ['한 판에 두 개 두지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-empty-list-none', in: ['side-menu'], desc: '오른쪽 판 목록이 비었을 때의 안내예요(리포트 · 데이터).', props: [['type', 'report · data']], do: ['무엇을 하면 채워지는지 함께 적어요.'], dont: ['빈 칸으로 두지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'snb-empty-btn', in: ['side-menu'], desc: '빈 목록 안내 아래의 추가 단추예요.', props: [], do: ['빈 목록 안내와 함께 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N } },


    // 10단계 결제 — 오픈 후 판(피그마 이름 -new). 사용자(12-01): "오픈 후 적용은 개발에 해당하는거고, 디자인시스템은 미리 준비해야지" → 결제 구역에 넣고 꼬리표 '개발 오픈 후 적용'
    { s: 'p-pay', name: 'card-plan-new', tag: '개발 오픈 후 적용', desc: '플랜을 고르는 카드예요. 가운데에 플랜 이름 · 추천 뱃지 · 가격(charge-type-new)을, 아래에 서비스 목록(Item-plan)을 둬요. 고른 카드는 보라 테두리 · 그림자 · 체크와 함께 목록 체크가 브랜드 색이 돼요.', props: [['state', 'default · hover · selected · disabled'], ['badge', 'false']],
      do: ['리포트 원문처럼 제한이 있는 서비스는 제한을 괄호로 함께 적어요(예: 1일 100개 제한).', '고를 수 없는 플랜은 disabled 로 둬요.'], dont: ['한 화면에서 두 카드를 함께 selected 로 두지 않아요.'], tok: { 색: 'bd-card-default · bd-card-selected · bd-card-subtle · bg-primary · bg-info-plan · divider-light · divider-gap · ic-brand · tx-unselected · tx-brand', 글자: N, 모서리: 'radius-14', 그림자: 'shadow-md' } },
    { s: 'p-pay', name: 'card-payment-new', site: true, tag: '개발 오픈 후 적용', desc: '결제 · 플랜 관리 화면의 카드예요. 결제 전 요약(card-payment-summary-new), 지금 쓰는 플랜(card-my-plan-new), 등록한 결제 수단(card-payment-method-new) 세 가지예요. 피그마에서는 세 부품이에요.', props: [['type (사이트 묶음)', 'card-payment-summary-new · card-my-plan-new · card-payment-method-new']],
      do: ['금액은 「132,000원」처럼 쉼표와 「원」을 붙여 적어요.'], dont: ['총 결제금액 말고 다른 금액을 브랜드 색으로 강조하지 않아요.'], tok: { 색: 'bg-info-plan · bd-light · bd-strong · divider-light · tx-brand · tx-label · tx-primary · tx-text-mid · tx-link', 글자: N, 모서리: 'radius-8 · radius-14 · radius-16', 그림자: N },
      merge: [['card-payment-summary-new', '결제 요약 · card-payment-summary-new'], ['card-my-plan-new', '내 플랜 · card-my-plan-new'], ['card-payment-method-new', '결제 수단 · card-payment-method-new']] },
    { s: 'p-pay', name: 'card-payment-summary-new', into: 'card-payment-new', tag: '개발 오픈 후 적용', desc: '결제 전에 고른 플랜 · 공급가액 · 부가세 · 총 결제금액과 동의 체크를 보여 주는 카드예요. [필수] 동의에 체크해야 결제 단추가 켜져요. 이미 구독 중이면 restricted 꼴로 안내해요.', props: [['type', 'default · single · restricted']],
      do: ['[필수] · [고지] · [선택]을 글 앞에 적어요.'], dont: ['[필수] 동의 전에 결제 단추를 켜 두지 않아요.'], tok: { 색: 'bg-info-plan · bd-light · divider-light · tx-brand · tx-secondary · tx-tertiary · tx-link', 글자: N, 모서리: 'radius-14', 그림자: N } },
    { s: 'p-pay', name: 'card-my-plan-new', into: 'card-payment-new', tag: '개발 오픈 후 적용', desc: '플랜 관리에서 지금 쓰는 플랜을 보여 주는 카드예요. 이용 기간 · 결제 금액 · 결제 수단과 다음 결제 예정을 적어요. 구독이 없으면 플랜 살펴보기로 안내해요.', props: [['type', 'monthly · yearly · 1day · empty1 · empty2 · empty3']],
      do: ['다음 결제 예정은 카드 아래에 적어요.'], dont: ['1일 이용권에는 결제 수단 · 결제 예정을 적지 않아요.'], tok: { 색: 'bg-info-plan · bd-light · bg-tag-brand · tx-tag-accent · tx-text-mid · divider-light', 글자: N, 모서리: 'radius-16', 그림자: N } },
    { s: 'p-pay', name: 'card-payment-method-new', into: 'card-payment-new', tag: '개발 오픈 후 적용', desc: '등록한 카드 한 장이에요. 현재 사용 중 · 결제 실패 표시가 붙고, 카드가 여러 장이면(multi) 펼침 화살표로 나머지를 열어요.', props: [['status', 'in-use · failed · none · multi'], ['delete', 'false'], ['change', 'true · false']],
      do: ['결제가 실패한 카드에는 결제 실패 표시를 붙여요.'], dont: ['한 화면에 현재 사용 중 카드를 두 장 두지 않아요.'], tok: { 색: 'bd-strong · bg-primary · tx-primary · tx-quaternary · ic-menu-default', 글자: N, 모서리: 'radius-8', 그림자: N } },
    { s: 'element', name: 'add-card-new', in: ['card-payment-new'], tag: '개발 오픈 후 적용', desc: '결제 수단 목록 아래의 「카드 등록」 칸이에요. 카드 칸과 같은 크기의 브랜드 테두리 상자예요.', props: [['state', 'default · hover']],
      do: ['결제 수단 카드 목록 맨 아래에 둬요.'], dont: ['다른 등록 단추로 빌려 쓰지 않아요.'], tok: { 색: 'bd-brand · bg-primary · bg-btn-ot-secondary · tx-brand · bg-icon · ic-tertiary', 글자: N, 모서리: 'radius-8', 그림자: N } },
    { s: 'p-element', name: 'notice-list-new', tag: '개발 오픈 후 적용', desc: '결제 · 결제 수단 화면 아래의 유의사항 목록이에요. 위 구분선과 넓은 꼴(padding=true), 회색 상자 꼴(show-title=true · padding=false)이 있어요.', props: [['show-title', 'true · false'], ['padding', 'true · false']],
      do: ['메뉴 위치는 [설정 > 쿠폰]처럼 대괄호로 묶고 링크 색으로 적어요.'], dont: ['한 줄에 두 가지 내용을 넣지 않아요.'], tok: { 색: 'divider-light · bg-info-list · tx-tertiary · tx-text-light · tx-description · tx-link · ic-ui', 글자: N, 모서리: 'radius-6', 그림자: N } },
    { s: 'element', name: 'segment-filter-plan-new', title: 'segment-filter-plan', in: ['card-payment-new'], tag: '개발 오픈 후 적용', desc: '플랜 화면 맨 위에서 월간 · 연간 · 1일을 고르는 단추 묶음이에요. 1일 이용권이 없는 화면은 daily-none(월간 · 연간)을 써요. 피그마 이름은 segment-filter-plan 이라 사이트에서는 이전 판과 겹치지 않게 -new 를 붙였어요.', props: [['selected', '1 · 2 · 3 · daily-none']],
      do: ['고른 기간에 맞춰 아래 플랜 카드 가격을 바꿔요.'], dont: ['기간 말고 다른 거르기에 빌려 쓰지 않아요. 그때는 segment-filter 예요.'], tok: { 색: 'bg-segbtn-area · bd-segbtn-area · bg-segbtn-selected · tx-segbtn-selected · tx-segbtn-unselected', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'charge-type-new', in: ['card-plan-new'], desc: '플랜 카드 위쪽의 이름 · 추천 뱃지 · 가격 묶음이에요. 고르면 체크가 붙어요.', props: [['type', 'default · selected']], do: ['카드 가운데에 맞춰요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'tx-code · tx-primary · tx-caption · bg-ui-select', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'plan-title-new', in: ['card-plan-new'], desc: '플랜 이름이에요. 고른 카드는 브랜드 색이고, 추천 뱃지를 붙일 수 있어요.', props: [['state', 'selected · default'], ['recommend', 'true · false'], ['badge', 'false']], do: ['이름은 짧게 적어요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'tx-brand · tx-code', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'price-plan-new', in: ['card-plan-new'], desc: '플랜 가격이에요. 할인 중이면 원래 가격을 줄 그어 옆에 둬요.', props: [['discounted', 'true · false']], do: ['할인 가격을 앞에 둬요.'], dont: ['원래 가격만 따로 쓰지 않아요.'], tok: { 색: 'tx-primary · tx-caption', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'badge-recommend', in: ['card-plan-new'], desc: '플랜 이름 옆 「추천해요」 뱃지예요.', props: [['type', 'default · subscribed']], do: ['카드 하나에 하나만 붙여요.'], dont: ['다른 상태 표시로 빌려 쓰지 않아요.'], tok: { 색: 'bg-tag-market-1 · tx-tooltip-sub · bg-btn-fill-secondary · tx-btn-fill-secondary', 글자: N, 모서리: 'radius-full', 그림자: N } },
    { s: 'element', name: 'item-plan-new', title: 'Item-plan', in: ['card-plan-new'], desc: '플랜 카드의 서비스 한 줄이에요. 고른 카드는 체크가 브랜드 색, 아니면 회색이에요. 피그마 이름은 Item-plan 이에요.', props: [['state', 'active · default · disabled']], do: ['서비스 하나에 한 줄씩 적어요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'ic-brand · tx-unselected · tx-text · divider-gap', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'plan-row-new', in: ['card-payment-new'], desc: '결제 카드 안의 이름 · 값 한 줄이에요. 값 옆에 「변경」 글자 단추를 붙일 수 있어요.', props: [['txt-btn', 'false · true']], do: ['이름은 왼쪽, 값은 오른쪽에 맞춰요.'], dont: ['값을 두 줄로 나누지 않아요.'], tok: { 색: 'tx-label · tx-primary · tx-text-light', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'status-msg-new', in: ['card-payment-new'], desc: '결제 완료 · 구독 없음 같은 큰 안내 글이에요.', props: [['type', 'success · empty']], do: ['다음에 할 일을 설명에 적어요.'], dont: ['설명을 세 줄 넘게 쓰지 않아요.'], tok: { 색: 'tx-primary · tx-text-mid · tx-link', 글자: N, 모서리: N, 그림자: N } },
    { s: 'element', name: 'bullet-list-new', in: ['notice-list-new'], desc: '유의사항 한 줄이에요. 14 · 13 두 크기와 메뉴 위치 링크가 든 꼴(linked-text)이 있어요.', props: [['type', 'default · linked-text'], ['size', '14 · 13']], do: ['한 줄에 한 가지만 적어요.'], dont: ['점 대신 숫자를 붙이지 않아요.'], tok: { 색: 'tx-text-light · tx-description · tx-link · ic-ui', 글자: N, 모서리: N, 그림자: N } },





    // 서비스 소개 새 부품(피그마 17 서비스 소개, 12-01) — service info 의 요소
    { s: 'element', name: 'plan-type', in: ['service-info'], desc: '서비스 소개의 플랜 비교 카드예요. 위에 플랜 이름(한글 · 영어)을, 구분선 아래에 서비스 목록(Item)을 쌓아요. 가장 많이 고르는 플랜에는 카드 위에 「가장 많이 선택해요」 뱃지를 걸쳐 붙여요. 마우스를 올리면 테두리가 진해지고 고른 카드는 보라 테두리와 그림자예요.', props: [['state', 'default · hover · selected']],
      do: ['한 줄에 플랜 카드를 나란히 놓고 고른 카드 하나만 selected 로 둬요.', '서비스 목록 순서는 카드끼리 맞춰요.'], dont: ['플랜마다 목록 줄 수를 다르게 하지 않아요. 안 되는 것은 줄표로 남겨요.', '결제 화면 플랜 카드(card-plan-new) 대신 쓰지 않아요.'], tok: { 색: 'bd-card-default · bd-card-hover · bd-card-selected · bg-primary · divider-light · tx-description · tx-text · bg-plan-badge', 글자: N, 모서리: 'radius-14', 그림자: N } },
    { s: 'element', name: 'badge-recommend-intro', title: 'badge-recommend', in: ['plan-type', 'service-info'], desc: '서비스 소개 플랜 카드(plan-type) 위에 걸쳐 붙는 「가장 많이 선택해요」 뱃지예요. recommend=false 면 감춰요. 피그마 이름은 badge-recommend 인데, 결제 화면의 같은 이름 뱃지(추천해요)와 다른 부품이라 사이트에서는 -intro 를 붙였어요.', props: [['recommend', 'true · false']],
      do: ['가장 많이 고르는 플랜 하나에만 붙여요.'], dont: ['결제 화면 뱃지 대신 쓰지 않아요.'], tok: { 색: 'bg-plan-badge · tx-inverse', 글자: N, 모서리: 'radius-full', 그림자: N } },











    // 표 정렬 아이콘(사용자 12-01: Table Headers 에 icon/ordering-new 를 부속 요소로)
    { s: 'element', name: 'icon/ordering-new', in: ['th-lines'], desc: '표 머리 칸의 정렬 아이콘이에요. 정렬하지 않을 때는 위아래 꺾쇠(회색), 내림차순은 아래 화살표, 오름차순은 위 화살표(브랜드 색)예요. 칸을 누를 때마다 정렬 없음 → 내림차순 → 오름차순으로 돌아요.', props: [['ordering', 'default · desc · asc'], ['selected', 'false · true'], ['state', 'default · selected']],
      do: ['정렬할 수 있는 열의 머리 칸에만 붙여요.', '정렬 중인 열은 머리 글자도 고른 색(tx-th-selected)으로 바꿔요.'], dont: ['한 표에서 두 열을 함께 정렬 상태로 두지 않아요.'], tok: { 색: 'ic-ui-light · ic-menu-selected · tx-th-selected', 글자: N, 모서리: N, 그림자: N } },

















  ];
  ITEMS.forEach(c => { if (PAGE_TO_USE[c.s]) c.s = PAGE_TO_USE[c.s]; });
  W.WR_COMPONENTS.push(...ITEMS);
  // 사용자(12-01): 태그·chip 묶음으로 schedule-chip 옮김(tag 바로 아래) · 이름은 chip 으로(사용자)
  {
    const C = W.WR_COMPONENTS, i = C.findIndex(c => c.name === 'chip');
    if (i >= 0) { const [sc] = C.splice(i, 1); sc.s = 'tag'; C.forEach(c => { if (c.into === 'chip') c.s = 'tag'; }); C.splice(C.findIndex(c => c.name === 'tag') + 1, 0, sc); }
  }
  // 사용자(12-01): service-intro 를 tab-service-info-menu 와 함께 「서비스 소개」로 묶음(메뉴 이름 = title)
  {
    const C = W.WR_COMPONENTS, si = C.find(c => c.name === 'service-info');
    if (si) {
      si.title = 'Service Introduction'; // 사용자(12-01): 서비스 소개 → service info → Service Introduction
      si.merge = [['tab-service-info-menu', '서비스 정보 탭 · tab-service-info-menu'], ...si.merge];
      si.props = [['type (사이트 묶음)', 'tab-service-info-menu · ' + si.props[0][1]]];
      si.desc = '서비스 소개 화면의 부품이에요. 위쪽 메뉴 탭(tab-service-info-menu)과 화면을 이루는 조각들 — 플랜 비교 줄(Item), 강조 글(label), 큰 제목(h2), 후기 카드(card), 맨 위로 단추(top) — 이고, 플랜 비교 카드(plan-type)와 그 위 뱃지가 들어가요. 피그마 조각 이름이 흔해서 사이트에서는 앞에 intro- 를 붙였어요.';
      C.forEach(c => { if (c.name === 'tab-service-info-menu') { delete c.in; c.into = 'service-info'; } if (c.name === 'solid-base') c.in = [...(c.in || []), 'service-info']; });
    }
  }
  // 사용자(12-01): input-case 를 Components 의 input-base 와 함께 「input」 이름으로 묶음(사이트만, 피그마 그대로)
  {
    const C = W.WR_COMPONENTS, bi = C.findIndex(c => c.name === 'input-base');
    if (bi >= 0) {
      C.splice(bi, 0, { s: C[bi].s, name: 'input', site: true, desc: '글자를 입력하는 칸이에요. 기본 칸(input-base)과, 칸 아래에 오류 · 성공 · 조건 확인 · 남은 시간 같은 안내 글을 붙인 꼴(input-case)이 있어요. 피그마에서는 두 부품이에요.',
        props: [['type (사이트 묶음)', 'input-base · input-case']], do: ['안내 글이 필요하면 input-case 를 써요. 칸 모양은 input-base 와 같아요.'], dont: ['안내 글을 칸 위에 두지 않아요.'],
        tok: { 색: 'bg-input · bg-input-error · bg-input-focus · bd-input · bd-input-error · bd-input-focus · tx-input · tx-input-placeholder · tx-error · tx-positive', 글자: null, 모서리: 'radius-8', 그림자: null },
        merge: [['input-base', '기본 칸 · input-base'], ['input-case', '안내 글 붙은 칸 · input-case']] });
      C.forEach(c => { if (c.name === 'input-base' || c.name === 'input-case') c.into = 'input'; if (c.name === 'validation-check') c.in = ['input']; });
    }
  }
  // 사이트에서 뺄 페이지 부품(피그마엔 그대로). 사용자: "home-service-ready-area 제외" (2026-12-01)
  // 사용자: "filter-items, condition-folding, report-summary, table-report 제외" · "condition-item 제외" — 묶음 · 안 조각도 함께 뺌(목록에 떠돌지 않게)
  const HIDE = ['home-service-ready-area', 'filter-items', 'condition-folding', 'report-summary', 'label-list-item', 'summary-item', 'ruler', 'table-report', 'table-default-all', 'table-default-company', 'table-default-hot',
    'condition-item', 'condition-item-all', 'input-spinner', 'input-item', 'check-select-item', 'bullet-label', 'switch-item',
    // "signal-table 제외" · "comp-search 제외" · "cf-list-sub 제외"
    'signal-table', 'table-default-1', 'table-default-2', 'table-default-3', 'bar/cell-dow-nup', 'comp-search', 'comp-info', 'cf-list-sub',
    'tx-login-link',
    // "결제 항목 5개 부품 제외" — 묶음 · 안 요소도 함께 · "btn-card-add 제외"
    'card-plan', 'card-payment', 'card-payment-summary', 'card-my-plan', 'card-payment-method', 'modal-cancel-plan', 'notice-list', 'segment-filter-plan',
    'plan-list', 'price-row', 'badge-plan', 'plan-row', 'total-row', 'status-msg', 'status-payment', 'tx-btn', 'bullet-list', 'btn-card-add',
    'modal-check-label', 'middle-type', 'sub-part/2', 'field-label',
    'comment-area', 'snb-menu-title', 'detail-sidebar/no', 'segment-base-new', 'menu/menu-left-content', 'menu/menu-right-content', 'snb-favorite-menu-icon',
    'keyword-list', 'snb-report-like-icon', 'snb-empty-list-none', 'snb-empty-btn'];
  // 사용자(12-01): 메뉴명 변경안 v4 영문안 · 복수로 통일 — 왼쪽 메뉴에 보이는 이름(title). 주소 이름(name)은 그대로
  {
    const TITLE = { 'main-home': 'Main Home', chart: 'Charts', 'event-calendar': 'Event Calendars', 'card-plan-new': 'Plan Selection Cards', 'card-payment-new': 'Billing Cards', 'notice-list-new': 'Billing Notices',
      board: 'Notices', 'service-info': 'Service Introduction', banner: 'Banners', 'report-name': 'Report Title Bars', 'cell-summary': 'Summary Cells', 'corp-name': 'Stock Info Bars', 'analysis-info': 'Sector Change Indicators', 'current-card': 'Metric Cards' };
    W.WR_COMPONENTS.forEach(c => { if (TITLE[c.name]) c.title = TITLE[c.name]; });
  }
  // 사용자(12-01): Service Introduction 과 Banners 자리 바꿈(Banners 를 앞으로)
  { const C = W.WR_COMPONENTS, b = C.findIndex(c => c.name === 'banner'), si = C.findIndex(c => c.name === 'service-info'); if (b > si && si >= 0) C.splice(si, 0, C.splice(b, 1)[0]); }
  // Side Menu 쪽 그림 요소 묶음(사용자 12-01: 「이미지가 중구난방이야, 정리」) — 순서도 이 차례로
  {
    const SG = [['메뉴 판', ['menu/menu-left-content', 'menu/menu-right-content']], ['왼쪽 메뉴 줄', ['menu-ui-icon', 'snb-menu-label', 'snb-2d-menu-item', 'snb-favorite-menu-icon']],
      ['오른쪽 목록 줄', ['snb-sub-title', 'snb-add-favorite-item', 'snb-report-list-item', 'snb-rating-list-item', 'keyword-list', 'snb-report-like-icon']], ['토글 · 단추', ['snb-tx-toggle', 'snb-tx-btn', 'btn-favorite']],
      ['빈 목록', ['snb-empty-list-none', 'snb-empty-btn', 'detail-sidebar/no']]];
    const C = W.WR_COMPONENTS, ord = [];
    SG.forEach(([g, ns]) => ns.forEach(n => { const c = C.find(x => x.name === n); if (c) { c.grp = g; if (!(c.in || []).includes('side-menu')) c.in = [...(c.in || []), 'side-menu']; if (g === '메뉴 판') c.wideImg = true; ord.push(c); } }));
    ord.forEach(c => C.splice(C.indexOf(c), 1)); C.push(...ord);
  }
  W.WR_COMP_HIDE.push(...HIDE);
  W.WR_COMPONENTS = W.WR_COMPONENTS.filter(c => !HIDE.includes(c.name));
  W.WR_PATTERNS_READY = true;
})();
