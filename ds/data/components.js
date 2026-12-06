// 공통 부품 — 피그마 원본 '📘 부품 설명' 페이지(15460:6)에서 읽음 (2026-11-29)
// 그림: assets/components/<slug>.png (scripts/crop_components.py 가 구역 캡처에서 잘라 냄)
// box = 구역 캡처 안에서 '부품 모습' 칸 위치(캡처 바깥 여백 40 빼기 전), shot = 구역 캡처 파일
window.WR_COMP_META = { asof: '2026-11-29', page: '15460-6' };
window.WR_COMP_SECTIONS = [
  { id: 'button', group: '일반', name: 'Buttons', shot: 's1' },
  { id: 'nav', group: '탐색', name: 'Navigation & Tabs', shot: 's5' },
  { id: 'input', group: '입력', name: 'Input Fields', shot: 's6' },
  { id: 'search', group: '입력', name: 'Search', shot: 's12' }, // 사용자: "입력에서 search-bar를 분리해서 검색으로 묶어줘" (2026-11-30)
  { id: 'select', group: '입력', name: 'Selection Controls', shot: 's7' },
  { id: 'popover', group: '입력', name: 'Popovers', shot: 's7' }, // 사용자: contents-list-box · snb-list-box 를 선택에서 빼서 그 밑 popover 로 (2026-12-01). 그림은 선택 구역 캡처 그대로
  { id: 'table', group: '데이터 표시', name: 'Tables & Lists', shot: 's8' },
  { id: 'content', group: '일반', name: 'Headings & Text', shot: 's2' }, // 사용자(12-01): Tables & Lists 밑으로
  { id: 'tag', group: '데이터 표시', name: 'Tags & Chips', shot: 's9' },
  { id: 'feedback', group: '피드백', name: 'Dialogs & Feedback', shot: 's10' },
  // 로고 = 앱 아이콘 부품 2개 + 아이콘 목록에 있던 로고(WR_ICON_PLACE). 사용자: "아이콘과 로고(앱 아이콘)을 분리" (2026-11-30) · 사용자(12-01): Logos & Icons 를 Dialogs & Feedback 밑으로
  // 사용자: "로고·아이콘 으로 항목을 만들고, WR-icon과 아이콘들을 넣어줘" (2026-12-01) → 메뉴 · 개요에서 한 묶음(아이콘은 joinPrev 로 앞 묶음 안에)
  { id: 'app-icon', group: '일반', name: 'Logos & Icons', shot: 's4' },
  { id: 'icon', group: '일반', name: 'Icons', shot: 's3', joinPrev: true },
  // 요소 = 다른 부품 안에 들어가는 작은 조각(단독으로 거의 안 씀). 부품마다 in = 들어가는 곳 (2026-11-30)
  { id: 'element', group: '요소', name: 'Component Parts', shot: 's11', note: '다른 부품 안에 들어가는 작은 조각이에요. 보통 단독으로 쓰지 않고, 들어가는 곳의 부품을 써요.' },
];
const N = '연결된 것 없음';
window.WR_COMPONENTS = [
  // 1. 일반 / 버튼
  { s: 'button', name: 'btn-fill-primary', desc: '주된 동작에 쓰는 채운 버튼 (가장 강하게 강조)', props: [['label', '글자 (기본: button)'], ['state', 'default · hover · disabled'], ['size', 'xxs · xs · sm · md · lg']], do: ['한 영역에서 가장 중요한 동작 하나에만 써요. (예: 결제하기 · 조회)', '놓이는 영역 높이에 맞춰 크기(xxs ~ lg)를 골라요.'], dont: ['한 줄에 채운 주 버튼을 여러 개 나란히 두지 않아요. 보조 동작은 btn-ot-primary 로 써요.'], tok: { 색: 'bg-btn-fill-primary · bg-btn-fill-primary-disabled · bg-btn-fill-primary-hover · tx-btn-fill-primary · tx-btn-fill-primary-disabled · tx-btn-fill-primary-hover', 글자: 'body/14-medium · caption/12-medium · title/16-semibold', 모서리: 'radius-6 · radius-8', 그림자: N }, box: [129, 358, 862, 309] },
  { s: 'button', name: 'btn-fill-secondary', desc: '두 번째로 강조하는 채운 버튼', props: [['label', '글자 (기본: button)'], ['state', 'default · hover · disabled'], ['size', 'xs · sm · xxs']], do: ['주 버튼보다 덜 중요한 확정 동작에 써요.'], dont: ['혼자서 화면의 가장 중요한 동작을 맡기지 않아요.'], tok: { 색: 'bg-btn-fill-secondary · bg-btn-fill-secondary-disabled · bg-btn-fill-secondary-hover · tx-btn-fill-secondary · tx-btn-fill-secondary-disabled · tx-btn-fill-secondary-hover', 글자: 'caption/12-medium', 모서리: 'radius-6', 그림자: N }, box: [1169, 358, 862, 190] },
  { s: 'button', name: 'btn-fill-tertiary', desc: '세 번째로 강조하는 채운 버튼', props: [['label', '글자 (기본: button)'], ['state', 'default · hover · disabled'], ['size', 'xs · sm · md · xxs · lg']], do: ['강조는 필요하지만 주 버튼만큼 세지 않아도 될 때 써요.'], dont: ['주 버튼과 같은 줄에서 같은 무게의 동작으로 나란히 두지 않아요.'], tok: { 색: 'bg-btn-fill-secondary-disabled · bg-btn-fill-tertiary · bg-btn-fill-tertiary-hover · tx-btn-fill-secondary-disabled · tx-btn-fill-tertiary · tx-btn-fill-tertiary-hover', 글자: 'caption/12-medium', 모서리: N, 그림자: N }, box: [2209, 358, 862, 309] },
  { s: 'button', name: 'btn-ot-primary', desc: '테두리만 있는 버튼. 채운 버튼 옆 보조 동작에 씀', props: [['label', '글자 (기본: button)'], ['state', 'default · hover · disabled'], ['size', 'xxs · xs · sm · md · lg']], do: ['취소 · 이전처럼 채운 버튼 옆의 보조 동작에 써요.'], dont: ['화면에서 가장 중요한 동작을 테두리 버튼으로 두지 않아요.'], tok: { 색: 'bd-btn-ot-primary · bd-btn-ot-primary-disabled · bd-btn-ot-primary-hover · bg-btn-ot-primary · bg-btn-ot-primary-disabled · bg-btn-ot-primary-hover · tx-btn-ot-primary · tx-btn-ot-primary-disabled · tx-btn-ot-primary-hover', 글자: 'body/14-medium · caption/12-medium · title/16-semibold', 모서리: 'radius-6', 그림자: N }, box: [3249, 358, 862, 309] },
  { s: 'button', name: 'btn-ot-secondary', desc: '약하게 강조하는 테두리 버튼, 아이콘을 켤 수 있음', props: [['label', '글자 (기본: 리포트 보기)'], ['state', 'default · hover · disabled'], ['show-icon', 'false · true'], ['size', 'lg · md']], do: ['아이콘과 함께 약하게 강조할 때 써요. 크기는 lg · md 두 가지예요.'], dont: ['작은 영역에 맞추려고 lg 를 줄여 쓰지 않아요. 작은 곳엔 md 를 써요.'], tok: { 색: 'bd-btn-ot-tertiary · bd-btn-ot-tertiary-disabled · bd-btn-ot-tertiary-hover · bg-btn-ot-tertiary · bg-btn-ot-tertiary-disabled · bg-btn-ot-tertiary-hover · bg-icon · bg-icon-hover · ic-on-color-alpha-85 · ic-tertiary · tx-btn-ot-secondary · tx-btn-ot-secondary-disabled · tx-btn-ot-tertiary · tx-btn-ot-tertiary-disabled · tx-btn-ot-tertiary-hover', 글자: N, 모서리: N, 그림자: N }, box: [4289, 358, 862, 344] },
  { s: 'button', name: 'btn-uiform', desc: '검색·필터 영역의 기능 버튼 (종목 추가 · 스크리너 · 초기화), 색 gray/iris', props: [['type', 'add-stock · reset-conditions · screener · btn-login · reset-filters'], ['state', 'default · hover']], do: ['검색 · 필터 영역의 기능 버튼(종목 추가 · 스크리너 · 초기화)에 써요.'], dont: ['대화 상자의 확인 · 취소 버튼 대신 쓰지 않아요.'], tok: { 색: 'bd-btn-ot-primary · bd-btn-ot-primary-hover · bd-btn-ot-secondary · bd-btn-ot-secondary-hover · bg-area-hover · bg-btn-ot-primary · bg-btn-ot-primary-hover · bg-btn-ot-secondary · bg-btn-ot-secondary-hover · ic-menu-default · ic-menu-selected · ic-menu-selected-hover · tx-btn-ot-primary · tx-btn-ot-primary-hover · tx-btn-ot-secondary · tx-btn-ot-secondary-hover · tx-link · tx-text-selected · tx-text-selected-hover', 글자: 'body/14-medium', 모서리: 'radius-4 · radius-full', 그림자: N }, box: [5329, 358, 862, 218] },
  // 1. 일반 / 콘텐츠 조각
  { s: 'content', name: 'content-title', desc: '콘텐츠 제목 줄 (제목·개수 영역)', props: [['title-area', 'true · false'], ['count-area', 'true · false']], do: ['콘텐츠 묶음 맨 위에 제목과 개수를 한 줄로 보여 줄 때 써요.'], dont: ['화면 제목(title)과 같은 자리에 겹쳐 쓰지 않아요.'], tok: { 색: 'bd-select · bg-select · ic-select · tx-count · tx-select · tx-title · tx-unit', 글자: 'title/16-bold', 모서리: 'radius-full', 그림자: N }, box: [129, 358, 862, 249] },
  { s: 'content', name: 'heading-title', desc: '단계별 제목 (h2~h5)', props: [['h2-text', '글자 (기본: 실시간 속보)'], ['h3-text', '글자 (기본: 종목명)'], ['h4-text', '글자 (기본: 서브 타이틀)'], ['h5-text', '글자 (기본: 타이틀)'], ['type', 'h2 · h3 · h4 · h5'], ['state', 'default · hover'], ['sub', 'false · true'], ['link', 'true · false']], do: ['h2 → h3 → h4 → h5 순서로 내려가며 위계를 보여 줘요.'], dont: ['글자 크기를 맞추려고 단계를 건너뛰지 않아요.'], tok: { 색: 'ic-brand · ic-menu-selected · ic-ui · ic-ui-hover · tx-sidemenu-category · tx-sidemenu-selected · tx-title · tx-unit', 글자: N, 모서리: N, 그림자: N }, box: [2209, 358, 862, 416] },
  { s: 'content', name: 'title-unit', desc: '제목 줄 (선택·기간·링크·정보 아이콘)', props: [['title', '글자 (기본: 타이틀)'], ['show-title', 'true · false'], ['selector', 'true · false'], ['date-range', 'true · false'], ['link', 'false · true'], ['state', 'default · hover'], ['info-icon', 'false · true']], do: ['구역 제목 옆에 기간 · 선택 · 링크를 함께 둘 때 써요.', '필요한 요소만 켜요.'], dont: ['켤 수 있는 요소를 모두 켜서 한 줄을 복잡하게 만들지 않아요.'], tok: { 색: 'ic-inverse · ic-ui · ic-ui-hover · ic-ui-light · tx-title · tx-unit', 글자: 'title/16-bold', 모서리: N, 그림자: N }, box: [1169, 358, 862, 550] },
  { s: 'content', name: 'count-unit', desc: '개수·단위 표시 줄', props: [['report-count', 'true · false'], ['unit', 'true · false'], ['listing-select', 'true · false'], ['base-add', 'false · true']], do: ['목록 위에 개수 · 단위 · 보기 개수 선택을 한 줄로 보여 줄 때 써요.'], dont: ['같은 단위를 표 머리와 여기 두 곳에 겹쳐 적지 않아요.'], tok: { 색: 'bd-select · bg-select · divider-vertical · ic-select · tx-count · tx-select · tx-unit', 글자: N, 모서리: 'radius-full', 그림자: N }, box: [3249, 358, 862, 366] },
  { s: 'content', name: 'comment-area', desc: '표 아래 설명 글 영역 (줄 수 1~5)', props: [['line-count', '4 · 3 · 2 · 1 · 5 · 6']], do: ['표 · 차트 아래에 기준 · 출처 같은 설명을 줄 수(1~6)에 맞춰 써요.'], dont: ['본문처럼 긴 글을 넣지 않아요.'], tok: { 색: 'bg-data · ic-ui · tx-description', 글자: N, 모서리: N, 그림자: N }, box: [4289, 358, 862, 759] },
  // 1. 일반 / 앱 아이콘
  { s: 'app-icon', name: 'WR-web-icon', desc: '', props: [], do: ['앱 · 바로가기 아이콘처럼 와이즈리포트를 나타내는 정사각형 그림에 써요.'], dont: ['늘이거나 색을 바꾸지 않아요.'], tok: { 색: '연결된 것 없음 (그림 그대로)' }, box: [129, 358, 862, 329] },
  { s: 'app-icon', name: 'WR-channel-icon', desc: '', props: [], do: ['채팅 상담 창의 프로필 그림에 써요.'], dont: ['다른 곳의 로고 대신 쓰지 않아요.'], tok: { 색: '연결된 것 없음 (그림 그대로)' }, box: [1169, 358, 862, 329] },
  // 3. 탐색 / 메뉴·탭·틀
  { s: 'nav', name: 'navigation-top', desc: '화면 맨 위 메뉴 줄', props: [['type', 'home · top-title · non-title'], ['description', 'false · true']], do: ['화면 맨 위에 한 번만 써요. 홈은 type=home 이에요.'], dont: ['한 화면에 두 개 이상 두지 않아요.'], tok: { 색: 'bd-btn-ot-primary · bd-light · bd-topline · bg-btn-fill-primary · bg-btn-ot-primary · bg-main-searchbar · bg-topmenu-bar · ic-logo-wisereport · ic-ui · tx-bread-crumb · tx-btn-fill-primary · tx-btn-ot-primary · tx-description · tx-link · tx-select-placeholder · tx-topmenu-title', 글자: 'caption/12-medium · heading/19-semibold · title/15-semibold', 모서리: 'radius-24 · radius-4 · radius-6 · radius-full', 그림자: N }, box: [129, 358, 862, 304] },
  { s: 'nav', name: 'menu/menu-left', desc: '상단 메뉴 왼쪽 묶음', props: [['state', 'collapsed · expand']], do: ['상단 메뉴의 왼쪽 묶음 그대로 써요. 접힘 · 펼침 상태로 바꿔요.'], dont: ['안의 일부를 떼어 다른 곳에 따로 쓰지 않아요.'], tok: { 색: 'bd-light · bd-subtle · bg-sidemenu-main · bg-sidemenu-sub · ic-menu-default · ic-menu-favorite · tx-sidemenu-category · tx-sidemenu-default · tx-sidemenu-title', 글자: 'label/13-medium', 모서리: 'radius-2 · radius-6 · radius-8', 그림자: N }, box: [1169, 358, 862, 1011] },
  { s: 'nav', name: 'menu/menu-right', desc: '상단 메뉴 오른쪽 묶음', props: [['state', 'collapsed · expand-menu-feed · expand-menu-favorite']], do: ['상단 메뉴의 오른쪽 묶음(피드 · 즐겨찾기 펼침)에 써요.'], dont: ['안의 일부를 떼어 다른 곳에 따로 쓰지 않아요.'], tok: { 색: 'bd-btn-add · bd-light · bd-segbtn-area · bd-subtle · bg-btn-add · bg-segbtn-area · bg-segbtn-selected · bg-segbtn-unselected · bg-sidemenu-main · bg-sidemenu-sub · bg-snb-icon-selected · ic-brand · ic-decrease · ic-flat · ic-increase · ic-menu-default · ic-menu-selected · ic-new · ic-ui · tx-caption · tx-description · tx-label · tx-primary · tx-segbtn-selected · tx-segbtn-unselected · tx-sidemenu-category · tx-sidemenu-default · tx-sidemenu-hover · tx-sidemenu-title · tx-snb-selected · tx-tertiary · tx-text · tx-text-hover', 글자: 'caption/12-medium · label/13-medium', 모서리: 'radius-6 · radius-full', 그림자: N }, box: [2209, 358, 862, 2178] },
  // 사용자: "linetab 위치에 service-tab을 넣고, 부속요소로 tab와 service-sub-tab-btn을 넣어줘" (2026-11-30, 피그마 패턴 03. 리포트 부품) 
  { s: 'nav', name: 'service-tab', desc: '서비스 화면 맨 위 탭 줄 — 큰 탭(tab) + 아래 작은 탭(service-sub-tab-btn)', props: [['sub-tab', 'true · false']], do: ['리포트 · 기업분석 같은 서비스 화면 맨 위에서 분류를 고를 때 써요.'], dont: ['화면 안 작은 영역의 탭으로 쓰지 않아요. 그때는 segment 나 tab-service-info-menu 예요.'], tok: { 색: 'divider-gap · bg-select-sub · bd-tab-selected · tx-linetab-selected · tx-linetab-unselected · tx-linetab-hover · bg-tab-fill-primary-selected · tx-tab-selected · bg-tab-unselected · bd-tab · tx-tab-unselected', 글자: N, 모서리: 'radius-4', 그림자: N }, box: [0, 0, 0, 0], src: '패턴 03. 리포트' },
  { s: 'nav', name: 'linetab', desc: '밑줄 탭', props: [['label', '글자 (기본: tab)'], ['state', 'unselected · selected · hover · disabled']], do: ['같은 화면 안에서 내용을 바꿔 보여 줄 때 써요.'], dont: ['다른 화면으로 옮겨 가는 메뉴로 쓰지 않아요.'], tok: { 색: 'divider-linetab-selected · tx-linetab-disabled · tx-linetab-hover · tx-linetab-selected · tx-linetab-unselected', 글자: N, 모서리: N, 그림자: N }, box: [3249, 358, 862, 140] },
  { s: 'nav', name: 'footer-area', desc: '화면 맨 아래 정보 영역', props: [['type', 'default · home']], do: ['모든 화면 맨 아래에 써요. 홈은 type=home 이에요.'], dont: ['내용 중간에 넣지 않아요.'], tok: { 색: 'bd-light · bg-data · bg-primary · divider-vertical · ic-flat · tx-footer-text-dark · tx-footer-text-light · tx-text-light', 글자: N, 모서리: 'radius-10', 그림자: N }, box: [5329, 358, 862, 300] },
  { s: 'nav', name: 'browser', desc: '브라우저 틀 (화면 시안용 겉틀)', props: [['bookmark', 'true · false'], ['size', '1920 · 1440']], do: ['화면 시안을 보여 줄 때 겉틀로만 써요.'], dont: ['실제 화면 부품으로 개발에 넘기지 않아요.'], tok: { 색: N, 글자: N, 모서리: N, 그림자: N }, box: [6369, 358, 862, 417] },
  // 4. 입력 / 입력
  { s: 'input', name: 'input-base', desc: '글자를 입력하는 칸의 기본형 (일반 · 비밀번호). 입력 중 · 오류 · 비활성 · 유효성 확인 상태 포함', props: [['placeholder', '글자 (기본: 아이디 입력)'], ['typed-text', '글자 (기본: fnguide_01)'], ['type', 'text-field · pw-field · code-field'], ['state', 'default · focused · typing · typing-open · typed · typed-open · error · disabled · validation-default · validation-typing · validation-typed · validation-typed-done · validation-error · drag · error-placeholder']], do: ['상태 순서(기본 · 마우스 올림 · 누름 · 입력 중 · 입력됨 · 비활성 · 오류)를 그대로 써요.', '오류일 때는 칸 아래에 무엇을 고치면 되는지 문구를 함께 보여 줘요.'], dont: ['빨간 테두리만으로 오류를 알리지 않아요.'], tok: { 색: 'bd-input · bd-input-disabled · bd-input-error · bd-input-focus · bg-cursor · bg-input · bg-input-disabled · bg-input-error · bg-input-focus · bg-text-selection · ic-disabled · ic-ui · tx-disabled · tx-input · tx-input-disabled · tx-input-placeholder · tx-link · tx-placeholder', 글자: 'body/14-medium', 모서리: 'radius-8', 그림자: N }, box: [129, 358, 862, 2070] },
  { s: 'search', name: 'service-search-bar', desc: '서비스 화면(리포트·기업분석 등)의 검색창. 여러 종목 검색과 칩 표시를 켤 수 있음', props: [['type', 'main · sub'], ['multi-search', 'true · false'], ['state', 'default · focused · typing · typed · typed-max · hover'], ['show-chip', 'true · false']], do: ['리포트 · 기업분석 같은 서비스 화면의 검색에 써요. 여러 종목은 칩으로 보여 줘요.', '칩이 가득 차면 typed-max 상태로 더 넣을 수 없다고 알려요.'], dont: ['홈 · 상단 메뉴 검색에는 쓰지 않아요. 그곳은 home-search-bar 예요.'], tok: { 색: 'bd-default · bd-search-focus · bd-tag · bg-primary · bg-search-focus · bg-select · divider-vertical · ic-menu-selected · ic-primary · ic-ui · ic-ui-hover · tx-primary · tx-select-label · tx-select-placeholder · tx-select-selected', 글자: N, 모서리: 'radius-full', 그림자: N }, box: [129, 358, 862, 1723] },
  { s: 'search', name: 'home-search-bar', desc: '메인(홈)과 상단 메뉴의 검색창', props: [['multi-search', 'false'], ['state', 'default · focused · typing · hover · typed'], ['show-type', 'false'], ['type', 'home · snb']], do: ['홈과 상단 메뉴의 검색에만 써요.'], dont: ['서비스 화면 안의 검색에는 쓰지 않아요. 그곳은 service-search-bar 예요.'], tok: { 색: 'bd-default · bd-search-focus · bg-main-searchbar · bg-primary · bg-search-focus · ic-primary · ic-ui · ic-ui-hover · tx-select-placeholder · tx-text', 글자: 'body/14-medium', 모서리: 'radius-full', 그림자: N }, box: [1169, 358, 862, 504] },
  // 4. 입력 / 선택
  { s: 'select', name: 'checkbox', desc: '보통 위계로 활성화 여부를 제어할 때 써요. 두 개 이상 사용할 수 있습니다.', props: [['size', 'small'], ['state', 'unchecked · unchecked hover · checked · partial · checked hover · partial hover'], ['disabled', 'false · true']], do: ['여러 개를 고르거나 하나를 켜고 끌 때 써요.'], dont: ['여러 보기 중 하나만 골라야 하면 쓰지 않아요. 그때는 radio 예요.'], tok: { 색: 'bd-primary · bd-primary-hover · bg-check-selected-disabled · bg-disabled · bg-primary · bg-ui-select · bg-ui-select-hover · ic-inverse', 글자: N, 모서리: 'radius-2', 그림자: N }, box: [129, 382, 862, 203] },
  { s: 'select', name: 'checkbox-round', desc: '동그란 체크 표시', props: [['mode', 'light'], ['type', 'unchecked · unchecked hover · checked · checked hover · disabled']], do: ['목록에서 고른 것을 동그란 체크로 보여 줄 때 써요.'], dont: ['한 화면에서 네모 checkbox 와 섞어 쓰지 않아요.'], tok: { 색: 'bd-primary · bd-primary-hover · bg-ui-select · bg-ui-select-hover · ic-on-color', 글자: N, 모서리: 'radius-10', 그림자: N }, box: [1169, 358, 862, 104] },
  { s: 'select', name: 'radio', desc: '여러 보기 중 하나만 고르는 동그라미 버튼', props: [['state', 'unselected · unselected-hover · selected · selected-hover'], ['size', '20'], ['disabled', 'true · false']], do: ['여러 보기 중 하나만 고를 때 써요. 처음부터 하나를 골라 둬요.'], dont: ['여러 개를 고를 수 있는 곳에는 쓰지 않아요. 그때는 checkbox 예요.'], tok: { 색: 'bd-primary · bd-primary-hover · bg-check-selected-disabled · bg-primary · bg-ui-select · bg-ui-select-hover', 글자: N, 모서리: N, 그림자: N }, box: [2209, 358, 862, 188] },
  { s: 'select', name: 'switch', desc: '켜고 끄는 스위치', props: [['state', 'default · hover · disabled'], ['switch-on', 'true · false'], ['size', 'xs · lg · md']], do: ['누르면 바로 켜지고 꺼지는 설정에 써요.'], dont: ['저장 버튼을 눌러야 적용되는 곳에는 쓰지 않아요. 그때는 checkbox 예요.'], tok: { 색: 'bd-switch-disabled · bd-switch-knob · bg-switch-default · bg-switch-disabled · bg-switch-hover · bg-switch-knob · bg-switch-knob-disabled · bg-switch-selected · bg-switch-selected-hover · bg-switch-unselected', 글자: N, 모서리: 'radius-full', 그림자: 'Material Design Shadows/1' }, box: [3249, 358, 862, 360] },
  { s: 'select', name: 'segment-filter-fixable', desc: 'segment 칸 2~6개를 묶은 선택 줄', props: [['number', '2 · 3 · 4 · 5 · 6'], ['selected', '1 · 2 · 3 · 4 · 5 · 6']], do: ['보기 2~6개 중 하나를 골라 바로 바꿔 보여 줄 때 써요.'], dont: ['보기가 7개 이상이면 쓰지 않아요. 그때는 input-select 예요.'], tok: { 색: 'bd-segbtn-area · bg-segbtn-area · bg-segbtn-selected · bg-segbtn-unselected · tx-segbtn-selected · tx-segbtn-unselected', 글자: 'body/13-medium-tight', 모서리: 'radius-full', 그림자: N }, box: [4289, 358, 862, 656] },
  { s: 'select', name: 'segment-filter-size', desc: 'segment 칸 2~6개를 묶은 선택 줄 (크기 다른 판)', props: [['number', '2 · 3 · 4 · 5 · 6'], ['selected', '1 · 2 · 3 · 4 · 5 · 6']], do: ['segment-filter-fixable 과 같은 쓰임의 크기 다른 판이에요.'], dont: ['한 화면에서 fixable 과 섞어 쓰지 않아요.'], tok: { 색: 'bd-segbtn-area · bg-segbtn-area · bg-segbtn-selected · bg-segbtn-unselected · tx-segbtn-selected · tx-segbtn-unselected', 글자: 'body/13-medium-tight', 모서리: 'radius-full', 그림자: N }, box: [5329, 358, 862, 972] },
  { s: 'select', name: 'input-select', desc: '값을 고르는 상자 (서비스형 · 필터형, 크기 3가지)', props: [['text', '글자 (기본: 전체)'], ['label-1', '글자 (기본: 조회 서비스)'], ['label-2', '글자 (기본: 조회기간)'], ['date', '글자 (기본: 2024.06.15-2025.06.15)'], ['service', '글자 (기본: WiseReport)'], ['type', 'select · select-label'], ['state', 'default · hover · selected'], ['show-label', 'true · false'], ['size', 'md · sm · lg']], do: ['값을 목록에서 고를 때 써요. 옆 입력칸과 크기(sm · md · lg)를 맞춰요.'], dont: ['보기가 2~3개뿐이면 쓰지 않아요. 그때는 segment 나 radio 예요.'], tok: { 색: 'bd-input · bd-select-hover · bd-select-selected · bg-select · bg-select-hover · bg-select-selected · ic-secondary · tx-select · tx-select-caption-hover · tx-select-hover · tx-select-label', 글자: 'body/14-medium', 모서리: 'radius-4 · radius-6 · radius-8', 그림자: N }, box: [6369, 358, 862, 594] },
  { s: 'select', name: 'box-text-select', desc: '글자로 된 값을 고르는 상자 (필터용). 라벨 표시, 너비 고정/자동', props: [['type', 'filter-fix · filter-label-fix · filter-placeholder-fix · filter-auto · filter-label-auto · filter-placeholder-auto'], ['state', 'default · hover · disabled · selected · selected-hover'], ['label', 'true · false'], ['between', 'fix · auto']], do: ['필터에서 글자로 된 값을 고를 때 써요. 무엇을 고르는지 헷갈리면 라벨을 켜요.'], dont: ['보기가 2~3개뿐이면 쓰지 않아요. 그때는 segment 예요.'], tok: { 색: 'bd-select · bd-select-disabled · bd-select-hover · bd-select-selected · bd-select-selected-hover · bg-select · bg-select-disabled · bg-select-hover · bg-select-selected · bg-select-selected-hover · ic-disabled · ic-menu-selected · ic-select · ic-select-hover · tx-select · tx-select-disabled · tx-select-hover · tx-select-label · tx-select-placeholder · tx-select-selected · tx-select-selected-hover', 글자: 'body/14-semibold-tight', 모서리: 'radius-full', 그림자: N }, box: [7409, 358, 862, 896] },
  { s: 'select', name: 'box-date-select', desc: '기간(날짜)을 고르는 상자. 라벨 표시, 너비 고정/자동', props: [['type', 'filter-label · filter-auto · filter-fix'], ['state', 'default · hover · disabled · selected · selected-hover'], ['between', 'fix · auto'], ['show-label', 'true · false']], do: ['기간(시작일 ~ 끝일)을 고르는 필터에 써요.'], dont: ['날짜를 글자 입력칸으로 직접 받지 않아요.'], tok: { 색: 'bd-select · bd-select-hover · bd-select-selected · bd-select-selected-hover · bg-select · bg-select-hover · bg-select-selected · bg-select-selected-hover · ic-disabled · ic-inverse · ic-menu-selected · ic-menu-selected-hover · ic-select · ic-select-hover · ic-ui-light · tx-select · tx-select-disabled · tx-select-hover · tx-select-label · tx-select-selected · tx-select-selected-hover', 글자: 'body/14-medium-tight', 모서리: 'radius-full', 그림자: N }, box: [8449, 358, 862, 588] },
  { s: 'select', name: 'select-viewcount', in: ['service-tab'], desc: '테두리 없이 글자와 화살표로 고르는 선택', props: [['text', '글자 (기본: 15개씩 보기)'], ['state', 'hover · disabled · default']], do: ['보기 개수처럼 가볍게 바꾸는 값에 써요.'], dont: ['중요한 필터에는 쓰지 않아요. 눈에 덜 띄어요.'], tok: { 색: 'bd-select · bd-select-hover · bg-primary · bg-select · bg-select-hover · ic-select · ic-select-hover · ic-ui · tx-select · tx-select-disabled · tx-select-hover', 글자: N, 모서리: 'radius-full', 그림자: N }, box: [9489, 358, 862, 103] },
  { s: 'popover', name: 'contents-list-box', desc: 'dropdown-list 줄들을 담는 목록 상자', props: [['type', 'default · selected-value · section-border']], do: ['contents-list-item 줄들을 담아 펼친 목록으로 보여 줘요.'], dont: ['줄이 많다고 상자를 화면 끝까지 늘리지 않아요. 높이를 정하고 스크롤해요.'], tok: { 색: 'bd-ddl-box · bd-ddl-hover · bg-ddl-selected · bg-primary · bg-primary-hover · divider-light · tx-ddl-selected · tx-text', 글자: 'body/14-medium', 모서리: 'radius-10 · radius-6', 그림자: 'default dropshadow' }, box: [10529, 358, 862, 314] },
  { s: 'popover', name: 'snb-list-box', desc: 'dropdown-ui-list 줄들을 담는 상자 (1단 · 2단)', props: [['type', 'default · with-submenus · with-btn'], ['property', 'setting · user']], do: ['snb-menu-list-item 줄들을 담는 상자예요(1단 · 2단).'], dont: ['일반 선택 목록 상자로 쓰지 않아요. 그때는 contents-list-box 예요.'], tok: { 색: 'bd-ddl-box · bd-ddl-hover · bg-btn-fill-primary · bg-ddl · bg-ddl-hover · bg-primary · divider-light · ic-ui · tx-btn-fill-primary · tx-ddl · tx-ddl-hover · tx-sidemenu-selected', 글자: N, 모서리: 'radius-10 · radius-12 · radius-6', 그림자: 'default dropshadow' }, box: [11569, 358, 862, 512] },
  // 5. 데이터 표시 / 표·목록
  { s: 'table', name: 'th-lines', desc: '표 머리줄 칸 (한 줄, 정렬 아이콘)', props: [['align', 'left · right · center'], ['ordering', 'true · false'], ['icon', 'true · false'], ['line', '1 · 2']], do: ['표 머리줄 칸이에요. 정렬할 수 있는 열에만 정렬 아이콘을 켜요.', '숫자 열은 오른쪽, 글자 열은 왼쪽 정렬을 아래 칸과 맞춰요.'], dont: ['모든 열에 정렬 아이콘을 켜지 않아요.'], tok: { 색: 'bg-table-th · ic-inverse · ic-ui-light · tx-th', 글자: 'table/13-medium', 모서리: N, 그림자: N }, box: [129, 358, 862, 629] },
  { s: 'table', name: 'th-text', in: ['th-lines'], desc: '표 머리줄 글자 (선택·단위·아이콘)', props: [['label', '글자 (기본: 라벨)'], ['selected', 'false · true'], ['unit', 'true · false'], ['icon', 'false'], ['line', '1 · 2']], do: ['표 머리줄 글자예요. 단위가 있으면 unit 을 켜요.'], dont: ['같은 단위를 열마다 반복해 적지 않아요. 표 위 단위 표기로 모아요.'], tok: { 색: 'tx-th · tx-th-selected · tx-unit', 글자: 'table/13-medium', 모서리: N, 그림자: N }, box: [1169, 358, 862, 216] },
  { s: 'table', name: 'td-first-text', in: ['cell-tree'], desc: '표 첫 칸의 글자 (단위·정보 아이콘·가로 머리)', props: [['label', '글자 (기본: 라벨)'], ['type', 'default · bold'], ['state', 'default · selected'], ['info', 'true · false'], ['unit', 'true · false'], ['direction', 'vertical · horizontal']], do: ['표 첫 칸의 항목 이름이에요. 설명이 필요한 항목에만 정보 아이콘을 켜요.'], dont: ['첫 칸 이름을 줄여 쓰거나 기호만 두지 않아요.'], tok: { 색: 'ic-inverse · ic-ui-light · tx-cell · tx-th · tx-th-accent · tx-th-selected · tx-unit', 글자: 'table/13-medium', 모서리: N, 그림자: N }, box: [2209, 358, 862, 748] },
  { s: 'table', name: 'cell-tree', desc: '표의 첫 칸 (들여쓰기·접고 펴기 단추)', props: [['type', 'default · has-children'], ['depth', '0depth · 1depth · 2depth'], ['has-children', 'true · false'], ['expanded', 'true · false'], ['tone', 'sub · default'], ['align', 'left · center']], do: ['위아래 단계가 있는 표의 첫 칸이에요. 접고 펴기는 아래 단계가 있을 때만 켜요.'], dont: ['2단계(2depth)보다 깊게 만들지 않아요.'], tok: { 색: 'bg-table-first-col-sub · bg-table-th · divider-gap · divider-light · ic-quaternary · tx-cell', 글자: N, 모서리: N, 그림자: N }, box: [3249, 358, 862, 494] },
  { s: 'table', name: 'cell-text-link', desc: '표 칸: 눌러서 이동하는 글자 (읽음·잠금·플래시 표시 등)', props: [['label', '글자 (기본: 바로가기)'], ['align', 'center · right · left'], ['flash', 'true · false'], ['lock-content', 'true · false'], ['state', 'default · hover'], ['read', 'false · true'], ['best-analyst', 'false · true'], ['stock', 'false · true'], ['link', 'false · true'], ['strikethrough', 'false']], do: ['눌러서 다른 화면으로 옮겨 가는 글자 칸이에요. 읽은 것은 read 로 흐리게 보여 줘요.'], dont: ['옮겨 가지 않는 글자에는 쓰지 않아요. 그때는 cell-data 예요.'], tok: { 색: 'bg-tag · bg-tag-market-1 · ic-caution · ic-ui · ic-ui-hover · ic-warning · tx-badge · tx-link · tx-tag-market-1 · tx-text · tx-text-read', 글자: 'body/14-regular-tight · caption/11-medium', 모서리: 'radius-4 · radius-6', 그림자: N }, box: [4289, 358, 862, 1659] },
  { s: 'table', name: 'pagination', desc: '쪽 넘기기 묶음', props: [['type', 'first · last']], do: ['목록 · 표 아래 가운데에 써요.'], dont: ['계속 불러오는(무한 스크롤) 목록과 함께 쓰지 않아요.'], tok: { 색: 'bg-btn-default · bg-btn-selected · ic-disabled · ic-menu-default · tx-btn-selected · tx-btn-unselected', 글자: N, 모서리: 'radius-6 · radius-8', 그림자: N }, box: [5329, 358, 862, 101] },
  { s: 'table', name: 'scroll-bar', desc: '스크롤 막대', props: [['type', 'normal · thin'], ['bg', 'false · true'], ['border-bt', 'false · true']], do: ['내용이 넘치는 영역의 스크롤 막대예요. 좁은 영역은 thin 을 써요.'], dont: ['내용이 넘치지 않는 곳에 미리 넣어 두지 않아요.'], tok: { 색: 'bd-scroll · bg-scroll · bg-scroll-back', 글자: N, 모서리: 'radius-full', 그림자: 'iOS/Materials/Chrome' }, box: [6369, 358, 862, 627] },
  { s: 'table', name: 'empty-case', desc: '내용이 없을 때 보여주는 빈 화면', props: [['type', 'message-description · message · chart-data · table-data']], do: ['데이터가 없을 때 이유와 다음에 할 일을 함께 보여 줘요. (예: 관심 있는 종목과 애널리스트를 추가해 보세요.)'], dont: ['빈 표나 빈칸만 남겨 두지 않아요.'], tok: { 색: 'bg-primary · divider-light · tx-description · tx-text', 글자: N, 모서리: N, 그림자: N }, box: [7409, 358, 862, 1539] },
  // 5. 데이터 표시 / 태그·chip
  { s: 'tag', name: 'tag-basic', desc: '기본 태그 (모양·크기·지우기 아이콘)', props: [['text', '글자 (기본: 삼성바이오로직스)'], ['style', 'fill-secondary · outline'], ['size', 'md · sm'], ['state', 'default · hover'], ['right-icon', 'false · true'], ['shape', 'round · square'], ['type', 'default · accent']], do: ['분류 · 속성을 짧게 보여 줄 때 써요. 지우기 아이콘은 고른 필터를 지울 때만 켜요.'], dont: ['누르면 다른 화면으로 가는 버튼처럼 쓰지 않아요.'], tok: { 색: 'bd-btn-ot-secondary · bd-tag · bd-tag-hover · bg-btn-ot-secondary · bg-primary · bg-primary-hover · bg-secondary · bg-secondary-hover · ic-menu-hover · ic-ui · ic-ui-hover · tx-tag-accent · tx-text', 글자: N, 모서리: 'radius-4 · radius-full', 그림자: N }, box: [129, 358, 862, 933] },
  { s: 'tag', name: 'tag-market', desc: '시장 구분 태그 (코스피·코스닥 등)', props: [['type', 'kospi · kosdaq · konex · type4 · unlisted · oversea · type12 · type11 · type10 · type9 · type8 · type7'], ['style', 'default · bg-none']], do: ['종목 이름 옆에 시장(코스피 · 코스닥 등)을 보여 줄 때 써요.'], dont: ['시장 구분이 아닌 다른 분류에 이 태그 색을 빌려 쓰지 않아요.'], tok: { 색: 'bd-tag · bd-tag-market-5 · bg-tag-market-1 · bg-tag-market-2 · bg-tag-market-3 · bg-tag-market-4 · bg-tag-market-6 · cp-bg-green-hover · cp-bg-purple-hover · cp-bg-red-hover · cp-bg-yellow-hover · tx-tag-market-1 · tx-tag-market-2 · tx-tag-market-3 · tx-tag-market-4 · tx-tag-market-5 · tx-tag-market-6', 글자: 'caption/11-medium', 모서리: 'radius-6', 그림자: N }, box: [1169, 358, 862, 267] },
  { s: 'tag', name: 'tag-keywords', desc: '검색 키워드 태그', props: [['type', 'hover · default · selected · selected-hover'], ['size', 'md · sm']], do: ['검색 키워드를 보여 주고 고를 때 써요.'], dont: ['분류 표시용 태그로 쓰지 않아요. 그때는 tag-basic 이에요.'], tok: { 색: 'bd-select · bd-select-selected · bd-tag · bd-tag-hover · bg-area-default · bg-area-hover · bg-select · bg-select-hover · bg-select-selected · ic-menu-hover · ic-menu-selected · ic-menu-selected-hover · ic-ui · ic-ui-hover · tx-description · tx-select · tx-select-hover · tx-select-label · tx-select-selected · tx-select-selected-hover · tx-text · tx-text-hover', 글자: N, 모서리: 'radius-4 · radius-full', 그림자: N }, box: [2209, 358, 862, 189] },
  // 6. 피드백 / 모달·안내
  { s: 'feedback', name: 'dialog', desc: '확인·선택을 묻는 대화 상자', props: [['type', 'with-body · only-header']], do: ['사용자에게 확인 · 선택을 물을 때 써요. 버튼은 dialog-action 을 붙여요.'], dont: ['결과를 잠깐 알리기만 할 때는 쓰지 않아요. 그때는 toast 예요.'], tok: { 색: 'bd-btn-ot-primary · bd-primary · bg-btn-fill-primary · bg-btn-ot-primary · bg-primary · tx-btn-fill-primary · tx-btn-ot-primary · tx-primary · tx-secondary', 글자: 'title/15-semibold · title/16-bold', 모서리: 'radius-12 · radius-6', 그림자: 'default dropshadow' }, box: [129, 358, 862, 467] },
  { s: 'feedback', name: 'toast', desc: '잠깐 떴다 사라지는 알림 (성공·오류·경고 등)', props: [['type', 'default · success · error · warning']], do: ['저장 · 복사 같은 결과를 잠깐 알릴 때 써요. 스스로 사라져요.'], dont: ['사용자가 꼭 읽고 판단해야 하는 오류에는 쓰지 않아요. 그때는 dialog 예요.'], tok: { 색: 'bg-toast · ic-danger · ic-inverse · ic-success · ic-warning · tx-inverse', 글자: 'body/14-semibold', 모서리: 'radius-6', 그림자: N }, box: [3249, 358, 862, 206] },
  { s: 'feedback', name: 'tooltip', desc: '설명 말풍선 (방향·종류)', props: [['body', '글자 (기본: 정보를 제공합니다.)'], ['title', '글자 (기본: 타이틀)'], ['direction', 'top · bottom'], ['type', 'default · add-title · best-analyst · flash · target-price · information · heatmap · chart-tooltip · reports']], do: ['아이콘 · 용어에 마우스를 올렸을 때 짧은 설명을 보여 줘요.'], dont: ['꼭 알아야 하는 정보를 툴팁에만 두지 않아요.'], tok: { 색: 'bd-tooltip · bg-tooltip · divider-light · dot-bg-01 · dot-bg-02 · dot-bg-03 · dot-bg-04 · dot-bg-05 · ic-flat · ic-on-color · tx-caption · tx-description · tx-label · tx-primary · tx-tag-market-3 · tx-tooltip · tx-tooltip-sub · tx-unit', 글자: N, 모서리: 'radius-2 · radius-6', 그림자: N }, box: [4289, 358, 862, 693] },
  // 7. 요소
  { s: 'element', name: 'dialog-header', in: ['dialog'], desc: '대화 상자 머리', props: [['type', 'with-body · only-header']], do: ['대화 상자 제목이에요. 무엇을 묻는지 한 줄로 써요.'], dont: ['제목에 마침표를 찍지 않아요.'], tok: { 색: 'bg-primary · tx-primary', 글자: 'title/15-semibold · title/16-bold', 모서리: N, 그림자: N }, box: [129, 390, 862, 223] },
  { s: 'element', name: 'tx-dialog-body', in: ['dialog'], desc: '', props: [], do: ['대화 상자 본문이에요. 글쓰기 규칙(해요체 · 해결 방법 함께)을 따라요.'], dont: ['약관처럼 긴 글을 넣지 않아요.'], tok: { 색: 'bg-primary · tx-secondary', 글자: N, 모서리: N, 그림자: N }, box: [1169, 390, 862, 96] },
  { s: 'element', name: 'dialog-action', in: ['dialog'], desc: '대화 상자 아래 버튼 줄', props: [['type', 'confirm · alert'], ['description', 'true · false'], ['reset', 'true · false'], ['size', 'md · sm · lg']], do: ['대화 상자 아래 버튼 줄이에요. 되돌릴 수 없는 동작은 버튼 글로 분명히 해요. (예: 네, 즉시 해지할게요)'], dont: ['버튼을 3개 넘게 두지 않아요.'], tok: { 색: 'bd-btn-ot-primary · bg-area-hover · bg-btn-fill-primary · bg-btn-ot-primary · bg-modal-control · bg-primary · divider-gap · ic-menu-selected · tx-btn-fill-primary · tx-btn-ot-primary · tx-description · tx-text-selected', 글자: 'caption/12-medium · title/16-semibold', 모서리: 'radius-4 · radius-6 · radius-8', 그림자: N }, box: [2209, 390, 862, 1316] },
  { s: 'element', name: 'bubble', in: ['tooltip'], desc: '말풍선 꼬리 (방향 4가지)', props: [['position', 'center · left · right · none']], do: ['말풍선 꼬리예요. tooltip 같은 말풍선에 붙여 방향을 보여 줘요.'], dont: ['혼자 따로 쓰지 않아요.'], tok: { 색: 'bd-tooltip · bg-tooltip', 글자: N, 모서리: 'radius-6', 그림자: N }, box: [3249, 390, 862, 206] },
  { s: 'element', name: 'tx-best-analyst', in: ['tooltip', 'tag-icon-best-analyst'], desc: '', props: [], do: ['베스트 애널리스트 글자 표시에만 써요.'], dont: ['다른 강조 글자로 빌려 쓰지 않아요.'], tok: { 색: 'tx-tag-market-3 · tx-tooltip', 글자: N, 모서리: N, 그림자: N }, box: [4289, 390, 862, 66] },
  { s: 'element', name: 'pagination-btn', in: ['pagination'], desc: '쪽 넘기기의 쪽 번호 버튼', props: [['state', 'default · hover · disabled'], ['status', 'unselected · selected']], do: ['pagination 안의 쪽 번호 버튼이에요.'], dont: ['pagination 밖에서 따로 버튼으로 쓰지 않아요.'], tok: { 색: 'bg-btn-default · bg-btn-disabled · bg-btn-hover · bg-btn-selected · bg-btn-selected-hover · tx-btn-disabled · tx-btn-selected · tx-btn-unselected · tx-link', 글자: N, 모서리: 'radius-6', 그림자: N }, box: [5329, 390, 862, 116] },
  { s: 'element', name: 'contents-list-item', in: ['contents-list-box'], desc: '펼친 선택 목록의 한 줄 (기본 · 체크 · 선택 조합)', props: [['text', '글자 (기본: 통합검색)'], ['type', 'default · with-checkbox · with-trailingicon · borderless'], ['state', 'default · hover · selected · selected-hover'], ['selection', 'none · checkbox'], ['trailing-icon', 'false · true']], do: ['펼친 선택 목록의 한 줄이에요. contents-list-box 안에 넣어 써요.'], dont: ['상자 밖에 한 줄만 따로 두지 않아요.'], tok: { 색: 'bd-ddl-hover · bd-ddl-selected · bd-primary · bg-ddl-selected · bg-ddl-selected-hover · bg-primary · bg-primary-hover · bg-ui-select · ic-inverse · ic-warning · tx-ddl-selected · tx-ddl-selected-hover · tx-text', 글자: 'body/14-medium', 모서리: 'radius-2 · radius-4 · radius-6', 그림자: N }, box: [6369, 390, 862, 536] },
  { s: 'element', name: 'snb-menu-list-item', in: ['snb-list-box'], desc: '메뉴·설정용 목록의 한 줄 (기본 · 화살표 · 체크)', props: [['type', 'default · with-icon · with-submenus · with-icon-submenus · with-checkbox · with-checkbox-bullet'], ['state', 'default · hover · disabled · selected · selected-hover'], ['leading-icon', 'true · false'], ['has-submenu', 'true · false'], ['selection', 'none · checkbox'], ['show-bullet', 'true · false']], do: ['메뉴 · 설정 목록의 한 줄이에요. 하위 메뉴가 있으면 화살표를 켜요.'], dont: ['일반 선택 목록에는 쓰지 않아요. 그때는 contents-list-item 이에요.'], tok: { 색: 'bd-ddl-hover · bd-ddl-selected · bd-ddl-selected-hover · bd-primary · bg-ddl · bg-ddl-hover · bg-ddl-selected · bg-ddl-selected-hover · bg-primary · cp-dot-red · ic-menu-default · ic-menu-disabled · ic-menu-hover · ic-menu-selected · ic-menu-selected-hover · ic-select-hover · ic-ui · tx-ddl · tx-ddl-disabled · tx-ddl-hover · tx-ddl-selected · tx-ddl-selected-hover', 글자: N, 모서리: 'radius-10 · radius-2 · radius-6', 그림자: N }, box: [7409, 390, 862, 1078] },
  { s: 'element', name: 'filter-label-date', in: ['box-date-select'], desc: '기준일을 보여주는 라벨. 도움말 아이콘을 켤 수 있음', props: [['help-icon', 'true · false']], do: ['데이터 기준일을 필터 옆에 보여 줄 때 써요. 설명이 필요하면 도움말 아이콘을 켜요.'], dont: ['날짜를 바꾸는 버튼처럼 쓰지 않아요.'], tok: { 색: 'ic-inverse · ic-ui-light · tx-select-label', 글자: N, 모서리: N, 그림자: N }, box: [129, 2883, 862, 88] },
  { s: 'element', name: 'segment-base-new', in: ['segment-filter-fixable', 'segment-filter-size', 'menu/menu-right'], desc: '여러 칸 중 하나를 고르는 버튼의 한 칸', props: [['text-1', '글자 (기본: auto)'], ['text-2', '글자 (기본: hug)'], ['text-3', '글자 (기본: num)'], ['state', 'unselected · selected'], ['between', 'fix · auto'], ['font-size', '13 · 15'], ['type', 'default · count']], do: ['segment 묶음의 한 칸이에요. segment-filter 로 묶어 써요.'], dont: ['한 칸만 따로 떼어 버튼처럼 쓰지 않아요.'], tok: { 색: 'bg-segbtn-selected · bg-segbtn-unselected · tx-segbtn-selected · tx-segbtn-unselected', 글자: 'body/13-medium-tight', 모서리: 'radius-full', 그림자: N }, box: [1169, 2883, 862, 258] },
  { s: 'element', name: 'tx-base-date', in: ['content-title', 'count-unit', 'title-unit'], desc: '', props: [], do: ['데이터가 언제 기준인지 표 · 차트 위에 보여 줘요. 날짜는 2026.11.29 꼴이에요.'], dont: ['한 화면 안에서 날짜 꼴을 섞지 않아요.'], tok: { 색: 'tx-unit', 글자: N, 모서리: N, 그림자: N }, box: [2209, 2883, 862, 68] },
  { s: 'element', name: 'bar-vertical', in: ['service-search-bar', 'footer-area', 'count-unit'], desc: '세로 구분선 (글자·항목 사이)', props: [['type', 'normal · bold'], ['size', '14 · 12 · 10 · 8 · 36']], do: ['같은 줄의 글자 · 항목 사이를 나눌 때 써요. 옆 글자 크기에 맞는 size 를 골라요.'], dont: ['영역을 크게 나누는 곳에는 쓰지 않아요. 그때는 구분선(divider) 색을 써요.'], tok: { 색: 'divider-vertical', 글자: N, 모서리: N, 그림자: N }, box: [3249, 2883, 862, 168] },
  { s: 'element', name: 'solid-base', in: ['tab-service-info-menu'], desc: '채운 탭의 한 칸', props: [['Label', '글자 (기본: Option 1)'], ['Text', '켜고 끄기 (기본: true)'], ['Selected', 'False · True']], do: ['채운 탭의 한 칸이에요. 여러 칸을 묶어서 써요.'], dont: ['한 칸만 따로 떼어 버튼처럼 쓰지 않아요.'], tok: { 색: 'bd-segtab-fill-selected · bg-segtab-fill-selected · tx-segtab-fill-selected · tx-segtab-fill-unselected', 글자: N, 모서리: 'tremor-small', 그림자: 'Tailwind dropshadow/shadow-sm' }, box: [4289, 2883, 862, 103] },
  { s: 'element', name: 'message-area', in: ['empty-case'], desc: '안내 문구 영역 (아이콘·버튼 선택)', props: [['sub', 'false · true'], ['icon-view', 'false · true'], ['button', 'false · true']], do: ['안내 문구를 아이콘 · 버튼과 함께 보여 줄 때 써요.'], dont: ['오류를 알리면서 해결 방법을 빼지 않아요.'], tok: { 색: 'bd-uiform · bg-btn-fill-primary · bg-primary · ic-on-color · ic-quaternary · ic-tertiary · tx-btn-fill-primary · tx-description · tx-text', 글자: 'body/14-medium', 모서리: 'radius-8', 그림자: N }, box: [5329, 2883, 862, 434] },
  { s: 'element', name: 'WiseReport', in: ['navigation-top'], desc: '', props: [], do: ['로고 글자를 그대로 써요.'], dont: ['늘이거나 색을 바꾸지 않아요.'], tok: { 색: 'ic-brand', 글자: N, 모서리: N, 그림자: N }, box: [6369, 2883, 862, 68] },
  { s: 'element', name: 'title', in: ['navigation-top'], desc: '화면 제목 (도움말 아이콘 선택)', props: [['text', '글자 (기본: title)'], ['help-icon', 'true · false'], ['size', '19 · 15']], do: ['화면 제목은 19, 구역 제목은 15 크기를 써요. 도움말 아이콘은 설명이 꼭 필요할 때만 켜요.'], dont: ['한 화면에 19 크기 제목을 여러 개 두지 않아요.'], tok: { 색: 'ic-ui · tx-topmenu-title', 글자: N, 모서리: N, 그림자: N }, box: [7409, 2883, 862, 90] },
  { s: 'element', name: 'cell-date', in: [], desc: '표 칸: 날짜', props: [['date', '글자 (기본: 2026.08.03)'], ['date-refund', '글자 (기본: 2026.06.06 환불)'], ['type', 'date · date-refund'], ['position', 'first · mid'], ['accent', 'false · true']], do: ['날짜 칸이에요. 날짜는 2026.11.29 꼴이에요.'], dont: ['한 표 안에서 날짜 꼴을 섞지 않아요.'], tok: { 색: 'tx-secondary · tx-text · tx-th-error', 글자: 'caption/12-regular · table/14-regular', 모서리: N, 그림자: N }, box: [8449, 2851, 862, 166] },
  { s: 'element', name: 'cell-data', in: [], desc: '표 칸: 글자 데이터 (정렬·강조·들여쓰기)', props: [['label-center', '글자 (기본: 중앙 정렬)'], ['label-right2', '글자 (기본: 우측 정렬)'], ['align', 'center · right · left'], ['accent', 'false · true'], ['state', 'default · cancelled · refunded'], ['indent', 'false · true'], ['multi', 'false · true']], do: ['숫자가 아닌 글자 데이터 칸이에요.'], dont: ['숫자는 쓰지 않아요. 숫자는 cell-num 이에요.'], tok: { 색: 'tx-caption · tx-decrease · tx-increase · tx-tertiary · tx-text · tx-th-error', 글자: 'body/14-regular-tight · caption/12-regular', 모서리: N, 그림자: N }, box: [129, 4395, 862, 415] },
  { s: 'element', name: 'cell-num', in: [], desc: '표 칸: 숫자 (오름·내림 색 상태)', props: [['num-state', 'default · up · down · flat · financial-down · link'], ['align', 'right · center'], ['accent', 'false · true']], do: ['숫자 칸이에요. 오른쪽 정렬, 오르내림은 num-state(up · down · flat)로 보여 줘요.'], dont: ['글자 색을 직접 바꿔 오르내림을 표시하지 않아요.'], tok: { 색: 'tx-decrease · tx-flat · tx-increase · tx-link · tx-text', 글자: 'table/14-regular', 모서리: N, 그림자: N }, box: [1169, 4395, 862, 509] },
  { s: 'element', name: 'cell-with-sign', in: [], desc: '표 칸: 오름·내림 기호가 붙은 값', props: [['align', 'right · left · center'], ['state', 'present · previous · not-rated · icon']], do: ['오름 · 내림 · 변경 기호가 붙은 값(예: 투자의견 · 목표주가 변화)에 써요.'], dont: ['기호 없이 색만으로 바뀐 것을 알리지 않아요.'], tok: { 색: 'ic-flat · tx-text', 글자: 'body/14-regular-tight · table/14-regular', 모서리: N, 그림자: N }, box: [2209, 4395, 862, 212] },
  { s: 'element', name: 'cell-like', in: [], desc: '표 칸: 좋아요 표시', props: [['state', 'default · hover · selected']], do: ['좋아요를 누르고 표시하는 칸이에요.'], dont: ['좋아요가 아닌 다른 표시(북마크 등)에 모양만 빌려 쓰지 않아요.'], tok: { 색: 'ic-menu-hover · ic-menu-selected · ic-select', 글자: N, 모서리: N, 그림자: N }, box: [3249, 4395, 862, 99] },
  { s: 'element', name: 'tag-label', in: [], desc: '짧은 상태 라벨 태그', props: [['type', 'add · except']], do: ['추가 · 제외 같은 상태를 짧게 보여 줄 때 써요.'], dont: ['긴 문장을 넣지 않아요.'], tok: { 색: 'bg-secondary · ic-ui · tx-flat · tx-info · tx-text', 글자: N, 모서리: 'radius-4', 그림자: N }, box: [4289, 4395, 862, 101] },
  { s: 'element', name: 'check-list', in: [], desc: '체크 표시가 붙은 안내 목록', props: [['label-t', '글자 (기본: [선택])'], ['label-p', '글자 (기본: [필수])'], ['label', '글자 (기본: [고지])'], ['font-color', 'tertiary · primary'], ['font-weight', 'default · bold'], ['checkbox', 'true']], do: ['혜택 · 조건처럼 짧은 항목을 나열해 보여 줄 때 써요.'], dont: ['사용자가 눌러서 고르는 체크박스로 쓰지 않아요. 고르는 칸은 checkbox 를 써요.'], tok: { 색: 'bd-primary · bg-primary · tx-primary · tx-tertiary', 글자: N, 모서리: 'radius-2', 그림자: N }, box: [5329, 4395, 862, 121] },
  { s: 'element', name: 'menu-ui-icon', in: ['side-menu'], /* 사용자: side-menu 내부요소로 (2026-12-01) */ desc: '메뉴의 아이콘 버튼 (라벨·배지 선택)', props: [['label', '글자 (기본: Label)'], ['show-badge', '켜고 끄기 (기본: true)'], ['show-label', '켜고 끄기 (기본: true)'], ['instance', '바꿔 끼우기'], ['name', 'menu-ui-icon'], ['state', 'default · hover · selected']], do: ['상단 메뉴의 아이콘 버튼이에요. 지금 있는 곳은 selected 로 보여 줘요.'], dont: ['본문 안의 일반 버튼으로 쓰지 않아요.'], tok: { 색: 'bg-snb-icon-hover · bg-snb-icon-selected · ic-menu-default · ic-menu-selected · tx-sidemenu-default · tx-snb-selected', 글자: 'label/13-medium', 모서리: 'radius-6', 그림자: N }, box: [6369, 4395, 862, 137] },
  { s: 'element', name: 'tag-icon-best-analyst', desc: '', props: [], do: ['베스트 애널리스트 표시에만 써요.'], dont: ['다른 강조 표시로 빌려 쓰지 않아요.'], tok: { 색: 'bg-tag-market-5 · ic-warning · tx-tag-market-3 · tx-tooltip', 글자: N, 모서리: 'radius-4 · radius-8', 그림자: N }, box: [3249, 358, 862, 70] },
  { s: 'element', name: 'modal-header', desc: '모달 창 머리 (제목·닫기)', props: [['label', '글자 (기본: 구독 해지 하시겠어요?)'], ['bottom-border', 'true · false'], ['type', 'filter · menu · popup · confirm'], ['sub', 'false']], do: ['모달 창의 제목과 닫기예요. 쓰임에 맞는 type(filter · menu · popup · confirm)을 골라요.'], dont: ['닫기 단추를 없애지 않아요.'], tok: { 색: 'bg-primary · divider-light · ic-primary · tx-count · tx-label · tx-primary', 글자: N, 모서리: N, 그림자: N }, box: [1169, 358, 862, 677] },
  { s: 'element', name: 'modal-tab', desc: '모달 안 탭 (숫자 표시 선택)', props: [['type', 'line · tab'], ['state', 'select · unselect · hover · disabled'], ['count', 'true · false']], do: ['모달 안에서 내용을 바꿔 보여 줄 때 써요.'], dont: ['모달 밖 화면의 탭으로 쓰지 않아요. 그때는 linetab 이에요.'], tok: { 색: 'bd-select · bd-select-selected · bd-strong · bd-tab · bd-tab-disabled · bd-tab-unselected-hover · bg-area-default · bg-area-selected · bg-btn-fill-primary · bg-tab-disabled · bg-tab-unselected · bg-tab-unselected-hover · tx-brand · tx-btn-fill-primary · tx-inverse · tx-tab-disabled · tx-tab-unselected · tx-tab-unselected-hover · tx-text · tx-unselected', 글자: 'body/14-bold · body/14-medium · label/13-medium', 모서리: 'radius-6 · radius-full', 그림자: N }, box: [2209, 358, 862, 318] },
  { s: 'element', name: 'tab-service-info-menu', desc: '', props: [], do: ['서비스 정보 화면의 메뉴 탭에 써요.'], dont: ['다른 화면의 탭이 필요하면 linetab 을 써요.'], tok: { 색: 'bd-segtab-fill-selected · bg-segtab-fill-area · bg-segtab-fill-selected · tx-segtab-fill-selected · tx-segtab-fill-unselected', 글자: N, 모서리: 'tremor-default · tremor-small', 그림자: 'Tailwind dropshadow/shadow-sm' }, box: [4289, 358, 862, 84] },
  { s: 'element', name: 'tab', in: ['service-tab'], desc: 'service-tab 의 큰 탭 하나(밑줄 탭)', props: [['menu-name', '글자 (기본: 전체)'], ['state', 'selected · unselected · hover · with-label · label-selected']], do: ['service-tab 안에서 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bd-tab-selected · tx-linetab-selected · tx-linetab-unselected · tx-linetab-hover', 글자: N, 모서리: N, 그림자: N }, box: [0, 0, 0, 0], src: '패턴 03. 리포트' },
  { s: 'element', name: 'service-sub-tab-btn', in: ['service-tab'], desc: 'service-tab 아래 줄의 작은 탭 단추', props: [['text', '글자 (기본: menu)'], ['state', 'selected · unselected · hover · disabled']], do: ['service-tab 의 아래 줄(sub-tab=true)에서 써요.'], dont: ['혼자 떼어 쓰지 않아요.'], tok: { 색: 'bg-tab-fill-primary-selected · tx-tab-selected · bg-tab-unselected · bd-tab · tx-tab-unselected · bg-tab-unselected-hover · bd-tab-unselected-hover · tx-tab-unselected-hover · bg-tab-disabled · bd-tab-disabled · tx-tab-disabled', 글자: N, 모서리: 'radius-4', 그림자: N }, box: [0, 0, 0, 0], src: '패턴 03. 리포트' },
];
// 아이콘·로고 54개: [이름, 종류 수, x, y, w, h] — 구역 캡처 s3 안 카드 위치
window.WR_ICONS = [
  ['icon/lock-report',1,129,312],['arrow-filter-down',4,353,312],['filter-folding',2,577,312],['icon',1,801,312],['icon/add-card',2,1025,312],['icon/arrow-icon',14,1249,312],
  ['icon/carousel-arrow',6,129,482],['icon/check-mark',3,353,482],['icon/check-success',1,577,482],['icon/chevron-down',16,801,482],['icon/chevron-left',2,1025,482],['icon/chevron-right',8,1249,482],
  ['icon/chevron-up',8,129,652],['icon/close',10,353,652],['icon/ddl-leading',46,577,652],['icon/download-excel',1,801,652],['icon/error-circle',2,1025,652],['icon/file',1,1249,652],
  ['icon/filter-reset',3,129,822],['icon/info-circle',3,353,822],['icon/info-circle-fill',2,577,822],['icon/link-external',6,801,822],['icon/menu/all-menu',1,1025,822],['icon/menu/all-report',1,1249,822],
  ['icon/menu/analysis',1,129,992],['icon/menu/favorite',1,353,992],['icon/menu/feed',1,577,992],['icon/menu/find',1,801,992],['icon/menu/interest',1,1025,992],['icon/menu/my-report',1,1249,992],
  ['icon/more',2,129,1162],['icon/ordering-new',3,353,1162],['icon/pagination-arrow',12,577,1162],['icon/price-rate',17,801,1162],['icon/pw-show',2,1025,1162],['icon/search',2,1249,1162],
  ['icon/spinner',3,129,1332],['icon/symbol-author-house',25,353,1332],['icon/symbol-etf',14,577,1332],['icon/symbol-stock',21,801,1332],['icon/tag-delete',1,1025,1332],['icon/tx-delete',1,1249,1332],
  ['icon/ui-icon/reservation',1,129,1502],['icon/ui-icon/service-info',1,353,1502],['icon/ui-icon/setting',1,577,1502],['icon/ui-icon/user',1,801,1502],['icon/warning-circle',2,1025,1502],['logo-wise',1,1249,1502],
  ['logo-fnguide',1,129,1672],['logo-isms',1,353,1672],['tabledata-icon',14,577,1672],['wise-nodata',1,801,1672],['logo-wisereport',1,1025,1672],['🔽',1,1249,1672],
];
window.WR_SLUG = name => name.trim().replace(/🔽/g, 'arrow-emoji').replace(/[\/\s]+/g, '-').replace(/[^\w-]/g, '').replace(/-+$/, '').toLowerCase();
// 사이트에서 안 보이게 할 부품(피그마에는 그대로). 들어가는 곳(in)에 나오면 링크 없이 이름만 (2026-11-30, 사용자: content-title 은 표시 안 해도 됨)
// 아이콘 목록(WR_ICONS)에 있지만 다른 묶음에 보일 것: 이름 → 묶음 id. 사용자: "symbol fnguide, isms는 부품조각으로"
window.WR_ICON_PLACE = { 'logo-wisereport': 'element', 'logo-wise': 'app-icon', 'logo-fnguide': 'element', 'logo-isms': 'element' };
window.WR_COMP_HIDE = ['content-title', 'browser', 'tx-base-date', 'filter-label-date', 'tx-dialog-body', 'dialog-header', 'logo-wise', 'WiseReport', 'check-list', 'tag-label', 'linetab']; // browser: 사용자 "브라우저 항목도 제외해"
window.WR_COMPONENTS = window.WR_COMPONENTS.filter(c => !window.WR_COMP_HIDE.includes(c.name));
// 아이콘 · 로고 목록에서도 숨김
window.WR_ICONS = window.WR_ICONS.filter(i => !window.WR_COMP_HIDE.includes(i[0]));
window.WR_ICON_ONLY = window.WR_ICONS.filter(i => !window.WR_ICON_PLACE[i[0]]);
window.WR_ICONS_IN = id => window.WR_ICONS.filter(i => window.WR_ICON_PLACE[i[0]] === id);

// 큰 부품 쪽에 「들어 있는 요소」 표로 함께 나오는 요소는 목록 · 메뉴에서 뺌(상세 쪽은 그대로, 큰 부품 쪽에서 링크). 사용자: "내부로 들어간 것들은 요소에서 제외해" (2026-11-30)
// 사용자: "title, navigation-top 내부요소로" → 그림 부품 쪽에도 붙이므로 큰 부품이 사이트에 있으면 뺌
window.WR_SHOWN_IN_PARENT = c => !!(c.into || (c.in && c.in.some(n => window.WR_COMPONENTS.some(x => x.name === n))));

// 사이트에서만 한 부품으로 묶기(피그마는 그대로). merge = 같은 쪽에 함께 보일 피그마 부품과 그 구분 값, into = 묶인 쪽.
// 사용자: "checkbox에 checkbox-round를 넣을 수 있을까?, segment-filter-fixable와 segment-filter-size도 segment-filter 로 묶고 싶은데" → 사이트만, type = fixable · size (2026-12-01)
(() => {
  const C = window.WR_COMPONENTS, by = n => C.find(c => c.name === n);
  // 사용자(12-02): 채운 버튼 3종 → Buttons(btn-fill), 테두리 버튼 2종 → Outline Buttons(btn-ot), btn-uiform → Text Buttons (사이트에서만 묶고 피그마는 그대로)
  const bf = ['btn-fill-primary', 'btn-fill-secondary', 'btn-fill-tertiary'].map(by);
  if (bf.every(Boolean)) {
    const uni = k => [...new Set(bf.flatMap(c => (c.tok[k] || '').split(' · ')).filter(v => v && v !== N))].sort().join(' · ') || N;
    C.splice(C.indexOf(bf[0]), 0, { s: bf[0].s, name: 'btn-fill', site: true,
      desc: '중요도에 따라 골라 쓰는 채운 버튼이에요. Primary · Secondary · Tertiary 세 단계가 있고, 피그마에서는 btn-fill-primary · btn-fill-secondary · btn-fill-tertiary 세 부품이에요.',
      props: [
        ['type (사이트 묶음)', 'primary · secondary · tertiary — 피그마에서는 부품 이름으로 골라요'],
        ['label', '글자 (기본: button)'],
        ['state', 'default · hover · disabled'],
        ['size', 'xxs · xs · sm · md · lg (Secondary는 xxs · xs · sm만)'],
      ],
      do: [
        '한 영역에서 가장 중요한 동작 하나에는 Primary를 써요. (예: 결제하기 · 조회)',
        '확정은 하지만 화면의 주인공은 아닌 동작에는 Secondary를 써요.',
        '눈에 띄어야 하지만 주 버튼과 무게가 다투면 안 될 때는 Tertiary를 써요.',
        '놓이는 영역 높이에 맞춰 크기(xxs ~ lg)를 골라요.',
      ],
      dont: [
        '한 줄에 Primary를 여러 개 나란히 두지 않아요. 보조 동작은 btn-ot-primary를 써요.',
        'Secondary 혼자서 화면의 가장 중요한 동작을 맡기지 않아요.',
        'Tertiary를 주 버튼과 같은 줄에서 같은 무게의 동작으로 나란히 두지 않아요.',
      ],
      tok: { 색: uni('색'), 글자: uni('글자'), 모서리: uni('모서리'), 그림자: uni('그림자') },
      merge: [['btn-fill-primary', 'type = primary'], ['btn-fill-secondary', 'type = secondary'], ['btn-fill-tertiary', 'type = tertiary']] });
    bf.forEach(c => { c.into = 'btn-fill'; });
  }
  const bo = ['btn-ot-primary', 'btn-ot-secondary'].map(by);
  if (bo.every(Boolean)) {
    const uni = k => [...new Set(bo.flatMap(c => (c.tok[k] || '').split(' · ')).filter(v => v && v !== N))].sort().join(' · ') || N;
    C.splice(C.indexOf(bo[0]), 0, { s: bo[0].s, name: 'btn-ot', site: true,
      desc: '테두리만 있는 버튼이에요. 채운 버튼 옆 보조 동작(Primary)과 아이콘을 함께 쓰는 약한 강조(Secondary) 두 가지가 있고, 피그마에서는 btn-ot-primary · btn-ot-secondary 두 부품이에요.',
      props: [
        ['type (사이트 묶음)', 'primary · secondary — 피그마에서는 부품 이름으로 골라요'],
        ['label', '글자 (기본: button / 리포트 보기)'],
        ['state', 'default · hover · disabled'],
        ['size', 'Primary: xxs · xs · sm · md · lg / Secondary: md · lg'],
        ['show-icon', 'false · true (Secondary만)'],
      ],
      do: [
        '취소 · 이전처럼 채운 버튼 옆의 보조 동작에는 Primary를 써요.',
        '아이콘과 함께 약하게 강조할 때는 Secondary를 써요. 크기는 lg · md 두 가지예요.',
      ],
      dont: [
        '화면에서 가장 중요한 동작을 테두리 버튼으로 두지 않아요.',
        '작은 영역에 맞추려고 Secondary의 lg를 줄여 쓰지 않아요. 작은 곳엔 md를 써요.',
      ],
      tok: { 색: uni('색'), 글자: uni('글자'), 모서리: uni('모서리'), 그림자: uni('그림자') },
      merge: [['btn-ot-primary', 'type = primary'], ['btn-ot-secondary', 'type = secondary']] });
    bo.forEach(c => { c.into = 'btn-ot'; });
  }
  const cb = by('checkbox'), cr = by('checkbox-round');
  if (cb && cr) { cb.merge = [['checkbox-round', 'shape = round']]; cr.into = 'checkbox'; }
  // 사용자: "box-text-select에 box-date-select 넣어도 될 것 같아" (2026-12-01)
  const bt = by('box-text-select'), bd = by('box-date-select');
  if (bt && bd) { bt.merge = [['box-date-select', '날짜']]; bd.into = 'box-text-select'; }
  // 사용자: "input-select를 box-text-select에 묶어줘" (2026-12-01)
  const isel = by('input-select');
  if (bt && isel) { bt.merge = (bt.merge || []).concat([['input-select', '입력 칸']]); isel.into = 'box-text-select'; }
  // 사용자: "tag-basic, tag-market, tag-keywords 셋을 tag로 묶는게 좋겠어" (2026-12-01)
  const tg = ['tag-basic', 'tag-market', 'tag-keywords'].map(by);
  if (tg.every(Boolean)) {
    const uni = k => [...new Set(tg.flatMap(c => (c.tok[k] || '').split(' · ')).filter(Boolean))].sort().join(' · ') || null;
    C.splice(C.indexOf(tg[0]), 0, { s: tg[0].s, name: 'tag', site: true,
      desc: '글자를 감싼 작은 표시. 사이트에서 하나로 묶었고 피그마에서는 tag-basic · tag-market · tag-keywords 세 부품이에요.',
      props: [['type (사이트 묶음)', 'basic · market · keywords — 피그마에서는 부품 이름으로 골라요']],
      do: tg.flatMap(c => c.do), dont: tg.flatMap(c => c.dont),
      tok: { 색: uni('색'), 글자: uni('글자'), 모서리: uni('모서리'), 그림자: uni('그림자') },
      merge: [['tag-basic', 'type = basic'], ['tag-market', 'type = market'], ['tag-keywords', 'type = keywords']] });
    tg.forEach(c => { c.into = 'tag'; });
    C.forEach(c => { if (c.in) c.in = [...new Set(c.in.map(n => tg.some(t => t.name === n) ? 'tag' : n))]; });
  }
  // 사용자: "WR-web-icon, WR-channel-icon은 WR-icon 으로 묶어줘" (2026-12-01)
  const wi = by('WR-web-icon'), wc = by('WR-channel-icon');
  if (wi && wc) {
    C.splice(C.indexOf(wi), 0, { s: wi.s, name: 'WR-icon', site: true,
      desc: '와이즈리포트를 나타내는 정사각형 아이콘. 사이트에서 하나로 묶었고 피그마에서는 WR-web-icon · WR-channel-icon 두 부품이에요.',
      props: [['type (사이트 묶음)', 'web · channel — 피그마에서는 부품 이름으로 골라요']],
      do: wi.do.concat(wc.do), dont: wi.dont.concat(wc.dont), tok: wi.tok,
      merge: [['WR-web-icon', 'type = web'], ['WR-channel-icon', 'type = channel']] });
    wi.into = wc.into = 'WR-icon';
  }
  // 사용자: "menu/menu-left, menu/menu-right 는 side-menu로 묶어줘" (2026-12-01)
  const ml = by('menu/menu-left'), mr = by('menu/menu-right');
  if (ml && mr) {
    const uni = k => [...new Set([ml, mr].flatMap(c => (c.tok[k] || '').split(' · ')).filter(Boolean))].sort().join(' · ') || null;
    C.splice(C.indexOf(ml), 0, { s: ml.s, name: 'side-menu', site: true,
      desc: '화면 옆 아이콘 줄과 눌러서 여는 메뉴 판. 사이트에서 하나로 묶었고 피그마에서는 menu/menu-left · menu/menu-right 두 부품이에요.',
      props: [['type (사이트 묶음)', 'left · right — 피그마에서는 부품 이름으로 골라요'], ...ml.props],
      do: ml.do.concat(mr.do), dont: ml.dont.concat(mr.dont),
      tok: { 색: uni('색'), 글자: uni('글자'), 모서리: uni('모서리'), 그림자: uni('그림자') },
      merge: [['menu/menu-left', 'type = left'], ['menu/menu-right', 'type = right']] });
    ml.into = mr.into = 'side-menu';
    C.forEach(c => { if (c.in) c.in = [...new Set(c.in.map(n => (n === ml.name || n === mr.name) ? 'side-menu' : n))]; });
  }
  const fx = by('segment-filter-fixable'), sz = by('segment-filter-size');
  if (fx && sz) {
    const uni = k => [...new Set([fx, sz].flatMap(c => (c.tok[k] || '').split(' · ')).filter(Boolean))].sort().join(' · ') || null;
    C.splice(C.indexOf(fx), 0, { s: fx.s, name: 'segment-filter', site: true,
      desc: 'segment 칸 2~6개를 묶은 선택 줄. 사이트에서 하나로 묶었고 피그마에서는 segment-filter-fixable · segment-filter-size 두 부품이에요.',
      props: [['type (사이트 묶음)', 'fixable · size — 피그마에서는 부품 이름으로 골라요'], ...fx.props],
      do: [...fx.do, '크기 다른 판이 필요하면 type = size(segment-filter-size)를 써요.'], dont: fx.dont.concat(sz.dont),
      tok: { 색: uni('색'), 글자: uni('글자'), 모서리: uni('모서리'), 그림자: uni('그림자') },
      merge: [['segment-filter-fixable', 'type = fixable'], ['segment-filter-size', 'type = size']] });
    fx.into = sz.into = 'segment-filter';
    C.forEach(c => { if (c.in) c.in = [...new Set(c.in.map(n => (n === fx.name || n === sz.name) ? 'segment-filter' : n))]; });
  }
})();

// ── 사이트 글 다듬기(2026-12-01, plan/phase-6/16) ──
// 사용자: "텍스트들이 너무 건조하고 AI 스럽게" · "피그마 파일에는 반영하지 말고". 그래서 위 원문(피그마 부품 설명서에서 읽은 글)은 그대로 두고, 사이트에 보일 설명만 여기서 덮어씀.
// 피그마에서 다시 읽어 와도 이 표는 남으므로 사이트 글은 되돌아가지 않음. 부품이 바뀌어 설명이 틀려지면 이 표를 고칠 것.
window.WR_DESC_SITE = {
  'btn-fill': '중요도에 따라 골라 쓰는 채운 버튼이에요. 가장 강조하는 주 버튼(Primary)부터 보조 확정(Secondary), 약한 강조(Tertiary)까지 세 단계가 있고, 피그마에서는 btn-fill-primary · btn-fill-secondary · btn-fill-tertiary 세 부품이에요.',
  'btn-ot': '테두리만 있는 버튼이에요. 취소 · 이전 같은 보조 동작(Primary)과 아이콘을 함께 두는 약한 강조(Secondary) 두 가지가 있고, 피그마에서는 btn-ot-primary · btn-ot-secondary 두 부품이에요.',
  'btn-fill-primary': '화면에서 가장 중요한 동작 하나에 쓰는 채운 버튼이에요. 결제하기 · 조회처럼 꼭 눌러야 할 곳에 둬요.',
  'btn-fill-secondary': '주 버튼보다 한 단계 약한 채운 버튼이에요. 확정은 하지만 화면의 주인공은 아닌 동작에 써요.',
  'btn-fill-tertiary': '가장 약하게 강조하는 채운 버튼이에요. 눈에 띄어야 하지만 주 버튼과 다투면 안 될 때 골라요.',
  'btn-ot-primary': '테두리만 있는 버튼이에요. 취소 · 이전처럼 채운 버튼 옆에 붙는 보조 동작을 맡아요.',
  'btn-ot-secondary': '아이콘을 함께 둘 수 있는 테두리 버튼이에요. 강조는 약하게, 크기는 lg · md 두 가지예요.',
  'btn-uiform': '검색 · 필터 영역의 기능 버튼이에요. 종목 추가, 스크리너, 초기화처럼 조건을 다루는 동작에 써요.',
  'heading-title': '구역의 단계를 보여 주는 제목이에요. h2부터 h5까지 내려가며 글의 뼈대를 만들어요.',
  'title-unit': '구역 제목 줄이에요. 제목 옆에 기간 · 선택 · 링크 · 정보 아이콘 중 필요한 것만 켜서 붙여요.',
  'count-unit': '목록 위에서 "1,127개"처럼 개수와 단위를 알려 주는 줄이에요. 보기 개수 선택도 이 줄에 둬요.',
  'comment-area': '표 · 차트 아래에 기준과 출처를 적는 설명 영역이에요. 적을 줄 수에 맞춰 골라요.',
  'WR-icon': '와이즈리포트를 나타내는 정사각형 아이콘이에요. 웹 · 바로가기용(web)과 채팅 상담 프로필용(channel)이 있어요. 피그마에서는 WR-web-icon · WR-channel-icon 두 부품이에요.',
  'WR-web-icon': '앱 · 바로가기 · 브라우저 탭에서 와이즈리포트를 나타내는 정사각형 아이콘이에요.',
  'WR-channel-icon': '채팅 상담 창에서 프로필로 쓰는 와이즈리포트 아이콘이에요. 원형으로 잘라 써요.',
  'navigation-top': '모든 화면 맨 위에 한 번 놓는 메뉴 줄이에요. 홈(home)에서는 가운데에 검색창이, 콘텐츠 화면(top-title)에서는 그 화면의 제목이 놓여 제목 줄 역할을 해요. 제목은 설명(description) 유무로 모양이 달라요 — 설명이 없으면 19 크기 제목과 도움말 아이콘, 설명이 있으면 15 크기 제목 아래에 설명 한 줄이에요.',
  'side-menu': '화면 옆에 붙는 아이콘 줄이에요. 아이콘을 누르면 메뉴 판이 열려요. 피그마에서는 menu/menu-left · menu/menu-right 두 부품이에요.',
  'menu/menu-left': '화면 왼쪽 아이콘 줄이에요. 분석 · 탐색 같은 메뉴를 누르면 옆으로 메뉴 판이 펼쳐져요.',
  'menu/menu-right': '화면 오른쪽 아이콘 줄이에요. 피드 · 즐겨찾기를 누르면 옆으로 펼쳐져요.',
  'service-tab': '리포트 · 기업분석 같은 서비스 화면 맨 위에서 분류를 고르는 탭 줄이에요. 큰 탭 아래에 작은 탭 줄을 더할 수 있어요.',
  'footer-area': '모든 화면 맨 아래에 놓는 회사 · 서비스 정보 영역이에요.',
  'input-base': '글자를 입력하는 기본 칸이에요. 일반 · 비밀번호 두 가지이고 입력 중 · 오류 · 비활성 상태를 모두 갖추고 있어요.',
  'service-search-bar': '리포트 · 기업분석 같은 서비스 화면의 검색창이에요. 종목을 여러 개 넣으면 칩으로 쌓여요.',
  'home-search-bar': '홈과 상단 메뉴에서 쓰는 검색창이에요.',
  'checkbox': '여러 개를 고르거나 하나를 켜고 끌 때 쓰는 네모 체크예요. 동그란 checkbox-round도 이 쪽에서 함께 보여 줘요.',
  'checkbox-round': '목록에서 고른 것을 동그란 체크로 보여 줘요.',
  'radio': '여러 보기 중 딱 하나만 고르는 동그라미 버튼이에요.',
  'switch': '누르는 즉시 켜지고 꺼지는 스위치예요. 저장 버튼 없이 바로 적용되는 설정에 써요.',
  'segment-filter': '보기 2~6개를 한 줄에 붙여 놓고 하나를 고르는 선택 줄이에요. 누르면 바로 화면이 바뀌어요. 피그마에서는 segment-filter-fixable · segment-filter-size 두 부품이에요.',
  'segment-filter-fixable': '보기 2~6개 중 하나를 고르는 선택 줄이에요. 누르면 바로 화면이 바뀌어요.',
  'segment-filter-size': 'segment-filter-fixable과 쓰임이 같고 크기만 다른 선택 줄이에요.',
  'input-select': '목록을 펼쳐 값을 고르는 상자예요. 서비스형과 필터형이 있고 크기는 sm · md · lg예요.',
  'box-text-select': '필터에서 "3개월", "제공사 전체"처럼 글자로 된 값을 고르는 상자예요. 라벨을 켜면 무엇을 고르는지 앞에 적혀요.',
  'box-date-select': '필터에서 "2024.03.30~2024.05.31"처럼 기간을 고르는 상자예요.',
  'select-viewcount': '"15개씩 보기"처럼 가볍게 바꾸는 값을 고르는 글자 선택이에요. 테두리 없이 글자와 화살표만 있어요.',
  'contents-list-box': '선택 상자나 작성자 이름을 누르면 펼쳐지는 목록이에요. "15개씩 보기" 같은 보기나 작성자 목록을 담아요.',
  'snb-list-box': '옆 메뉴에서 여는 설정 · 내 정보 판이에요. 하위 메뉴가 오른쪽으로 한 번 더 펼쳐질 수 있어요.',
  'th-lines': '표 머리줄의 한 칸이에요. 정렬할 수 있는 열이면 누를 때마다 내림 · 올림으로 바뀌어요.',
  'th-text': '표 머리줄에 들어가는 글자예요. 단위나 정보 아이콘을 붙일 수 있어요.',
  'td-first-text': '표 첫 칸에 들어가는 항목 이름이에요. 단위나 정보 아이콘을 붙일 수 있어요.',
  'cell-tree': '위아래 단계가 있는 표의 첫 칸이에요. "삼성전자" 아래 "EPS"처럼, 화살표로 아래 줄을 펼치고 접어요.',
  'cell-text-link': '눌러서 리포트 같은 다른 화면으로 옮겨 가는 표 칸이에요. 이미 읽은 것은 흐리게 보여 줘요.',
  'pagination': '목록 · 표 아래에서 쪽을 넘기는 단추 묶음이에요.',
  'scroll-bar': '내용이 넘치는 영역에 붙는 스크롤 막대예요. 좁은 곳에는 얇은(thin) 막대를 써요.',
  'empty-case': '보여 줄 내용이 없을 때 나오는 화면이에요. 왜 비었는지와 다음에 할 일을 함께 알려 줘요.',
  'tag': '글자를 감싼 작은 표시예요. 분류(basic) · 시장 구분(market) · 검색 키워드(keywords) 세 가지가 있고, 피그마에서는 tag-basic · tag-market · tag-keywords 세 부품이에요.',
  'tag-basic': '분류나 속성을 짧게 보여 주는 기본 태그예요. 고른 필터는 지우기 아이콘으로 바로 뺄 수 있어요.',
  'tag-market': '종목 이름 옆에서 코스피 · 코스닥 같은 시장을 알려 주는 태그예요.',
  'tag-keywords': '검색 키워드를 보여 주고 다시 고를 수 있게 하는 태그예요.',
  'dialog': '사용자의 확인이나 선택이 꼭 필요할 때 화면 가운데 뜨는 대화 상자예요.',
  'toast': '저장 · 복사 같은 결과를 잠깐 알리고 스스로 사라지는 알림이에요.',
  'tooltip': '아이콘이나 용어에 마우스를 올리면 뜨는 짧은 설명 말풍선이에요.',
  'dialog-action': '대화 상자 아래의 버튼 줄이에요.',
  'bubble': '말풍선의 꼬리예요. 위 · 아래 · 왼쪽 · 오른쪽 중 방향을 골라요.',
  'tx-best-analyst': '베스트 애널리스트를 알리는 글자 표시예요.',
  'pagination-btn': 'pagination 안의 쪽 번호 단추예요.',
  'contents-list-item': '펼친 목록의 한 줄이에요. 앞에 체크 상자를, 뒤에 트로피 같은 아이콘을 붙일 수 있어요.',
  'snb-menu-list-item': '설정 · 내 정보 같은 메뉴 판의 한 줄이에요. 하위 메뉴가 있으면 오른쪽에 화살표가 붙어요.',
  'segment-base-new': 'segment-filter를 이루는 한 칸이에요.',
  'bar-vertical': '같은 줄의 글자 사이를 나누는 짧은 세로선이에요.',
  'solid-base': '채운 탭의 한 칸이에요.',
  'message-area': '아이콘 · 버튼과 함께 안내 문구를 보여 주는 영역이에요.',
  'title': '화면이나 구역의 제목이에요. 설명이 필요하면 도움말 아이콘을 붙여요.',
  'cell-date': '날짜를 2026.11.29 꼴로 보여 주는 표 칸이에요.',
  'cell-data': '숫자가 아닌 글자 데이터를 담는 표 칸이에요.',
  'cell-num': '숫자를 오른쪽에 맞춰 보여 주는 표 칸이에요. 오르면 빨강, 내리면 파랑으로 바뀌어요.',
  'cell-with-sign': '투자의견 · 목표주가처럼 바뀐 값에 오름 · 내림 기호를 붙여 보여 주는 표 칸이에요.',
  'cell-like': '좋아요를 누르고 표시하는 표 칸이에요.',
  'menu-ui-icon': '옆 메뉴 아이콘 줄의 단추 하나예요. 지금 있는 메뉴는 고른 상태(selected)로 보여 줘요.',
  'tag-icon-best-analyst': '베스트 애널리스트를 알리는 아이콘 표시예요.',
  'modal-header': '모달 창 맨 위의 제목과 닫기 단추예요.',
  'modal-tab': '모달 안에서 내용을 바꿔 보여 주는 탭이에요.',
  'tab-service-info-menu': '서비스 정보 화면에서 메뉴를 고르는 탭이에요.',
  'tab': 'service-tab의 큰 탭 하나예요. 고르면 밑줄이 생겨요.',
  'service-sub-tab-btn': 'service-tab 아래 줄의 작은 탭 단추예요.',
};
// 원문 규칙 중 사이트에서 숨긴 linetab 을 가리키던 곳은 service-tab 으로
window.WR_RULE_SITE = {
  'modal-tab': { dont: ['모달 밖 화면의 탭으로 쓰지 않아요. 그때는 service-tab 이에요.'] },
  'tab-service-info-menu': { dont: ['다른 화면의 탭이 필요하면 service-tab 을 써요.'] },
};
window.WR_COMPONENTS.forEach(c => {
  if (window.WR_DESC_SITE[c.name]) { c.descFigma = c.desc; c.desc = window.WR_DESC_SITE[c.name]; }
  const r = window.WR_RULE_SITE[c.name]; if (r) Object.assign(c, r);
});
// 왼쪽 메뉴에 보이는 이름(title) — 사용자(12-01): 「스크린 컴포넌트처럼, 메뉴 아이템 명칭을 직관적으로 알 수 있게 · 대문자 구분」. 주소 · 상세 이름(name)은 그대로
window.WR_COMP_TITLE = {
  'btn-fill': 'Fill Buttons', 'btn-ot': 'Outline Buttons',
  'btn-fill-primary': 'Primary Buttons', 'btn-fill-secondary': 'Secondary Buttons', 'btn-fill-tertiary': 'Tertiary Buttons', 'btn-ot-primary': 'Outline Primary Buttons', 'btn-ot-secondary': 'Outline Secondary Buttons', 'btn-uiform': 'Text Buttons',
  'heading-title': 'Headings', 'title-unit': 'Section Title Bars', 'count-unit': 'Count Bars',
  'WR-icon': 'App Icons',
  'navigation-top': 'Top Navigation', 'side-menu': 'Side Menu', 'service-tab': 'Service Tabs', 'footer-area': 'Footer',
  input: 'Text Inputs',
  'service-search-bar': 'Service Search Bar', 'home-search-bar': 'Home Search Bar',
  checkbox: 'Checkboxes', radio: 'Radio Buttons', switch: 'Switches', 'segment-filter': 'Segmented Controls', 'box-text-select': 'Select Boxes',
  'contents-list-box': 'Dropdown Lists', 'snb-list-box': 'Side Menu Panels', calendar: 'Date Pickers', 'select-page-count': 'Page Range Pickers', 'select-event': 'Event Type Pickers',
  'th-lines': 'Table Headers', 'cell-tree': 'Tree Cells', 'cell-text-link': 'Link Cells', pagination: 'Pagination', 'scroll-bar': 'Scrollbars', 'empty-case': 'Empty States',
  tag: 'Tags', chip: 'Chips',
  dialog: 'Dialogs', toast: 'Toasts', tooltip: 'Tooltips',
  'cell-date': 'Date Cells', 'cell-data': 'Text Cells', 'cell-num': 'Number Cells', 'cell-with-sign': 'Change Cells', 'cell-like': 'Like Cells', 'tag-icon-best-analyst': 'Best Analyst Badges', 'modal-header': 'Modal Headers', 'modal-tab': 'Modal Tabs',
  'logo-fnguide': 'FnGuide Logo', 'logo-isms': 'ISMS Certification Logo', 'logo-wisereport': 'WiseReport Logo',
};
// 비슷한 부품 고르기 — 사이트 전용(피그마 부품 설명서엔 없음). 묶음 첫머리 비교표 + 부품 상세 「비슷한 부품」(최종안 2-2, plan/phase-6/21, 2026-12-01)
// 글은 각 부품의 사용 규칙(do · dont)에서 모음. 실제 화면 예는 피그마에서 확인한 것만, 모르면 빈칸
// { sec: 묶음 id, q: 고르는 질문, rows: [[부품 이름, 언제 쓰나, 언제 안 쓰나, 실제 화면 예]] }
window.WR_COMPARE = [
  { sec: 'button', q: '이 동작이 이 영역에서 가장 중요한가요? 가장 중요한 하나만 채운 주 버튼, 나머지는 한 단계씩 약하게 골라요.',
    rows: [
      ['btn-fill-primary', '영역에서 가장 중요한 동작 하나', '한 줄에 여러 개 나란히', '결제하기 · 조회 · 「네, 둘러볼게요」'],
      ['btn-fill-secondary', '확정은 하지만 주인공은 아닌 동작', '화면의 가장 중요한 동작', ''],
      ['btn-fill-tertiary', '눈에 띄어야 하지만 주 버튼과 다투면 안 될 때', '주 버튼과 같은 무게로 나란히', ''],
      ['btn-ot-primary', '채운 버튼 옆의 보조 동작(취소 · 이전)', '가장 중요한 동작', '「나중에 볼게요」 · 에러 쪽 「이전으로」'],
      ['btn-ot-secondary', '아이콘과 함께 약하게 강조', '작은 곳에 lg 를 줄여 쓰기(→ md)', ''],
      ['btn-uiform', '검색 · 필터 영역의 기능(종목 추가 · 스크리너 · 초기화)', '대화 상자의 확인 · 취소', ''],
    ] },
  { sec: 'search', q: '검색창이 놓이는 곳이 홈 · 상단 메뉴인가요, 서비스 화면 안인가요?',
    rows: [
      ['home-search-bar', '홈과 상단 메뉴의 검색', '서비스 화면 안의 검색', '홈 · 상단 메뉴'],
      ['service-search-bar', '리포트 · 기업분석 같은 서비스 화면의 검색. 여러 종목은 칩으로 쌓여요', '홈 · 상단 메뉴', '리포트 통합조회 · 기업분석'],
    ] },
  { sec: 'feedback', q: '사용자가 읽고 판단해야 하나요(dialog), 결과만 알면 되나요(toast), 궁금할 때만 보면 되나요(tooltip)?',
    rows: [
      ['dialog', '확인 · 선택을 꼭 받아야 할 때. 화면 가운데에 뜨고 단추로 답해요', '결과를 잠깐 알리기만 할 때(→ toast)', '「플랜 구독이 필요한 서비스예요」'],
      ['toast', '저장 · 복사 같은 결과를 잠깐 알릴 때. 스스로 사라져요', '꼭 읽고 판단해야 하는 오류(→ dialog)', ''],
      ['tooltip', '아이콘 · 용어에 마우스를 올렸을 때 짧은 설명', '꼭 알아야 하는 정보를 여기에만 두기', '도움말 아이콘 · 요약 툴팁'],
    ],
    more: ['states.html', '쪽 전체를 못 보여 줄 때(결과 없음 · 권한 · 오류)는 Screen States'] },
  { sec: 'tag', q: '무엇을 표시하나요 — 분류 · 속성, 시장 구분, 고를 수 있는 검색어?',
    rows: [
      ['tag-basic', '분류 · 속성을 짧게. 고른 필터를 지울 때만 지우기 아이콘', '누르면 다른 화면으로 가는 버튼처럼', ''],
      ['tag-market', '종목 이름 옆의 시장(코스피 · 코스닥 등)', '시장이 아닌 분류에 이 색 빌려 쓰기', ''],
      ['tag-keywords', '검색 키워드를 보여 주고 고르게 할 때', '분류 표시(→ tag-basic)', '검색창 키워드'],
    ] },
];
