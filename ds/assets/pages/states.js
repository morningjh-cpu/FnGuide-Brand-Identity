// Screen States 쪽 — 데이터가 없거나 볼 수 없을 때의 화면(최종안 2-1, plan/phase-6/21, 2026-12-01)
// 문구 · 부품은 피그마 화면에서 가져옴: 03 리포트(검색결과 없음 · 이용권한 표시 · 요약 팝업 empty) · 09 ETF 랭킹-없음 · 18 에러페이지 · 02 메인(membership-blur-area)
// 피그마에 화면이 없는 상태는 「확인 필요」로 둠 — 사내 배포 전에 정하거나 숨김(최종안 2-1 끝 기준)
(function () {
  const { esc } = WRU;
  const L = window.WR_LIVE || {};
  const live = (n, p) => { try { return L[n] ? `<div class="wr-live" style="display:contents">${L[n].render(p || {})}</div>` : ''; } catch (e) { return ''; } };
  const comp = n => `<a class="font-mono text-[14px] font-semibold text-tx-brand hover:underline" href="component.html?name=${encodeURIComponent(WR_SLUG(n))}">${esc(n)}</a>`;
  // { id, title, when, parts, copy[[제목, 본문, 출처]], next, demo, check }
  const S = [
    { id: 'no-result', title: '검색 결과 없음', when: '검색어나 거르기 조건에 맞는 결과가 0건일 때예요. 데이터는 있는데 조건 때문에 안 보이는 경우라 조건을 바꾸라고 알려 줘요.',
      parts: ['empty-case', 'message-area'],
      copy: [['조건에 맞는 결과가 없어요.', '필터를 바꾸거나 검색어를 확인해 보세요.', '리포트 통합조회 · ETF 랭킹'], ['조건에 맞는 결과가 없어요.', '검색 조건을 변경 후 다시 검색해 보세요.', '요약 리포트']],
      next: '조건 · 검색어 바꾸기(화면의 거르기 칸으로 돌아감). 따로 단추는 두지 않아요.', demo: () => live('empty-case', { type: 'message-description' }) },
    { id: 'no-data', title: '데이터 없음', when: '조건과 상관없이 보여 줄 내용이 아직 없을 때예요. 표 · 차트 칸 안에서는 짧게 한 줄로, 큰 빈 화면에서는 이유를 함께 써요.',
      parts: ['empty-case'],
      copy: [['조회되는 데이터가 없어요.', '', '표 · 차트 칸(empty-case table-data · chart-data)'], ['해당 기간에 예정된 일정이 없어요.', '', '부가정보 일정'], ['요약이 없는 리포트예요.', '', '리포트 요약 팝업']],
      next: '할 수 있는 일이 있으면 함께 알려 줘요(예: 관심 있는 종목과 애널리스트를 추가해 보세요). 없으면 문구만 둬요.', demo: () => live('empty-case', { type: 'table-data' }) },
    { id: 'login', title: '로그인 필요', when: '회원만 볼 수 있는 내용을 로그인 전에 보여 줄 때예요. 내용을 지우지 않고 흰 안개로 흐리게 가려 무엇이 있는지는 비쳐 보이게 해요.',
      parts: ['membership-blur-area', 'home-service-ready'],
      copy: [['회원가입 후 이어서 볼 수 있어요.', '무료 회원가입 후 기업 정보 전체를 볼 수 있어요. 지금 가입하시겠어요?', '메인 · 로그인 전 가림(home-service-ready)']], tok: 'blur-membership',
      next: '로그인 · 회원가입 단추가 있는 카드(home-service-ready membership-service)를 가린 내용 위에 띄워요.', demo: () => live('membership-blur-area') },
    { id: 'plan', title: '구독(플랜) 필요', when: '로그인은 했지만 지금 플랜으로는 볼 수 없는 리포트 · 기능일 때예요. 로그인 필요와 섞지 않아요 — 다음 할 일이 「로그인」이 아니라 「플랜 보기」예요.',
      parts: ['dialog', 'dialog-action'],
      copy: [['플랜 구독이 필요한 서비스예요', '플랜 구독 후 이용할 수 있어요. 서비스를 둘러보시겠어요?', '리포트 통합조회 · 이용권한 표시']],
      next: '「나중에 볼게요」 · 「네, 둘러볼게요」 두 단추. 둘러보기는 서비스 소개 · 플랜 쪽으로 가요.', demo: () => `<div class="flex justify-center">${live('dialog', { type: 'with-body' })}</div>` },
    { id: 'forbidden', title: '권한 없음 (403)', when: '플랜과 상관없이 그 쪽에 들어갈 권한이 없을 때예요(관리자 전용 쪽 등). 화면 전체 오류 쪽으로 보여 줘요.',
      parts: ['btn-fill-primary', 'btn-ot-primary'],
      copy: [['이용 권한이 없습니다.', '해당 페이지를 이용할 수 있는 권한이 없습니다. 권한 확인 후 다시 시도해 주세요.', '에러 페이지 403']],
      next: '「이전으로」 단추, 그리고 「서비스 소개」 · 「플랜 구독」 단추.' },
    { id: 'not-found', title: '주소 없음 (404)', when: '없는 주소로 들어오거나 쪽이 지워졌을 때예요.',
      parts: ['btn-fill-primary', 'btn-ot-primary'],
      copy: [['주소 확인 후 다시 시도해 주세요!', '존재하지 않는 주소를 입력하셨거나 요청하신 페이지의 주소가 변경, 삭제되어 찾을 수 없습니다. 주소 확인 후 다시 시도해 주세요.', '에러 페이지 404']],
      next: '「이전으로」 단추.', note: '제목의 느낌표는 UX Writing 「느낌표는 축하할 때만」과 달라요 → 「주소 확인 후 다시 시도해 주세요.」' },
    { id: 'error', title: '불러오기 실패 · 서버 오류 (500)', when: '서버 문제로 쪽 전체를 보여 줄 수 없을 때예요. 사용자 잘못이 아니라는 것과 다시 해 볼 방법을 함께 알려 줘요.',
      parts: ['btn-fill-primary', 'btn-ot-primary'],
      copy: [['잠시 후 다시 시도해 주세요!', '서비스에 접속할 수 없습니다. 잠시 후 다시 시도해 주세요. 같은 문제가 반복될 경우 1:1 문의해 주세요.', '에러 페이지 500']],
      next: '「이전으로」 단추. 반복되면 1:1 문의.', note: '제목의 느낌표는 UX Writing 「느낌표는 축하할 때만」과 달라요 → 「잠시 후 다시 시도해 주세요.」',
      check: '쪽 일부(표 하나 · 차트 하나)만 못 불러온 경우의 화면은 피그마에 없어요.' },
    { id: 'loading', title: '불러오는 중', when: '데이터를 받아 오는 동안이에요.', parts: [], copy: [], next: '',
      check: '불러오는 중 화면(회색 자리 표시 · 돌아가는 표시)은 피그마에 부품 · 화면이 없어요.' },
  ];

  document.getElementById('states').innerHTML = `
    <h2 id="pick" class="h2">상황으로 고르기</h2>
    <p class="desc">먼저 「왜 못 보여 주나」를 가려요. 이유에 따라 쓰는 부품과 다음 할 일이 달라요.</p>
    <div class="tbl mt-4">${S.map(s => `
      <a href="#${s.id}" class="tbl-row grid gap-1 px-4 py-3 md:grid-cols-[200px_minmax(0,1fr)] md:gap-4">
        <span class="font-semibold">${esc(s.title)}${s.check && !s.copy.length ? ' <span class="tag-flag">확인 필요</span>' : ''}</span>
        <span class="text-[15px] text-tx-secondary">${esc(s.when)}</span></a>`).join('')}</div>
    ${S.map(s => `
      <h2 id="${s.id}" class="h2">${esc(s.title)}</h2>
      <p class="desc">${esc(s.when)}</p>
      ${s.parts.length || s.tok ? `<p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px]"><span class="text-tx-tertiary">쓰는 부품</span>${s.parts.map(comp).join('<span class="text-tx-tertiary">·</span>')}${s.tok ? `<span class="text-tx-tertiary">· 저장값</span><span class="font-mono text-[14px] font-semibold">${esc(s.tok)}</span>` : ''}</p>` : ''}
      ${s.demo ? `<div class="lv-demo mt-4 overflow-x-auto rounded-xl border border-bd-light bg-bg-primary p-6" tabindex="0" aria-label="${esc(s.title)} 예시">${s.demo()}</div>` : ''}
      ${s.copy.length ? `<div class="mt-4 space-y-2">${s.copy.map(([t, b, src]) => `
        <div class="rounded-lg bg-bg-area px-4 py-3"><p class="font-semibold">${esc(t)}</p>${b ? `<p class="mt-1 text-[15px] text-tx-secondary">${esc(b)}</p>` : ''}<p class="mt-1 text-[13px] text-tx-tertiary">${esc(src)}</p></div>`).join('')}</div>` : ''}
      ${s.next ? `<p class="mt-3 text-[15px]"><span class="font-semibold">다음 할 일</span> <span class="text-tx-secondary">${esc(s.next)}</span></p>` : ''}
      ${s.note ? `<p class="mt-2 flex gap-2 text-[14px] text-tx-secondary"><i data-lucide="pencil" class="mt-0.5 h-4 w-4 shrink-0 text-tx-tertiary"></i>${esc(s.note)}</p>` : ''}
      ${s.check ? `<p class="mt-3 flex gap-2 rounded-lg border border-dashed border-bd-default px-4 py-3 text-[15px]"><span class="tag-flag shrink-0">확인 필요</span><span class="text-tx-secondary">${esc(s.check)} 사내 배포 전에 정하거나 이 칸을 숨겨요.</span></p>` : ''}`).join('')}
    <p class="mt-10 text-[15px] text-tx-secondary">문구 말투는 <a class="font-semibold text-tx-brand hover:underline" href="writing.html#error">UX Writing · 오류는 이유와 해결 방법을 함께</a>를 따라요.</p>`;
  buildToc(); icons();
})();
