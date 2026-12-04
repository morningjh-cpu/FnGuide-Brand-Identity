// FnGuide.com Foundations 쪽들 — 자료는 data/fn-tokens.js · data/fn-writing.js (2026-12-02, phase-7)
// 와이즈리포트 쪽(palette · color · typography · shape · writing.js)과 같은 꼴, 라이트만
(function () {
  const { esc, swatch, slug } = WRU;
  const page = document.body.dataset.page;
  const el = document.getElementById('fn');
  const mono = s => `<span class="font-mono text-[14px]">${esc(s)}</span>`;
  const shadowCss = layers => layers.map(l => `${l[0] === 'inner' ? 'inset ' : ''}${l[1]}px ${l[2]}px ${l[3]}px ${l[4]}px rgba(${l[5]})`).join(', ');
  const step = n => { const m = n.match(/-(\d+)(?:-\d+)?$/); return m ? +m[1] : 0; };
  const fam = n => n.replace(/-\d+(-\d+)?$/, '').replace(/-alpha$/, '');

  // Design Tokens — 와이즈리포트 design-token.js 와 같은 5단 구성, FnGuide.com 실제 값으로 (12-02 사용자)
  const designToken = () => {
    const sem = n => FN.semantic.find(c => c.name === n);
    const cnt = g => FN.base.filter(b => b.group === g).length;
    const arrow = '<i data-lucide="arrow-right" class="h-4 w-4 shrink-0 self-center text-ic-secondary max-md:rotate-90"></i>';
    const tiers = [
      ['실제 값', 'Raw value', '#d0414f · 4px처럼 눈에 보이는 값 그 자체입니다. 화면에 바로 사용하지 않습니다.', ''],
      ['Base 토큰', 'Base Colors', `실제 값마다 붙인 이름입니다. 색은 메인 ${cnt('main')} · 뉴트럴 ${cnt('neutral')} · 서브 ${cnt('sub')}개로 사용할 수 있는 값을 정의해 둡니다.`, 'rose-500 · grey-750'],
      ['Semantic 토큰', 'Semantic Colors', `어디에 · 무엇에 쓰는지 이름에 담은 토큰 ${FN.semantic.length}개입니다. 화면과 부품은 이 토큰을 사용합니다.`, 'bg-brand · tx-brand-bold'],
    ];
    const tierHtml = `<div class="mt-6 flex flex-col items-stretch gap-3 md:flex-row">${tiers.map(([ko, en, d, ex], i) => `
      ${i ? arrow : ''}
      <div class="card flex-1 p-5 ${i === 2 ? 'border-bd-brand' : ''}">
        <p class="text-[13px] font-semibold text-tx-tertiary">${en}</p>
        <p class="mt-1 font-semibold">${ko}</p>
        <p class="mt-2 text-[15px] text-tx-secondary">${d}</p>
        ${ex ? `<p class="mt-3 flex flex-wrap gap-x-2 font-mono text-[14px] text-tx-brand">${ex.split(' · ').map(x => `<span class="whitespace-nowrap">${x}</span>`).join('')}</p>` : ''}
      </div>`).join('')}</div>`;
    const row = n => {
      const c = sem(n); if (!c) return '';
      return `<tr class="border-t border-bd-light align-top">
        <td class="py-3 pr-4"><button class="token" data-copy="${esc(n)}" aria-label="${esc(n)} 복사">${esc(n)}</button></td>
        <td class="py-3"><div class="flex items-center gap-2">${swatch(c.light.hex, 'h-6 w-6', `${n} 라이트 ${c.light.hex}`)}
          <span class="text-[14px]"><span class="text-tx-tertiary">라이트</span> <span class="font-mono">${esc(c.light.base || '직접 값')}</span> <span class="tabular-nums text-tx-tertiary">${esc(c.light.hex)}</span></span></div></td></tr>`;
    };
    const colorEx = `<div class="mt-4 overflow-x-auto"><table class="w-full text-left text-[15px]">
      <thead><tr class="text-[13px] text-tx-tertiary"><th class="pb-2 pr-4 font-semibold">Semantic 토큰</th><th class="pb-2 font-semibold">가리키는 Base 토큰 · 값</th></tr></thead>
      <tbody>${['bg-brand', 'tx-brand-bold', 'tx-error'].map(row).join('')}</tbody></table></div>`;
    const r4 = FN_RADIUS.find(r => r[1] === 4) || FN_RADIUS[0];
    const radiusEx = r4 ? `<div class="mt-4 flex items-center gap-4">
      <span class="grid h-16 w-16 place-items-center rounded-lg bg-bg-area"><span class="h-10 w-10 border-2 border-bd-brand bg-bg-primary" style="border-radius:${r4[1]}px"></span></span>
      <p class="text-[15px] text-tx-secondary"><button class="token" data-copy="${esc(r4[0])}">${esc(r4[0])}</button> (${r4[2]}곳). FnGuide 피그마에는 별도 모서리 토큰이 없어 Component 페이지에서 실제로 사용된 값으로 정리했습니다.</p></div>` : '';
    const bb = sem('bg-brand');
    return `
      <h2 id="what" class="h2">디자인 토큰이란 무엇입니까?</h2>
      <p class="desc">디자인에서 정한 값에 이름을 붙여 저장해 둔 것입니다. "브랜드 바탕은 로즈 레드"라는 결정을 <span class="font-mono text-[14px]">bg-brand</span>라는 이름에 담아 디자이너와 개발자가 같은 기준으로 소통할 수 있게 합니다. 색 · 모서리처럼 디자인 의미가 있는 값은 모두 토큰으로 정의할 수 있습니다.</p>

      <h2 id="structure" class="h2">FnGuide.com 토큰의 구성</h2>
      <p class="desc">세 단계로 이어집니다. 화면은 맨 오른쪽 Semantic 토큰만 사용하고, 값을 변경할 때는 Base 토큰만 수정하면 됩니다.</p>
      ${tierHtml}

      <h2 id="example" class="h2">토큰 예시</h2>
      <h3 class="mt-8 font-semibold">색</h3>
      <p class="desc">같은 브랜드 레드라도 바탕은 <span class="font-mono text-[14px]">bg-brand</span>, 굵은 글자는 <span class="font-mono text-[14px]">tx-brand-bold</span>로 나누어 사용합니다. 역할에 따라 명도 단계를 달리 적용할 수 있습니다.</p>
      ${colorEx}
      <h3 class="mt-10 font-semibold">모서리</h3>
      ${radiusEx}

      <h2 id="mode" class="h2">색 모드 (라이트 기준)</h2>
      <p class="desc">FnGuide.com 서비스는 라이트 모드만 있습니다. 예를 들어 <span class="font-mono text-[14px]">bg-brand</span>는 <span class="font-mono text-[14px]">${esc(bb ? bb.light.base : 'rose-500')}</span>(${esc(bb ? bb.light.hex : '#d0414f')})를 가리킵니다.</p>

      <h2 id="figma" class="h2">피그마와 이름</h2>
      <ul class="mt-4 space-y-2 text-[16px] text-tx-secondary">
        <li>· 색은 피그마 토큰 묶음 <span class="font-mono text-[14px]">Project Color</span> (${FN.colors.length}개)에 들어 있습니다. Base는 <span class="font-mono text-[14px]">base/…</span>(${FN.base.length}개), Semantic은 <span class="font-mono text-[14px]">semantic/…</span>(${FN.semantic.length}개) 폴더입니다.</li>
        <li>· 모서리와 글자 단계는 별도 토큰 대신 Component 페이지에서 실제로 사용된 값으로 모았습니다.</li>
        <li>· 이름은 <b class="text-tx-primary">부위 - 대상 - 상태</b> 순서입니다. 자세한 읽는 법은 <a class="text-tx-brand underline underline-offset-4" href="fnguide.html#rule">Overview 쪽</a>에서 확인할 수 있습니다.</li>
      </ul>`;
  };

  // 기초 색 — 와이즈리포트 palette.js 와 같은 구성(기초 색이란 · 메인/뉴트럴/서브 + 의미 색 연결 수 · 토큰 표)
  const palette = () => {
    const uses = {};
    for (const c of FN.semantic) if (c.light.base) (uses[c.light.base] = uses[c.light.base] || []).push(c.name);
    const nOf = name => (uses[name] || []).length;
    const CORE_MIN = 8;
    const baseCard = b => {
      const k = nOf(b.name), ex = (uses[b.name] || []).slice(0, 3).join(', ');
      const core = b.group !== 'sub' && !b.name.includes('alpha') && k >= CORE_MIN;
      return `
      <div class="min-w-0" id="c-${slug(b.name)}">
        <button class="group block w-full text-left" data-copy="${esc(b.name)}" aria-label="${esc(b.name)} 복사, ${b.light.hex}">
          ${swatch(b.light.hex, 'h-14 w-full', b.name + ' ' + b.light.hex)}
          <span class="mt-2 flex items-center gap-1">
            <span class="truncate font-mono text-[14px] font-semibold group-hover:underline underline-offset-4">${esc(b.name)}</span>
            ${core ? '<span class="pill-pass shrink-0">핵심</span>' : ''}
          </span>
        </button>
        <p class="mt-0.5 text-[12px] tabular-nums text-tx-tertiary"><button class="hex" data-copy="${b.light.hex}" aria-label="값 ${b.light.hex} 복사">${b.light.hex}</button></p>
        <p class="mt-0.5 text-[12px] ${k ? 'text-tx-secondary' : 'text-tx-tertiary'}" ${ex ? `title="${esc(ex)}${k > 3 ? ' …' : ''}"` : ''}>${k ? `의미 색 ${k}개` : '연결 없음'}</p>
      </div>`;
    };
    const ex = ['rose-50', 'rose-500', 'rose-900'].map(nm => FN.base.find(b => b.name === nm)).filter(Boolean);
    const exRow = `<div class="flex max-w-xs gap-1">${ex.map(b => `<span class="flex-1"><span class="block h-8 rounded-md border border-bd-light" style="background:${b.light.hex}"></span><span class="mt-1 block text-center font-mono text-[13px] text-tx-tertiary">${step(b.name)}</span></span>`).join('')}</div>`;
    const intro = `
      <h2 id="overview" class="h2" data-toc="기초 색이란">기초 색이란 <span class="h2-count">${FN.base.length}</span></h2>
      <p class="desc">FnGuide.com 색은 <b class="text-tx-primary">의미 색</b>과 <b class="text-tx-primary">기초 색</b> 두 가지로 구성됩니다. 의미 색은 쓰임(바탕 · 글자 · 테두리 …)을 이름에 담고, 그 값은 대부분 이 페이지의 기초 색에서 가져옵니다.</p>
      <div class="mt-6 grid gap-4 md:grid-cols-3">
        <div class="card p-5"><p class="font-semibold">화면에는 의미 색 우선 사용</p><p class="mt-2 text-[15px] text-tx-secondary">의미 색 ${FN.semantic.length}개로 대부분을 표현할 수 있습니다. 기초 색은 의미 색으로 나타낼 수 없는 드문 경우에만 직접 사용합니다.</p></div>
        <div class="card p-5"><p class="font-semibold">의미 단위로 손쉬운 변경</p><p class="mt-2 text-[15px] text-tx-secondary">값이 같아도 뜻이 다르면 의미 색이 따로 나뉘어 있습니다. 따라서 오류 글자나 브랜드 바탕만 선택해 변경할 수 있습니다.</p></div>
        <div class="card p-5"><p class="font-semibold">라이트 모드 기준</p><p class="mt-2 text-[15px] text-tx-secondary">FnGuide.com 서비스는 라이트 모드만 있습니다. 모든 기초 색은 라이트 기준 값으로 정리했습니다.</p></div>
      </div>
      <h3 class="mt-10 font-semibold">단계 번호 읽는 법</h3>
      <p class="desc">이름 끝 숫자가 단계를 나타냅니다. 숫자가 클수록 색이 진해집니다. 견본을 누르면 이름, 값을 누르면 색 값이 복사됩니다.</p>
      <div class="mt-4">${exRow}</div>`;
    const G = [['main', '메인', '브랜드 레드(rose)와 태그 · 강조용 밝은 레드(light-rose)입니다. 와이즈리포트의 iris-indigo에 해당합니다.'], ['neutral', '뉴트럴', '글자 · 테두리 · 바탕에 사용하는 회색입니다. 투명도(alpha)가 적용된 값도 함께 있습니다.'], ['sub', '서브', '등락 · 상태(성공 · 경고 · 오류)에 사용하는 색입니다.']];
    const GK = { main: '메인', neutral: '뉴트럴', sub: '서브' };
    const tokRows = ['main', 'neutral', 'sub'].flatMap(g => FN.base.filter(b => b.group === g).sort((a, b) => fam(a.name).localeCompare(fam(b.name)) || step(a.name) - step(b.name)))
      .map(b => `<tr class="border-t border-bd-light">
        <td class="py-2 pr-4"><button class="token" data-copy="${esc(b.name)}" aria-label="${esc(b.name)} 복사">${esc(b.name)}</button></td>
        <td class="py-2 pr-4 text-tx-tertiary">${GK[b.group] || ''}</td>
        <td class="py-2 pr-4"><span class="inline-flex items-center gap-2">${swatch(b.light.hex, 'h-4 w-4', `${b.name} ${b.light.hex}`)}<button class="hex font-mono text-[14px]" data-copy="${b.light.hex}" aria-label="값 ${b.light.hex} 복사">${b.light.hex}</button></span></td>
        <td class="py-2 text-right tabular-nums ${nOf(b.name) ? 'text-tx-secondary' : 'text-tx-tertiary'}">${nOf(b.name)}</td></tr>`).join('');
    const tokensTbl = `
      <h2 id="tokens" class="h2" data-toc="토큰 표">토큰 표 <span class="h2-count">${FN.base.length}</span></h2>
      <p class="desc">모든 기초 색의 이름과 값입니다. 피그마에서는 <span class="font-mono text-[14px]">base/main · neutral · sub/이름</span>으로 들어 있습니다. 마지막 칸은 이 색을 참조하는 의미 색 개수입니다.</p>
      <details class="mt-6 rounded-xl border border-bd-light p-4">
        <summary class="cursor-pointer select-none text-[15px] font-semibold">표 펼치기 (${FN.base.length}개)</summary>
        <div class="mt-4 overflow-x-auto"><table class="w-full min-w-[460px] text-left text-[14px]">
          <thead><tr class="text-[13px] text-tx-tertiary"><th class="pb-2 pr-4 font-semibold">이름</th><th class="pb-2 pr-4 font-semibold">묶음</th><th class="pb-2 pr-4 font-semibold">라이트</th><th class="pb-2 text-right font-semibold">의미 색</th></tr></thead>
          <tbody>${tokRows}</tbody></table></div>
      </details>`;
    return intro + G.map(([g, label, d]) => {
      const list = FN.base.filter(b => b.group === g).sort((a, b) => fam(a.name).localeCompare(fam(b.name)) || step(a.name) - step(b.name) || a.name.length - b.name.length);
      return `<h2 id="g-${g}" class="h2" data-toc="${label}">${label} <span class="h2-count">${list.length}</span></h2>
        <p class="desc">${d}</p>
        <div class="mt-4 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 md:grid-cols-6">${list.map(baseCard).join('')}</div>`;
    }).join('') + tokensTbl;
  };

  // 의미 색 — 와이즈리포트 color.js 처럼 상단 묶음 필터 칩 + 표 머리 + 영문 묶음명
  const GROUP_KO = { background: '바탕', text: '글자', border: '테두리', divider: '구분선', icon: '아이콘', chip: '칩', chart: '차트' };
  let colorGroup = (p => GROUP_KO[p] ? p : 'all')(new URLSearchParams(location.search).get('g'));
  // 글자 · 아이콘 색의 흰 바탕 대비(S-17, 와이즈리포트 Semantic Colors 와 같은 표시). 글자 4.5 · 아이콘 3.0
  const fnPill = c => {
    const isTx = c.name.startsWith('tx-'), isIc = c.name.startsWith('ic-');
    if (!(isTx || isIc) || /inverse|white|on-|button-primary/.test(c.name) || c.group === 'chart' || c.group === 'chip') return '';
    const need = isIc ? 3 : 4.5, r = WRU.contrast(c.light.hex, '#ffffff'), ok = r >= need;
    return `<span class="${ok ? 'pill-pass' : 'pill-fail'}" title="흰 바탕 대비 ${r.toFixed(2)} (기준 ${need})">대비 ${r.toFixed(1)}</span>`;
  };
  const semRow = c => `
    <div id="tok-${esc(c.name)}" class="tbl-row grid grid-cols-[40px_minmax(0,1fr)] items-center gap-3 px-4 py-3 md:grid-cols-[40px_minmax(0,1.3fr)_minmax(0,1fr)] md:gap-6">
      ${swatch(c.light.hex, 'h-9 w-9', c.name + ' ' + c.light.hex)}
      <button class="token justify-self-start" data-copy="${esc(c.name)}" aria-label="${esc(c.name)} 복사">${esc(c.name)}</button>
      <p class="col-span-2 text-[13px] tabular-nums text-tx-secondary md:col-span-1 md:text-[14px]">${c.light.base ? `<span class="font-mono">${esc(c.light.base)}</span>` : '<span class="text-tx-tertiary">직접 값</span>'} <button class="hex" data-copy="${c.light.hex}" aria-label="값 ${c.light.hex} 복사">${c.light.hex}</button> ${fnPill(c)}</p>
    </div>`;
  const color = () => {
    const countOf = g => FN.semantic.filter(c => c.group === g).length;
    const chips = [['all', '전체', FN.semantic.length], ...Object.entries(GROUP_KO).map(([g, l]) => [g, l, countOf(g)])]
      .map(([id, l, n]) => `<button class="chip" data-fn-c="${id}" aria-pressed="${colorGroup === id}">${l} <span class="tabular-nums">${n}</span></button>`).join('');
    let shown = 0;
    const body = Object.entries(GROUP_KO).map(([g, label]) => {
      if (colorGroup !== 'all' && colorGroup !== g) return '';
      const list = FN.semantic.filter(c => c.group === g);
      if (!list.length) return '';
      shown += list.length;
      return `<h2 id="g-${g}" class="h2 first:mt-8" data-toc="${label}">${label} <span class="font-mono text-[17px] font-medium text-tx-tertiary">${g}</span><span class="h2-count">${list.length}</span></h2>
        <div class="tbl-head mt-4 hidden grid-cols-[40px_minmax(0,1.3fr)_minmax(0,1fr)] gap-6 md:grid"><span>색</span><span>이름</span><span>연결된 기초 색</span></div>
        <div class="tbl mt-2 md:mt-0">${list.map(semRow).join('')}</div>`;
    }).join('');
    return `<div class="mt-4 flex flex-wrap items-center gap-2" id="filters" aria-label="묶음으로 거르기">${chips}</div>
      <p class="mt-4 text-[14px] text-tx-tertiary" id="result-count" aria-live="polite">${colorGroup === 'all' ? `모두 ${shown}개` : `${shown}개 보이는 중`}</p>
      <div class="mt-2">${body}</div>
      <p class="mt-8 text-[14px] text-tx-tertiary">와이즈리포트는 버튼 · 입력 · 선택처럼 부품별 묶음이 따로 있지만, FnGuide.com은 바탕 · 글자 · 테두리처럼 부위별 묶음만 있습니다. 글자 · 아이콘 색 옆 숫자는 흰 바탕(bg-primary) 위 대비이며, 글자는 4.5 · 아이콘은 3.0 이상이면 초록입니다.</p>`;
  };

  // 글자
  const W = { Light: 300, Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
  const WK = { Light: '가늘게', Regular: '보통', Medium: '중간', SemiBold: '약간 굵게', Bold: '굵게' };
  const TG = [['display', '디스플레이', '큰 숫자', '1,284'], ['heading', '제목', '쪽 · 구역 제목', '많이 본 리포트'], ['title', '소제목', '카드 · 목록 제목', '이용권 관리'], ['body', '본문', '본문 · 버튼 · 입력 · 표', '결제일로부터 7일 이내 전액 환불이 가능합니다.'], ['caption', '캡션', '보조 글 · 날짜 · 단위', '2024.08.20 기준']];
  const tcss = t => `font-family:'Pretendard Variable', sans-serif; font-size:${t.size}px; font-weight:${W[t.weight]}; line-height:${t.lh === 'auto' ? 'normal' : parseFloat(t.lh) / 100}; letter-spacing:${t.ls === '0%' ? '0' : t.ls};`;
  const type = () => `
    <h2 id="font" class="h2">글꼴</h2>
    <div class="mt-4 card overflow-hidden">
      <div class="bg-bg-area px-6 py-8 md:px-8" style="font-family:'Pretendard Variable', sans-serif">
        <p class="text-[40px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[56px]">가나다 Aa 123</p>
        <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[20px]">
          ${[['Regular', 400], ['Medium', 500], ['SemiBold', 600], ['Bold', 700]].map(([k, v]) => `<span style="font-weight:${v}">${k} ${v}</span>`).join('')}
        </div>
      </div>
      <dl class="grid grid-cols-1 gap-4 p-6 text-[15px] sm:grid-cols-3">
        <div><dt class="text-tx-tertiary">글꼴</dt><dd class="mt-1 font-semibold">Pretendard Variable</dd></div>
        <div><dt class="text-tx-tertiary">쓰는 굵기</dt><dd class="mt-1 font-semibold">400 · 500 · 600 · 700</dd></div>
        <div><dt class="text-tx-tertiary">스타일</dt><dd class="mt-1 font-semibold tabular-nums">${FN.text.length}개</dd></div>
      </dl>
    </div>
    <p class="mt-4 text-[14px] text-tx-tertiary">FnGuide 피그마에는 글자 스타일이 3개(term-main-title · term-sub-title · term-body)뿐입니다. 나머지는 Component 페이지에서 5곳 이상 사용된 값을 단계로 묶었으며, 이름은 이 사이트에서 붙였습니다. 줄마다 「피그마 등록」 · 「사이트 이름」으로 표시했습니다. 견본은 실제 글꼴(Pretendard Variable)로 표시됩니다.</p>` +
    TG.map(([g, label, use, sample]) => {
      const list = FN.text.filter(t => t.name.startsWith(g + '/'));
      if (!list.length) return '';
      return `<h2 id="t-${g}" class="h2" data-toc="${label}">${label} <span class="font-mono text-[17px] font-medium text-tx-tertiary">${g}</span><span class="h2-count">${list.length}</span></h2>
        <p class="desc">${use}에 사용합니다.</p>
        <div class="tbl mt-4">${list.map(t => `
          <div id="ts-${slug(t.name)}" class="tbl-row grid gap-3 px-4 py-4 md:grid-cols-[minmax(0,1fr)_280px] md:items-center md:gap-6">
            <p class="min-w-0 truncate" style="${tcss(t)}" title="${esc(sample)}">${esc(sample)}</p>
            <div class="min-w-0">
              <p class="flex flex-wrap items-center gap-2"><button class="token" data-copy="${esc(t.name)}" aria-label="${esc(t.name)} 복사">${esc(t.name)}</button>${/스타일 term-/.test(t.use || '') ? '<span class="rounded-full bg-bg-selected px-2 py-0.5 text-[12px] font-semibold text-tx-brand">피그마 등록</span>' : '<span class="rounded-full bg-bg-secondary px-2 py-0.5 text-[12px] font-semibold text-tx-secondary">사이트 이름</span>'}</p>
              <p class="mt-1 text-[13px] tabular-nums text-tx-tertiary">${t.size}px · ${WK[t.weight]} ${W[t.weight]} · 줄간격 ${t.lh === 'auto' ? '자동' : t.lh} · 자간 ${t.ls === '0%' ? '0' : t.ls}</p>
              <p class="text-[13px] text-tx-tertiary">${esc(t.use)}</p>
            </div>
          </div>`).join('')}</div>`;
    }).join('') + `<p class="mt-8 text-[14px] text-tx-tertiary">FnGuide.com은 줄간격을 대부분 "자동"(피그마 Auto)으로 둡니다. 와이즈리포트는 130 · 145 · 150%를 지정해 사용합니다.</p>`;

  // 모서리 · 그림자 · 흐림 · 그라데이션
  const radius = () => `
    <h2 id="radius" class="h2" data-toc="모서리">모서리 <span class="h2-count">${FN_RADIUS.length}</span></h2>
    <p class="desc">FnGuide 피그마에는 별도 모서리 토큰이 없습니다. Component 페이지에서 실제로 사용된 값을 사용 횟수와 함께 정리했습니다. 가장 많이 사용하는 값은 4px입니다. 견본을 누르면 이름이 복사됩니다.</p>
    <div class="mt-6 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 md:grid-cols-6">${FN_RADIUS.map(([name, v, n]) => `
      <div class="min-w-0" id="s-${slug(name)}">
        <button class="group block w-full text-left" data-copy="${esc(name)}" aria-label="${esc(name)} 복사">
          <span class="grid aspect-square w-full place-items-center rounded-lg bg-bg-area"><span class="h-3/5 w-3/5 border-2 border-bd-brand bg-bg-primary" style="border-radius:${Math.min(v, 999)}px"></span></span>
          <span class="mt-2 block truncate font-mono text-[14px] font-semibold group-hover:underline underline-offset-4">${esc(name)}</span>
        </button>
        <p class="text-[13px] tabular-nums text-tx-tertiary">${v === 999 ? '99 · 100 · 1000px' : v + 'px'} · ${n}곳</p>
      </div>`).join('')}</div>
    <p class="mt-8 text-[14px] text-tx-tertiary">제외한 값: 아이콘 안의 소수점 값(1.875 ~ 2.625)과 한두 곳에만 쓰인 15 · 81px.</p>`;
  const shadow = () => `
    <h2 id="shadow" class="h2" data-toc="그림자">그림자 <span class="h2-count">${FN_SHADOWS.length}</span></h2>
    <p class="desc">FnGuide 피그마의 효과 스타일입니다. 쓰임은 Component 페이지에서 해당 스타일을 적용한 부품 기준으로 적었습니다.</p>
    <div class="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">${FN_SHADOWS.map(([name, use, layers]) => `
      <div class="min-w-0" id="s-${slug(name)}">
        <div class="grid h-32 place-items-center rounded-xl p-6" style="background:#f4f4f6"><div class="h-full w-full rounded-lg" style="background:#ffffff; box-shadow:${shadowCss(layers)}"></div></div>
        <button class="token mt-3" data-copy="${esc(name)}" aria-label="${esc(name)} 복사">${esc(name)}</button>
        <p class="mt-1 text-[13px] text-tx-secondary">${esc(use)}</p>
        ${layers.map(l => `<p class="text-[13px] tabular-nums text-tx-tertiary">x ${l[1]} y ${l[2]} · 흐림 ${l[3]} · 퍼짐 ${l[4]} · rgba(${l[5]})</p>`).join('')}
      </div>`).join('')}</div>`;
  const dots = ['#d0414f', '#3182f6', '#02bf40'].map((c, i) => `<span class="absolute h-16 w-16 rounded-full" style="${['left:8%;top:18%', 'left:38%;top:42%', 'left:66%;top:12%'][i]};background:${c}"></span>`).join('');
  const blur = () => `
    <h2 id="blur" class="h2" data-toc="흐림">흐림 <span class="h2-count">${FN_BLURS.length}</span></h2>
    <p class="desc">뒤 내용을 유리처럼 흐리게 처리하는 배경 흐림입니다. FnGuide 피그마의 효과 스타일 이름을 그대로 적었습니다.</p>
    <div class="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">${FN_BLURS.map(([name, use, kind, r]) => `
      <div class="min-w-0" id="s-${slug(name)}">
        <div class="relative h-32 overflow-hidden rounded-xl bg-bg-area" aria-hidden="true">${dots}<div class="absolute inset-y-0 right-0 w-1/2 border-l border-white/40" style="backdrop-filter:blur(${r}px); -webkit-backdrop-filter:blur(${r}px)"></div></div>
        <button class="token mt-3" data-copy="${esc(name)}" aria-label="${esc(name)} 복사">${esc(name)}</button>
        <p class="mt-1 text-[13px] text-tx-secondary">${esc(use)}</p>
        <p class="text-[13px] tabular-nums text-tx-tertiary">배경 흐림 ${r}</p>
      </div>`).join('')}</div>`;
  const gradient = () => `
    <h2 id="gradient" class="h2" data-toc="그라데이션">그라데이션 <span class="h2-count">${FN_GRADIENTS.length}</span></h2>
    <p class="desc">FnGuide 피그마의 색 스타일입니다.</p>
    <div class="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">${FN_GRADIENTS.map(([name, use, css]) => `
      <div class="min-w-0" id="s-${slug(name)}">
        <div class="h-24 rounded-xl border border-bd-light" style="background:${css}"></div>
        <button class="token mt-3" data-copy="${esc(name)}" aria-label="${esc(name)} 복사">${esc(name)}</button>
        <p class="mt-1 text-[13px] text-tx-secondary">${esc(use)}</p>
        <p class="break-all text-[13px] text-tx-tertiary">${esc(css.replace(/^linear-gradient\(|\)$/g, ''))}</p>
      </div>`).join('')}</div>`;

  // 글쓰기
  const ex = (txt, src, kind) => `<li class="flex gap-3 rounded-lg ${kind === 'good' ? 'bg-bg-area' : 'bg-bg-secondary'} px-4 py-3">
      <i data-lucide="${kind === 'good' ? 'check' : 'x'}" class="mt-1 h-4 w-4 shrink-0 ${kind === 'good' ? 'text-tx-success' : 'text-tx-danger'}"></i>
      <div class="min-w-0 text-[16px]">${kind === 'good' ? esc(txt) : `<span class="text-tx-secondary">${esc(txt)}</span>`}
        ${src ? `<p class="mt-1 text-[13px] ${kind === 'good' ? 'text-tx-tertiary' : 'text-tx-primary'}">${kind === 'good' ? esc(src) : '→ ' + esc(src)}</p>` : ''}</div></li>`;
  const writing = () => {
    const W2 = FN_WRITING;
    return `
    <h2 id="principle" class="h2">원칙</h2>
    <div class="mt-4 grid gap-4 sm:grid-cols-3">${W2.principles.map(([ic, t, d]) => `<div class="card p-6"><i data-lucide="${ic}" class="h-5 w-5 text-ic-brand"></i><p class="mt-4 font-semibold">${t}</p><p class="mt-1 text-[15px] text-tx-secondary">${d}</p></div>`).join('')}</div>
    <h2 id="diff" class="h2" data-toc="와이즈리포트와 다른 점">와이즈리포트와 다른 점</h2>
    <p class="desc">FnGuide.com은 기업 · 기관이 사용하는 B2B 서비스입니다. 개인 투자자가 사용하는 와이즈리포트(B2C)보다 격식 있는 비즈니스 문체를 사용합니다.</p>
    <div class="tbl mt-4">
      <div class="hidden gap-4 px-4 py-3 text-[13px] font-semibold text-tx-tertiary md:grid md:grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)]"><span>항목</span><span>와이즈리포트 · B2C</span><span>FnGuide.com · B2B</span></div>
      ${W2.diff.map(([k, a, b]) => `<div class="tbl-row grid gap-1 px-4 py-4 md:grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)] md:gap-4">
        <p class="font-semibold">${esc(k)}</p><p class="text-[15px] text-tx-secondary"><span class="md:hidden text-tx-tertiary">와이즈리포트: </span>${esc(a)}</p><p class="text-[15px]"><span class="md:hidden text-tx-tertiary">FnGuide.com: </span>${esc(b)}</p></div>`).join('')}
    </div>
    <p class="mt-4 text-[14px] text-tx-tertiary">좋은 예 아래 이름은 FnGuide.com 화면에 실제로 사용된 위치입니다. 고칠 예에서는 화살표 뒤가 개선된 문구입니다.</p>
    ${W2.rules.map(r => `
      <h2 id="${r.id}" class="h2">${esc(r.title)}</h2>
      <p class="desc">${esc(r.desc)}</p>
      <div class="mt-4 grid gap-4 ${r.bad.length ? 'md:grid-cols-2' : ''}">
        <div><p class="mb-2 text-[14px] font-semibold text-tx-success">권장</p><ul class="space-y-2">${r.good.map(([t, s]) => ex(t, s, 'good')).join('')}</ul></div>
        ${r.bad.length ? `<div><p class="mb-2 text-[14px] font-semibold text-tx-danger">지양</p><ul class="space-y-2">${r.bad.map(([t, s]) => ex(t, s, 'bad')).join('')}</ul></div>` : ''}
      </div>`).join('')}
    <h2 id="finance" class="h2">숫자 · 날짜 · 단위 표기</h2>
    <p class="desc">금융 화면에서 자주 사용하는 표기입니다. 표 · 숫자의 자세한 규칙(정렬 · 소수 자리 · 음수 · 없는 값)은 <a class="font-semibold text-tx-brand hover:underline" href="fn-formatting.html">Data Formatting</a>에서 확인할 수 있습니다.</p>
    <div class="tbl mt-4">${W2.fin.map(([k, v, d, fix]) => `
      <div class="tbl-row grid gap-2 px-4 py-4 md:grid-cols-[96px_220px_minmax(0,1fr)] md:gap-4">
        <p class="font-semibold">${esc(k)}</p>
        <p class="font-mono text-[14px] font-semibold tabular-nums">${esc(v)}</p>
        <div class="text-[15px] text-tx-secondary">${esc(d)}${fix ? `<p class="mt-1 text-[13px] text-tx-tertiary">${esc(fix)}</p>` : ''}</div>
      </div>`).join('')}</div>`;
  };

  // Data Formatting — 와이즈리포트 formatting.js 와 같은 짜임, FnGuide.com 실제 값(Pretendard Variable · 색 토큰)으로 (12-02 사용자)
  const formatting = () => {
    const F = FN_WRITING.format || [], CHECK = FN_WRITING.formatCheck || [];
    const fnCol = name => (FN.semantic.find(x => x.name === name) || { light: { hex: '#0c0c0c' } }).light.hex;
    const INC = fnCol('tx-increase'), DEC = fnCol('tx-decrease'), FLT = fnCol('tx-flat');
    const col = (t, hex) => `<span style="color:${hex}">${esc(t)}</span>`;
    const PAINT = {
      '+30.68': () => col('+30.68', INC),
      '+68.14%': () => col('+68.14%', INC),
      '-2.67': () => col('-2.67', DEC),
      '-12.14%': () => col('-12.14%', DEC),
      '보합 0.00%': () => `보합 ${col('0.00%', FLT)}`,
    };
    const sample = v => PAINT[v] ? PAINT[v]() : esc(v);
    const ALIGN = {
      '719,156': ['right', ['719,156']],
      '55.60%': ['right', ['55.60%']],
      '1 · 2 · 3': ['center', ['1']],
      '24.04.16': ['center', ['24.04.16']],
      '삼성전자': ['left', ['삼성전자']],
    };
    const AL_KO = { right: '오른쪽', center: '가운데', left: '왼쪽' };
    const alignBox = ([al, vals]) => `<div class="relative rounded-md border border-dashed border-bd-default px-3 py-2 fmt-fn text-[16px] font-semibold tabular-nums leading-[1.6] text-${al}" aria-label="${AL_KO[al]} 정렬 예">
      ${al === 'center' ? ['top-0', 'bottom-0'].map(t => `<span class="pointer-events-none absolute ${t} left-1/2 h-1.5 w-0.5 -translate-x-1/2 rounded-full bg-bg-brand opacity-60" aria-hidden="true"></span>`).join('')
        : `<span class="pointer-events-none absolute inset-y-1 w-0.5 rounded-full bg-bg-brand opacity-60 ${al === 'right' ? 'right-1' : 'left-1'}" aria-hidden="true"></span>`}
      ${vals.map(x => `<span class="block">${esc(x)}</span>`).join('')}</div>`;
    const QUICK = [['금액', '719,156억원', 'digits'], ['비율 · 등락률', '+68.14%', 'sign'], ['재무 · 수량 음수', '-96,924', 'negative'], ['지표 하락', '-12.14%', 'negative'], ['없는 값', '-', 'empty'], ['표 안 날짜', '24.04.16', 'date'], ['기준일', '2024.09.27 기준', 'date'], ['기간', '2024.01.01 ~ 2024.04.22', 'date']];
    return `
      <style>.fmt-fn{font-family:'Pretendard Variable',sans-serif}</style>
      <h2 id="quick" class="h2">한눈에 보기</h2>
      <p class="desc">자주 사용하는 값의 표기입니다. 항목을 누르면 자세한 규칙으로 이동합니다.</p>
      <div class="mt-4 grid gap-2 sm:grid-cols-2">${QUICK.map(([k, v, id]) => `
        <a href="#${id}" class="card flex items-center justify-between gap-4 px-4 py-3">
          <span class="text-[15px] text-tx-secondary">${esc(k)}</span>
          <span class="fmt-fn text-[17px] font-semibold tabular-nums">${sample(v)}</span></a>`).join('')}</div>
      <p class="mt-4 text-[14px] text-tx-tertiary">FnGuide.com 피그마 화면(리서치 · 오너십 · 스크리너 · 컨센서스)에 실제로 사용된 표기를 모아 정리했습니다. 출처가 비어 있는 보기는 설명을 위해 작성한 예시입니다.</p>
      ${F.map(s => `
        <h2 id="${s.id}" class="h2">${esc(s.title)}</h2>
        <p class="desc">${esc(s.desc)}</p>
        <div class="tbl mt-4">${s.rows.map(([v, d, src]) => `
          <div class="tbl-row grid gap-1 px-4 py-3 md:grid-cols-[360px_minmax(0,1fr)_160px] md:items-center md:gap-4">
            ${s.id === 'align' && ALIGN[v] ? alignBox(ALIGN[v]) : `<p class="fmt-fn text-center text-[16px] font-semibold tabular-nums">${sample(v)}</p>`}
            <p class="text-[15px] text-tx-secondary">${esc(d)}</p>
            <p class="text-[13px] text-tx-tertiary md:text-right">${esc(src)}</p>
          </div>`).join('')}</div>
        ${s.fix.length ? `<div class="mt-3 space-y-2">${s.fix.map(([b, g, src]) => `
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-bg-secondary px-4 py-3 text-[15px]">
            <i data-lucide="x" class="h-4 w-4 shrink-0 text-tx-danger"></i><span class="fmt-fn text-tx-secondary line-through">${esc(b)}</span>
            <i data-lucide="arrow-right" class="h-4 w-4 shrink-0 text-tx-tertiary"></i><span class="fmt-fn font-semibold">${esc(g)}</span>
            ${src ? `<span class="text-[13px] text-tx-tertiary">${esc(src)}</span>` : ''}</div>`).join('')}</div>` : ''}`).join('')}
      ${CHECK.length ? `<h2 id="check" class="h2">피그마에서 확인할 곳</h2>
      <p class="desc">조사 과정에서 확인된, 위 규칙과 다른 부분입니다. 사이트에는 규칙대로 기록했으며 피그마 복제본은 수정하지 않았습니다.</p>
      <ul class="mt-4 space-y-2">${CHECK.map(t => `<li class="flex gap-3 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><i data-lucide="search" class="mt-0.5 h-4 w-4 shrink-0 text-tx-tertiary"></i><span>${esc(t)}</span></li>`).join('')}</ul>` : ''}
      <p class="mt-10 text-[15px] text-tx-secondary">문장 속 숫자와 문체는 <a class="font-semibold text-tx-brand hover:underline" href="fn-writing.html">UX Writing</a>에서, 표 칸 부품은 <a class="font-semibold text-tx-brand hover:underline" href="fn-component.html?name=cell-num">Number Cells</a>에서 확인할 수 있습니다.</p>`;
  };

  // 부품 공통 도우미
  const detailHref = c => `fn-component.html?name=${encodeURIComponent(c.img)}`;
  const wrLink = n => { const c = (window.WR_COMPONENTS || []).find(x => x.name.trim() === n); return c ? `<a class="inline-flex items-center gap-0.5 font-mono text-[14px] font-semibold text-tx-brand underline underline-offset-2" href="component.html?name=${encodeURIComponent(window.WR_SLUG ? WR_SLUG(c.name) : slug(n))}">${esc(n)}<i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></a>` : `<span class="font-mono text-[14px]">${esc(n)}</span>`; };
  // 와이즈리포트처럼 묶음 위 갈래(일반 · 탐색 · 입력 …)를 함께 보임
  const grpOf = id => ((window.WR_COMP_SECTIONS || []).find(x => x.id === id) || {}).group;
  const secLabel = ([id, name]) => { const g = grpOf(id); return g && g !== name ? `${esc(g)} / ${esc(name)}` : esc(name); };
  const badge = st => `<span class="rounded-full px-2 py-0.5 text-[12px] font-semibold ${st === '같음' ? 'bg-bg-selected text-tx-brand' : 'bg-bg-secondary text-tx-secondary'}">${st}</span>`;
  // 메뉴 순서(묶음 순서) 그대로 줄 세운 부품 — 이전 · 다음 단추용(부모 내부 통합/부속 요소 제외)
  const isHidden = c => window.FN_HIDDEN_PART ? FN_HIDDEN_PART(c) : !!c.into;
  const ORDERED = tier => tier === 'pattern'
    ? (window.FN_PATTERN_SECTIONS || []).flatMap(s => FN_COMPONENTS.filter(c => c.tier === 'pattern' && c.s === s.id && !isHidden(c)))
    : FN_COMP_SECTIONS.flatMap(([id]) => FN_COMPONENTS.filter(c => c.tier !== 'pattern' && c.s === id && !isHidden(c)));

  // 부품 상세 — 와이즈리포트 component.html 과 같은 짜임(부품 모습 · 들어 있는 요소 · 종류 칸 · 쓰는 토큰)
  const detail = () => {
    const rawName = (new URLSearchParams(location.search).get('name') || '').toLowerCase();
    const name = rawName === 'button' ? 'button-fill' : rawName;
    const found = FN_COMPONENTS.find(x => x.img === name);
    if (!found) return `<div class="empty mt-12"><i data-lucide="file-question" class="mx-auto h-6 w-6 text-tx-tertiary"></i>
      <p class="mt-2 font-semibold">해당 부품을 찾을 수 없습니다</p><p class="mt-1 text-[15px] text-tx-secondary">주소가 변경되었거나 이름이 달라졌을 수 있습니다.</p>
      <a href="fn-components.html" class="mt-4 inline-flex h-9 items-center rounded-lg border border-bd-default px-4 text-[15px] font-semibold hover:bg-bg-secondary">Components 목록으로</a></div>`;
    const isPat = found.tier === 'pattern';
    const L = ORDERED(isPat ? 'pattern' : 'common'), k = L.findIndex(x => x.img === found.img), c = found;
    const sec = isPat ? (window.FN_PATTERN_SECTIONS || []).find(s => s.id === c.s) : FN_COMP_SECTIONS.find(([id]) => id === c.s);
    const node = c.at.split(' · ').pop(), liveId = c.live || node, D0 = (window.FN_COMP_DETAIL || {})[liveId] || (window.FN_COMP_DETAIL || {})[node] || { p: [], c: [], e: [] };
    const mergedList = (c.merge || []).map(([img, lbl]) => { const m = FN_COMPONENTS.find(x => x.img === img); return m ? { c: m, lbl, node: m.at.split(' · ').pop(), liveId: m.live || m.at.split(' · ').pop() } : null; }).filter(Boolean);
    const kidsList = FN_COMPONENTS.filter(x => x.in && x.in.includes(c.img)).map(m => ({ c: m, node: m.at.split(' · ').pop(), liveId: m.live || m.at.split(' · ').pop() }));
    const D = {
      p: D0.p,
      c: [...new Set([...D0.c, ...[...mergedList, ...kidsList].flatMap(m => ((window.FN_COMP_DETAIL || {})[m.liveId] || (window.FN_COMP_DETAIL || {})[m.node] || { c: [] }).c)])],
      e: [...new Set([...D0.e, ...[...mergedList, ...kidsList].flatMap(m => ((window.FN_COMP_DETAIL || {})[m.liveId] || (window.FN_COMP_DETAIL || {})[m.node] || { e: [] }).e)])],
    };
    const fnLink = m => `<a class="rounded-md bg-bg-primary px-2 py-0.5 font-mono text-[14px] font-semibold text-tx-brand hover:underline" href="${detailHref(m)}">${esc(m.fn)}</a>`;
    const relBar = c.into
      ? (() => { const par = FN_COMPONENTS.find(x => x.img === c.into); return par ? `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="text-tx-secondary">사이트에서는 이 부품을 함께 표시합니다</span>${fnLink(par)}</div>` : ''; })()
      : (c.in && c.in.length)
        ? (() => { const pars = c.in.map(id => FN_COMPONENTS.find(x => x.img === id)).filter(Boolean); return `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="font-semibold">요소</span><span class="text-tx-secondary">다른 부품 안에 들어가는 조각입니다. 들어가는 곳</span>${pars.map(fnLink).join('')}</div>`; })()
        : (mergedList.length || kidsList.length)
          ? (mergedList.length ? `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="text-tx-secondary">함께 보는 피그마 부품</span>${mergedList.map(m => `${fnLink(m.c)}<span class="text-[14px] text-tx-tertiary">${esc(m.lbl)}</span>`).join('')}</div>` : '')
            + (kidsList.length ? `<div class="mt-4 flex flex-wrap items-center gap-2 rounded-lg bg-bg-area px-4 py-3 text-[15px]"><span class="text-tx-secondary">들어 있는 요소</span>${kidsList.map(m => fnLink(m.c)).join('')}</div>` : '')
          : '';
    const figOf = item => `<figure class="mt-4 overflow-x-auto rounded-xl border border-bd-light bg-bg-area" tabindex="0" aria-label="${esc(item.fn)} 부품 모습 그림, 화면이 좁으면 가로로 스크롤하여 확인할 수 있습니다">
      <a href="assets/fnguide/${item.png || item.img}.png" target="_blank" rel="noopener" aria-label="${esc(item.fn)} 그림 크게 보기 (새 창)"><img src="assets/fnguide/${item.png || item.img}.png" alt="fnguide ${esc(item.fn)}의 모든 종류 모습" class="mx-auto block h-auto max-w-full p-4"></a>
    </figure>`;
    const demoBox = (id, hTag = 'h4') => {
      const dm = window.FN_LIVE_UI && FN_LIVE_UI.demo ? FN_LIVE_UI.demo(id) : '';
      if (!dm) return '';
      const dn = FN_LIVE_UI.demoNote ? FN_LIVE_UI.demoNote(id) : '';
      return `<${hTag} class="mt-6 text-[16px] font-bold">실제 쓰임</${hTag}><p class="desc">실제 서비스 화면처럼 배치했습니다.${dn ? ' ' + esc(dn) : ''}</p><div class="mt-3 overflow-x-auto rounded-xl border border-bd-light bg-bg-primary p-6">${dm}</div>`;
    };
    const mergeHtml = mergedList.map(m => {
      const mLive = !!(window.FN_LIVE_UI && FN_LIVE_UI.has(m.liveId));
      const mD = (window.FN_COMP_DETAIL || {})[m.liveId] || (window.FN_COMP_DETAIL || {})[m.node] || { p: [] };
      const propNote = !mLive && mD.p.length ? `<p class="mt-2 text-[13px] text-tx-tertiary">속성: ${mD.p.map(([pn, pv]) => `<span class="font-mono text-tx-secondary">${esc(pn)}</span>(${esc(pv)})`).join(' · ')}</p>` : '';
      return `<h3 class="mt-10 text-[18px] font-bold">${esc(m.lbl)} · <a class="font-mono text-tx-brand hover:underline" href="${detailHref(m.c)}">${esc(m.c.fn)}</a></h3>
        <p class="desc">${isPat ? `피그마 위치: ${esc(m.c.at)}.` : `사이트에서 이 부품과 함께 표시하는 관련 요소입니다. 피그마에서는 별도 부품(${esc(m.c.at)})입니다.`}${m.c.note ? ' ' + esc(m.c.note) : ''}</p>
        ${mLive ? `<div class="mt-4">${FN_LIVE_UI.matrix(m.liveId)}</div>${demoBox(m.liveId, 'h4')}` : figOf(m.c) + propNote}`;
    }).join('') + kidsList.map(m => {
      const mLive = !!(window.FN_LIVE_UI && FN_LIVE_UI.has(m.liveId));
      const mD = (window.FN_COMP_DETAIL || {})[m.liveId] || (window.FN_COMP_DETAIL || {})[m.node] || { p: [] };
      const propNote = !mLive && mD.p.length ? `<p class="mt-2 text-[13px] text-tx-tertiary">속성: ${mD.p.map(([pn, pv]) => `<span class="font-mono text-tx-secondary">${esc(pn)}</span>(${esc(pv)})`).join(' · ')}</p>` : '';
      return `<h3 class="mt-10 text-[18px] font-bold">들어 있는 요소 · <a class="font-mono text-tx-brand hover:underline" href="${detailHref(m.c)}">${esc(m.c.fn)}</a></h3>
        <p class="desc">이 부품 안에 들어가는 조각입니다.${m.c.note ? ' ' + esc(m.c.note) : ''}</p>
        ${mLive ? `<div class="mt-4">${FN_LIVE_UI.matrix(m.liveId)}</div>` : figOf(m.c) + propNote}`;
    }).join('');
    const LABEL = FN_TITLE(c); // 메뉴 이름과 쪽 제목을 맞춤(와이즈 component.js 와 같게) — 제목은 메뉴 이름, 부품 이름은 아래에
    document.title = `${LABEL} · FnGuide.com 디자인시스템`;
    const live = !!(window.FN_LIVE_UI && FN_LIVE_UI.has(liveId)), K = live ? FN_LIVE_UI.kinds(liveId) : {};
    const colorOf = Object.fromEntries(FN.colors.map(x => [x.name, x]));
    const ROLE = [['bg', '배경'], ['bd', '테두리'], ['divider', '구분선'], ['ic', '아이콘'], ['tx', '글자'], ['ct', '차트']];
    const colorRow = n => {
      const t = colorOf[n];
      if (!t) return `<li class="flex flex-wrap items-center gap-3 rounded-lg border border-dashed border-bd-default px-3 py-2"><button type="button" data-copy="${esc(n)}" class="inline-flex min-w-0 basis-full items-center gap-1.5 break-all rounded text-left font-mono text-[14px] font-semibold hover:text-tx-brand sm:basis-0 sm:flex-1" title="이름 복사">${esc(n)}<i data-lucide="copy" class="h-3.5 w-3.5 shrink-0 text-tx-tertiary"></i></button><span class="text-[13px] text-tx-tertiary">목록에 없음</span></li>`;
      return `<li class="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-3 py-1.5 hover:bg-bg-area">
        <button type="button" data-copy="${esc(n)}" class="inline-flex min-w-0 basis-full items-center gap-1.5 break-all rounded text-left font-mono text-[14px] font-semibold hover:text-tx-brand sm:basis-0 sm:flex-1" title="이름 복사">${esc(n)}<i data-lucide="copy" class="h-3.5 w-3.5 shrink-0 text-tx-tertiary"></i></button>
        <button type="button" data-copy="${esc(t.light.hex)}" class="inline-flex w-[108px] items-center gap-1.5 rounded" title="값 복사">${swatch(t.light.hex, 'h-4 w-4 shrink-0 !rounded', n + ' ' + t.light.hex)}<span class="font-mono text-[14px] text-tx-tertiary">${esc(t.light.hex)}</span></button>
        <a href="${t.kind === 'base' ? 'fn-palette.html' : 'fn-color.html#tok-' + encodeURIComponent(n)}" class="grid h-8 w-8 place-items-center rounded text-ic-secondary hover:bg-bg-secondary hover:text-tx-brand" aria-label="${esc(n)} ${t.kind === 'base' ? 'Base Colors' : 'Semantic Colors'} 페이지에서 보기"><i data-lucide="arrow-right" class="h-4 w-4"></i></a></li>`;
    };
    const pre = n => (ROLE.find(([p]) => n.startsWith(p + '-')) || ['etc'])[0];
    const groups = [...ROLE, ['etc', '기타']].map(([p, label]) => [label, D.c.filter(n => pre(n) === p)]).filter(([, l]) => l.length);
    const effHref = e => /blur/i.test(e) ? 'fn-blur.html' : /shadow/i.test(e) ? 'fn-shadow.html' : '';
    const effChip = e => effHref(e) ? `<a href="${effHref(e)}" class="inline-flex items-center rounded-lg border border-bd-light px-2.5 py-1 font-mono text-[14px] font-semibold hover:bg-bg-area">${esc(e)}</a>` : `<span class="inline-flex items-center rounded-lg border border-bd-light px-2.5 py-1 font-mono text-[14px] font-semibold">${esc(e)}</span>`;
    const navBtn = (c2, dir) => c2 ? `<a href="${detailHref(c2)}" class="card flex flex-1 flex-col gap-1 p-4 ${dir === 'next' ? 'items-end text-right' : ''}">
      <span class="text-[13px] text-tx-tertiary">${dir === 'next' ? '다음' : '이전'}</span><span class="${isPat ? 'text-[15px]' : 'font-mono text-[14px]'} font-semibold">${esc(isPat ? FN_TITLE(c2) : c2.fn)}</span></a>` : '<span class="flex-1"></span>';
    const crumb = isPat
      ? `<a href="fn-patterns.html" class="hover:text-tx-primary">Screen Components</a>${sec ? `<i data-lucide="chevron-right" class="h-3.5 w-3.5"></i><a href="fn-patterns.html#sec-${sec.id}" class="hover:text-tx-primary">${esc(sec.name)}</a>` : ''}`
      : `<a href="fn-components.html" class="hover:text-tx-primary">Components</a>${sec ? `<i data-lucide="chevron-right" class="h-3.5 w-3.5"></i><a href="fn-components.html#sec-${sec[0]}" class="hover:text-tx-primary">${secLabel(sec)}</a>` : ''}`;
    const allMergeLive = mergedList.length > 0 && mergedList.every(m => window.FN_LIVE_UI && FN_LIVE_UI.has(m.liveId));
    const lookHtml = live
      ? `<p class="desc">실제로 동작하는 부품입니다. 피그마 값(크기 · 여백 · 색 · 글자)을 그대로 옮겼습니다.${K.hover ? ' 마우스를 올리면 hover 상태로 바뀝니다.' : ''}${K.toggle ? ' 클릭하면 선택 상태가 바뀝니다.' : ''} — 는 피그마에 없는 조합입니다.</p>
        <div class="mt-4">${FN_LIVE_UI.matrix(liveId)}</div>${demoBox(liveId, 'h3')}${mergeHtml}`
      : (c.site && mergedList.length)
        ? `<p class="desc">${allMergeLive ? `실제로 동작하는 화면 부품 ${mergedList.length}종을 한 페이지에 모았습니다. 마우스를 올리거나 클릭해 상태 변화를 확인해 보세요.` : `피그마에 나뉘어 있는 관련 화면 부품 ${mergedList.length}개를 한 페이지에 모았습니다. 각 그림을 클릭하면 원본 크기로 확인할 수 있습니다.`}</p>${mergeHtml}`
        : `<p class="desc">종류(variant)를 모두 펼친 FnGuide 피그마 그림입니다. 피그마 위치: ${esc(c.at)}</p>${figOf(c)}${mergeHtml}`;
    return `
    <h1 class="break-all ${LABEL === c.fn ? 'font-mono ' : 'page-title '}text-[34px] font-bold leading-[1.2] md:text-[44px]">${esc(LABEL)}</h1>${LABEL !== c.fn ? `<p class="mt-2 font-mono text-[16px] text-tx-tertiary">${esc(c.fn)}</p>` : ''}
    <p class="lead">${esc(c.note || (c.st === '같음' ? '와이즈리포트 짝과 쓰임 및 변형이 거의 같습니다.' : '와이즈리포트 짝과 쓰임은 같으며 변형이나 모양이 일부 다릅니다.'))}</p>
    ${relBar}
    <div class="mt-6 flex flex-wrap gap-2">
      <button class="inline-flex h-9 items-center gap-2 rounded-lg border border-bd-default px-3 text-[15px] font-semibold hover:bg-bg-secondary" data-copy="${esc(c.figma || c.fn)}"><i data-lucide="copy" class="h-4 w-4"></i>이름 복사</button>
      ${window.FN_COMP_DOC ? `<a class="inline-flex h-9 items-center gap-2 rounded-lg border border-bd-default px-3 text-[15px] font-semibold hover:bg-bg-secondary" href="https://www.figma.com/design/${FN_META.docFile}/?node-id=${FN_COMP_DOC[((c.at || '').match(/(\d+:\d+)\s*$/) || [])[1]] || FN_COMP_PAGES['기타']}" target="_blank" rel="noopener noreferrer">피그마 부품 설명서<i data-lucide="arrow-up-right" class="h-4 w-4"></i></a>` : ''}
    </div>

    <h2 id="look" class="h2">부품 모습</h2>
    ${lookHtml}

    ${D.p.length ? `<h2 id="props" class="h2">속성(Properties)<span class="h2-count">${D.p.length}</span></h2>
    <p class="desc">피그마에서 부품을 선택한 뒤 오른쪽 속성 칸에서 변경하는 값입니다. 이름은 피그마 그대로 적었습니다.</p>
    <div class="tbl mt-4">${D.p.map(([n, v]) => `<div class="tbl-row grid gap-1 px-4 py-3 md:grid-cols-[180px_minmax(0,1fr)] md:gap-4">
      <p class="font-mono text-[14px] font-semibold">${esc(n)}</p><p class="text-[15px] text-tx-secondary">${esc(v)}</p></div>`).join('')}</div>` : ''}

    ${(() => { const RU = (window.FN_RULES || {})[node]; if (!RU) return '';
      const li = (txt, good) => txt.split(/(?<=[다요]\.)\s+/).filter(Boolean).map(t => `<li class="flex gap-3 rounded-lg border border-bd-light bg-bg-primary px-4 py-3"><i data-lucide="${good ? 'check' : 'x'}" class="mt-1 h-4 w-4 shrink-0 ${good ? 'text-tx-success' : 'text-tx-danger'}"></i><span class="min-w-0 text-[16px]">${esc(t)}</span></li>`).join('');
      return `<h2 id="rules" class="h2">사용 규칙</h2>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <div><p class="mb-2 text-[14px] font-semibold text-tx-success">이렇게</p><ul class="space-y-2">${li(RU[0], true)}</ul></div>
        <div><p class="mb-2 text-[14px] font-semibold text-tx-danger">이렇게 말고</p><ul class="space-y-2">${li(RU[1], false)}</ul></div>
      </div>
      <p class="mt-3 text-[14px] text-tx-tertiary">FnGuide.com 원본 화면에서 실제로 쓰인 모습을 세어 정한 규칙입니다. 근거: ${esc(RU[2])}</p>`; })()}

    <h2 id="tokens" class="h2">쓰는 토큰</h2>
    <p class="desc">이 부품 안에 연결된 토큰입니다. 이름이나 값을 클릭하면 복사되고, 끝의 화살표를 클릭하면 FnGuide.com Foundations 페이지로 이동합니다.</p>
    <div class="tbl mt-4">
      <div class="tbl-row grid gap-2 px-4 py-4 md:grid-cols-[80px_minmax(0,1fr)] md:gap-4"><p class="text-[15px] font-semibold">색</p><div class="min-w-0">${groups.length ? `<div class="mb-1 hidden max-w-[480px] items-center gap-x-3 px-3 text-[13px] text-tx-tertiary sm:flex"><span class="flex-1">이름 · 클릭하면 복사</span><span class="w-[108px]">값</span><span class="w-8"></span></div><div class="space-y-5">${groups.map(([label, l]) => `<div><p class="mb-1 text-[14px] font-semibold text-tx-secondary">${label} <span class="font-normal text-tx-tertiary">${l.length}</span></p><ul class="grid max-w-[480px]">${l.map(colorRow).join('')}</ul></div>`).join('')}</div>` : '<span class="text-[15px] text-tx-tertiary">연결된 것 없음</span>'}</div></div>
      <div class="tbl-row grid gap-2 px-4 py-4 md:grid-cols-[80px_minmax(0,1fr)] md:gap-4"><p class="text-[15px] font-semibold">효과</p><div class="flex flex-wrap gap-2">${D.e.length ? D.e.map(effChip).join('') : '<span class="text-[15px] text-tx-tertiary">연결된 것 없음</span>'}</div></div>
    </div>

    <div class="mt-16 flex gap-4">${navBtn(k > 0 ? L[k - 1] : ((c.into || (c.in && c.in[0])) ? FN_COMPONENTS.find(x => x.img === (c.into || c.in[0])) : null), 'prev')}${navBtn(k >= 0 ? L[k + 1] : null, 'next')}</div>`;
  };

  // 부품 — 와이즈리포트 Components 에 짝이 있는 것만, 묶음 순서도 같게 (묶음 필터 칩 포함, 12-02 사용자)
  const GROUPS = ['일반', '탐색', '입력', '데이터 표시', '피드백', '요소'];
  const ICON_FILES = ['icons'].concat(Array.from({ length: 10 }, (_, i) => 'icons-' + String(i + 1).padStart(2, '0')));
  let compGroup = 'all';
  let compQuery = (new URLSearchParams(location.search).get('q') || '').trim().toLowerCase();

  const components = () => {
    // 카드: 와이즈 components.js 와 같은 꼴 — 미리보기(동작 부품이면 실제 모습) · 메뉴 이름 17px · 부품 이름 고정폭 14px
    const pv = c => { const liveId = c.live || c.at.split(' · ').pop(); return window.FN_LIVE_UI && FN_LIVE_UI.has(liveId)
      ? `<div class="flex h-40 items-center [justify-content:safe_center] overflow-hidden border-b border-bd-light p-6" style="background:#ffffff" inert data-pv>${FN_LIVE_UI.one(liveId)}</div>`
      : `<div class="flex h-40 items-center justify-center overflow-hidden border-b border-bd-light bg-bg-area p-4"><img src="assets/fnguide/${c.png || c.img}.png" alt="fnguide ${esc(c.fn)} 모습" loading="lazy" class="max-h-full max-w-full object-contain"></div>`; };
    const card = c => { const L = FN_TITLE(c); return `
      <div class="card group flex min-w-0 flex-col overflow-hidden" id="fc-${slug(c.fn)}">
        <a href="${detailHref(c)}" aria-label="${esc(L)} 상세 보기">${pv(c)}</a>
        <div class="p-4">
          <p class="flex flex-wrap items-center gap-2"><a class="${L === c.fn ? 'font-mono text-[14px]' : 'text-[17px]'} font-semibold hover:text-tx-brand" href="${detailHref(c)}">${esc(L)}</a>${badge(c.st)}</p>${L !== c.fn ? `<p class="mt-0.5 font-mono text-[14px] text-tx-tertiary">${esc(c.fn)}</p>` : ''}
          ${c.note ? `<p class="mt-1 line-clamp-2 text-[14px] text-tx-secondary">${esc(c.note)}</p>` : ''}
          <p class="mt-3 text-[13px] text-tx-tertiary">와이즈리포트 짝</p>
          <p class="mt-0.5 flex flex-wrap gap-x-3 gap-y-1">${c.wr.map(wrLink).join('')}</p>
        </div>
      </div>`; };
    const vis = FN_COMPONENTS.filter(c => c.tier !== 'pattern' && !isHidden(c));
    const n = st => vis.filter(c => c.st === st).length;
    const countOf = g => vis.filter(c => grpOf(c.s) === g).length + (grpOf('icon') === g ? ICON_FILES.length : 0);
    const totalAll = vis.length + ICON_FILES.length;
    const chips = [['all', '전체', totalAll], ...GROUPS.map(g => [g, g, countOf(g)])]
      .map(([id, l, cnt]) => `<button class="chip" data-fn-g="${esc(id)}" aria-pressed="${compGroup === id}">${esc(l)} <span class="tabular-nums">${cnt}</span></button>`).join('');
    let shown = 0;
    const body = FN_COMP_SECTIONS.map(([id, name]) => {
      const g = grpOf(id);
      if (compGroup !== 'all' && g !== compGroup) return '';
      if (id === 'icon') {
        if (compQuery && !'icon library 아이콘'.includes(compQuery)) return '';
        shown += ICON_FILES.length;
        return `<h3 id="sec-icon" class="mt-10 scroll-mt-24 text-[18px] font-bold">Icon Library<span class="h2-count">${ICON_FILES.length}</span></h3>
          <p class="desc">FnGuide 피그마 Component 페이지의 전체 아이콘입니다. 맨 위가 기본 묶음(icon-variant)이며, 아래는 화면을 구성하며 추가한 아이콘 묶음 10개입니다(고객지원 · 마이페이지 · 메자닌 · EMIS · 오너십 · 컨센서스 · 소개 · 리서치 · 법인 비밀번호 · 내비게이터).</p>
          <div class="mt-4 card divide-y divide-bd-light overflow-hidden">${ICON_FILES.map((f, i) => `<a href="assets/fnguide/${f}.png" target="_blank" rel="noopener" class="block bg-bg-area p-4" aria-label="아이콘 묶음 ${i + 1} 크게 보기 (새 창)"><img src="assets/fnguide/${f}.png" alt="fnguide 아이콘 묶음 ${i + 1}" loading="lazy" class="mx-auto h-auto max-w-full"></a>`).join('')}</div>`;
      }
      const list = vis.filter(c => c.s === id && (!compQuery || c.fn.toLowerCase().includes(compQuery) || FN_TITLE(c).toLowerCase().includes(compQuery) || (c.merge || []).some(([m]) => m.toLowerCase().includes(compQuery))));
      if (!list.length) return '';
      shown += list.length;
      return `<h2 id="sec-${id}" class="h2 first:mt-6" data-toc="${esc(name)}">${esc(name)} <span class="h2-count">${list.length}</span></h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-2">${list.map(card).join('')}</div>`;
    }).join('');
    const empty = !shown ? `<div class="empty mt-8"><i data-lucide="search-x" class="mx-auto h-6 w-6 text-tx-tertiary"></i><p class="mt-2 font-semibold">일치하는 부품이 없습니다</p><p class="mt-1 text-[15px] text-tx-secondary">묶음 필터를 "전체"로 변경해 보세요.</p></div>` : '';
    const countTxt = compQuery || compGroup !== 'all'
      ? `${shown}개 보이는 중`
      : `부품 <b class="tabular-nums text-tx-primary">${vis.length}</b> · 같음 <b class="tabular-nums text-tx-primary">${n('같음')}</b> · 비슷함 <b class="tabular-nums text-tx-primary">${n('비슷함')}</b> · 아이콘 묶음 <b class="tabular-nums text-tx-primary">${ICON_FILES.length}</b>`;
    return `<div class="flex flex-wrap items-center gap-2" id="filters" aria-label="묶음으로 거르기">${chips}</div>
      <p class="mt-4 text-[14px] text-tx-tertiary" id="result-count" aria-live="polite">${countTxt}</p>
      <p class="mt-2 text-[14px] text-tx-tertiary">와이즈리포트에 짝이 있는 부품만 같은 묶음 순서로 모았습니다. 같음 = 쓰임과 변형이 거의 같음 · 비슷함 = 쓰임은 같고 변형이나 모양이 다름. 카드를 누르면 동작하는 모습과 종류 · 토큰을 확인할 수 있습니다. 그림으로 둔 항목(footer-area · 아이콘 묶음)은 피그마 그대로여서 보라 점선이 함께 표시됩니다.</p>
      <div class="mt-2">${body}${empty}</div>`;
  };

  // Overview — 와이즈리포트 foundations.js 처럼 시각 견본 카드 격자 (12-02 사용자)
  const overview = () => {
    const rose = FN.base.filter(b => b.group === 'main' && b.name.startsWith('rose-') && (step(b.name) === 50 || step(b.name) % 100 === 0)).sort((a, b) => step(a.name) - step(b.name)); // 12-03 사용자: 기본 10단계(50~900)만, 550 뺌
    const basePv = `<div class="flex h-12 w-full overflow-hidden rounded-lg">${rose.map(b => `<span class="flex-1" style="background:${b.light.hex}"></span>`).join('')}</div>`;
    const bb = FN.semantic.find(c => c.name === 'bg-brand');
    const tokPv = `<div class="flex flex-wrap items-center justify-center gap-2 font-mono text-[14px]">
        <span class="rounded-md bg-bg-primary px-2 py-1 text-tx-tertiary">${esc(bb ? bb.light.hex : '#d0414f')}</span><span class="text-tx-tertiary">→</span>
        <span class="rounded-md bg-bg-primary px-2 py-1 text-tx-secondary">${esc(bb ? bb.light.base : 'rose-500')}</span><span class="text-tx-tertiary">→</span>
        <span class="rounded-md bg-bg-primary px-2 py-1 font-semibold text-tx-brand">bg-brand</span></div>`;
    const fnBrand = (bb || { light: { hex: '#d0414f' } }).light.hex;
    const fnBd = (FN.semantic.find(c => c.name === 'bd-primary') || { light: { hex: '#e8e8e8' } }).light.hex;
    const fnTx = (FN.semantic.find(c => c.name === 'tx-tertiary') || { light: { hex: '#707070' } }).light.hex;
    const semPv = `<div class="flex w-full flex-col gap-2">
        <span class="flex h-9 items-center rounded-md border bg-white px-3 text-[14px]" style="border-color:${fnBd};color:${fnTx}">bd-primary · tx-tertiary</span>
        <span class="flex h-9 items-center justify-center rounded-md text-[14px] font-semibold text-white" style="background:${fnBrand}">bg-brand</span></div>`;
    const typoPv = `<div class="flex items-end gap-3 text-tx-primary" style="font-family:'Pretendard Variable',sans-serif"><span class="text-[48px] font-bold leading-none">Aa</span><span class="text-[24px] font-semibold leading-none">가나</span><span class="text-[15px] leading-none text-tx-secondary">Pretendard</span></div>`;
    const radPick = FN_RADIUS.filter(([, v]) => [2, 6, 12, 999].includes(v));
    const radPv = `<div class="flex gap-3">${radPick.map(([n, v]) => `<span class="h-12 w-12 border-2 bg-bg-primary" style="border-color:${fnBrand};border-radius:${Math.min(v, 999)}px" title="${esc(n)}"></span>`).join('')}</div>`;
    const sh = FN_SHADOWS.find(s => s[0] === 'shadow-popup') || FN_SHADOWS[0];
    const shPv = sh ? `<div class="grid h-full w-full place-items-center rounded-lg" style="background:#f4f4f6"><span class="h-14 w-28 rounded-lg" style="background:#ffffff; box-shadow:${shadowCss(sh[2])}"></span></div>` : '';
    const blPv = `<div class="relative h-20 w-48 overflow-hidden rounded-lg bg-bg-primary"><span class="absolute h-12 w-12 rounded-full" style="left:10%;top:15%;background:${fnBrand}"></span><span class="absolute h-12 w-12 rounded-full" style="left:40%;top:35%;background:#3182f6"></span><span class="absolute inset-y-0 right-0 w-1/2" style="backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)"></span></div>`;
    const gr = FN_GRADIENTS[0];
    const grPv = gr ? `<div class="h-12 w-full rounded-lg" style="background:${gr[2]}"></div>` : '';
    const wrPv = `<div class="flex flex-wrap justify-center gap-2">${FN_WRITING.principles.map(p => `<span class="rounded-full bg-bg-primary px-3 py-1 text-[14px] font-semibold text-tx-brand">${esc(p[1])}</span>`).join('')}</div>`;

    const dec = (FN.semantic.find(c => c.name === 'tx-decrease') || { light: { hex: '#2172eb' } }).light.hex;
    const fmtPv = `<div class="flex flex-col items-end gap-1 font-mono text-[14px] font-semibold tabular-nums"><span>719,156억원</span><span style="color:${dec}">-12.14%</span><span class="text-tx-tertiary">-</span></div>`;

    const ITEMS = [
      ['fn-design-token.html', 'Design Tokens', '디자인 토큰', '3단계', '실제 값이 Base를 거쳐 Semantic 토큰이 되기까지의 구성과 읽는 법을 정리했습니다.', tokPv],
      ['fn-palette.html', 'Base Colors', '기초 색', FN.base.length + '개', '의미 색이 참조하는 기초 색입니다. 메인 · 뉴트럴 · 서브 세 묶음으로 나뉩니다.', basePv],
      ['fn-color.html', 'Semantic Colors', '의미 색', FN.semantic.length + '개', '화면에서 실제로 선택하는 색입니다. 바탕 · 글자 · 테두리 · 아이콘처럼 쓰임에 따라 이름이 붙어 있습니다.', semPv],
      ['fn-typography.html', 'Typography', '글자', FN.text.length + '개', 'Pretendard 한 가지로 구성한 제목 · 본문 · 캡션 글자 스타일입니다.', typoPv],
      ['fn-radius.html', 'Corner Radius', '모서리', FN_RADIUS.length + '개', '카드와 버튼, 입력칸의 모서리 둥글기를 실제 사용된 값으로 모았습니다.', radPv],
      ['fn-shadow.html', 'Shadows', '그림자', FN_SHADOWS.length + '개', '목록 상자나 팝업, 모달을 바탕 위로 띄우는 그림자입니다. 쓰임에 따라 6가지 스타일이 있습니다.', shPv],
      ['fn-blur.html', 'Blur', '흐림', FN_BLURS.length + '개', '말풍선 바탕처럼 뒤를 유리처럼 흐리게 처리하거나 내용을 가릴 때 사용합니다.', blPv],
      ['fn-gradient.html', 'Gradients', '그라데이션', FN_GRADIENTS.length + '개', '브랜드 레드 계열로 색이 부드럽게 이어지는 그라데이션입니다.', grPv],
      ['fn-writing.html', 'UX Writing', '글쓰기', '원칙 ' + FN_WRITING.principles.length + '개', '기업 · 기관용 B2B 서비스에 맞춘 격식 있는 비즈니스 문체 규칙입니다.', wrPv],
      ['fn-formatting.html', 'Data Formatting', '숫자 표기', '규칙 ' + (FN_WRITING.format || []).length + '개', '금액 · 비율 · 날짜를 화면마다 같은 형식으로 — 정렬 · 단위 · 부호와 색 · 없는 값.', fmtPv],
    ];
    return `<div class="grid gap-4 sm:grid-cols-2">${ITEMS.map(([href, en, ko, n, d, pv]) => `
      <a href="${href}" class="card group flex flex-col overflow-hidden">
        <div class="flex h-36 items-center justify-center border-b border-bd-light bg-bg-area p-6" aria-hidden="true">${pv}</div>
        <div class="p-5">
          <p class="flex items-baseline gap-2"><span class="font-semibold group-hover:text-tx-brand">${en}</span><span class="text-[14px] text-tx-tertiary">${ko} · <span class="tabular-nums">${n}</span></span></p>
          <p class="mt-1 text-[15px] text-tx-secondary">${d}</p>
        </div>
      </a>`).join('')}
    </div>
    <p class="mt-8 text-[14px] text-tx-tertiary">자료: FnGuide.com 피그마 복제본에서 읽기 전용으로 추출했습니다(${esc(FN_META.asof)}). 와이즈리포트와 서로 영향을 주지 않습니다.</p>`;
  };

  // Screen Components (페이지별 부품) — 와이즈리포트 patterns.html 과 같은 4개 쓰임새 묶음(13. 서비스 소개 제외)
  let patGroup = 'all';
  const patterns = () => {
    const secs = window.FN_PATTERN_SECTIONS || [];
    const vis = FN_COMPONENTS.filter(c => c.tier === 'pattern' && !isHidden(c));
    const pv = c => {
      const liveId = c.pvLive || c.live || c.at.split(' · ').pop();
      if (window.FN_LIVE_UI && FN_LIVE_UI.has(liveId)) {
        return `<div class="flex h-44 items-center [justify-content:safe_center] overflow-hidden border-b border-bd-light p-6" style="background:#ffffff" inert data-pv>${FN_LIVE_UI.one(liveId)}</div>`;
      }
      const imgPath = c.pvImg || c.png || c.img;
      return `<div class="flex h-44 items-center justify-center overflow-hidden border-b border-bd-light bg-bg-area p-4"><img src="assets/fnguide/${imgPath}.png" alt="fnguide ${esc(c.fn)} 모습" loading="lazy" class="max-h-full max-w-full object-contain"></div>`;
    };
    const card = c => {
      const L = FN_TITLE(c);
      const subCnt = (c.merge || []).length;
      return `<div class="card group flex min-w-0 flex-col overflow-hidden" id="fp-${slug(c.img)}">
        <a href="${detailHref(c)}" aria-label="${esc(L)} 상세 보기">${pv(c)}</a>
        <div class="p-4">
          <p class="flex flex-wrap items-center gap-2"><a class="${L === c.fn ? 'font-mono text-[14px]' : 'text-[17px]'} font-semibold hover:text-tx-brand" href="${detailHref(c)}">${esc(L)}</a>${badge(c.st)}${subCnt ? `<span class="rounded-full bg-bg-area px-2 py-0.5 text-[12px] text-tx-tertiary">구성 ${subCnt}</span>` : ''}</p>${L !== c.fn ? `<p class="mt-0.5 font-mono text-[14px] text-tx-tertiary">${esc(c.fn)}</p>` : ''}
          ${c.note ? `<p class="mt-1 line-clamp-2 text-[14px] text-tx-secondary">${esc(c.note)}</p>` : ''}
          <p class="mt-3 text-[13px] text-tx-tertiary">와이즈리포트 짝</p>
          <p class="mt-0.5 flex flex-wrap gap-x-3 gap-y-1">${c.wr.map(wrLink).join('')}</p>
        </div>
      </div>`;
    };
    const chips = [['all', '전체', vis.length], ...secs.map(s => [s.id, s.name, vis.filter(c => c.s === s.id).length])]
      .map(([id, l, cnt]) => `<button class="chip" data-fn-pg="${esc(id)}" aria-pressed="${patGroup === id}">${esc(l)} <span class="tabular-nums">${cnt}</span></button>`).join('');
    let shown = 0;
    const body = secs.map(s => {
      if (patGroup !== 'all' && s.id !== patGroup) return '';
      const list = vis.filter(c => c.s === s.id);
      if (!list.length) return '';
      shown += list.length;
      return `<h2 id="sec-${s.id}" class="h2 first:mt-6" data-toc="${esc(s.name)}">${esc(s.name)} <span class="h2-count">${list.length}</span></h2>
        <p class="desc">${esc(s.note)}</p>
        <div class="mt-4 grid gap-4 sm:grid-cols-2">${list.map(card).join('')}</div>`;
    }).join('');
    const totalParts = FN_COMPONENTS.filter(c => c.tier === 'pattern' && !c.site).length;
    const countTxt = patGroup !== 'all'
      ? `${shown}개 표시 중`
      : `대표 항목 <b class="tabular-nums text-tx-primary">${vis.length}</b> · 피그마 부품 <b class="tabular-nums text-tx-primary">${totalParts}</b> · 상태 화면 <a class="font-semibold text-tx-brand hover:underline" href="fn-states.html">Screen States</a>`;
    return `<div class="flex flex-wrap items-center gap-2" id="filters" aria-label="묶음으로 거르기">${chips}</div>
      <p class="mt-4 text-[14px] text-tx-tertiary" id="result-count" aria-live="polite">${countTxt}</p>
      <p class="mt-2 text-[14px] text-tx-tertiary">와이즈리포트 Screen Components와 동일한 4개 쓰임새 묶음으로 구성했습니다. 카드를 클릭하면 실제로 동작하는 화면 부품과 종류 칸, 연결된 디자인 토큰을 확인할 수 있습니다.</p>
      <div class="mt-2">${body}</div>`;
  };

  // Screen States (상태 화면) — 와이즈리포트 states.js 구조 기반, FnGuide.com B2B 합쇼체 · 실제 부품 적용
  const states = () => {
    const fnComp = img => {
      const c = FN_COMPONENTS.find(x => x.img === img);
      return c ? `<a class="font-mono text-[14px] font-semibold text-tx-brand hover:underline" href="${detailHref(c)}">${esc(c.fn)}</a>` : `<span class="font-mono text-[14px] font-semibold">${esc(img)}</span>`;
    };
    const blurDemo = () => `<div class="relative overflow-hidden rounded-lg border border-bd-light bg-white p-6" style="font-family:'Pretendard Variable','돋움',Dotum,sans-serif">
      <div class="space-y-3 select-none" style="filter:blur(4px);opacity:0.45" aria-hidden="true">
        <div class="flex justify-between text-[14px] text-[#0c0c0c]"><span>삼성전자 (005930)</span><span class="font-semibold">74,800원 · 목표가 92,000원</span></div>
        <div class="flex justify-between text-[14px] text-[#0c0c0c]"><span>SK하이닉스 (000660)</span><span class="font-semibold">198,500원 · 목표가 245,000원</span></div>
        <div class="flex justify-between text-[14px] text-[#0c0c0c]"><span>현대차 (005380)</span><span class="font-semibold">241,000원 · 목표가 310,000원</span></div>
      </div>
      <div class="absolute inset-0 flex items-center justify-center p-4" style="background:rgba(255,255,255,0.55);backdrop-filter:blur(6px)">
        <div class="rounded-lg border border-[#e8e8e8] bg-white px-6 py-5 text-center shadow-sm">
          <p class="text-[15px] font-semibold text-[#0c0c0c]">로그인 후 전체 데이터를 확인하실 수 있습니다.</p>
          <p class="mt-1 text-[13px] text-[#707070]">법인 또는 개인 계정으로 로그인해 주십시오.</p>
          <div class="mt-3 flex justify-center gap-2">
            <span class="inline-flex h-8 items-center rounded bg-[#333333] px-4 text-[13px] font-semibold text-white">로그인</span>
            <span class="inline-flex h-8 items-center rounded border border-[#e0e0e0] bg-white px-4 text-[13px] font-semibold text-[#0c0c0c]">이용권 안내</span>
          </div>
        </div>
      </div>
    </div>`;
    const S = [
      { id: 'no-result', title: '검색 결과 없음',
        when: '검색어나 필터 조건에 일치하는 결과가 0건인 경우입니다. 데이터가 없는 것이 아니라 조건 때문에 노출되지 않는 상태이므로 조건 변경을 안내합니다.',
        parts: ['empty-case'],
        copy: [
          ['일치하는 검색 결과가 없습니다.', '검색어를 다시 확인하거나 다른 필터 조건으로 변경해 보시기 바랍니다.', '리서치 · 내비게이터 통합검색'],
          ['검색 결과가 없습니다.', '종목명 또는 종목코드를 정확히 입력해 주십시오.', '종목 검색 펼침 목록(search-none)'],
        ],
        next: '검색어 또는 필터 조건을 변경하도록 유도합니다. 별도의 이동 버튼은 두지 않습니다.',
        demo: () => `<div class="flex justify-center">${window.FN_LIVE_UI && FN_LIVE_UI.has('fn-p-search-none') ? FN_LIVE_UI.one('fn-p-search-none') : ''}</div>` },
      { id: 'no-data', title: '데이터 없음',
        when: '검색 조건과 무관하게 표시할 데이터가 아직 등록되지 않았거나 기간 내 내역이 없는 경우입니다. 표 · 차트 내부에서는 간결한 한 줄로 안내합니다.',
        parts: ['empty-case'],
        copy: [
          ['조회되는 데이터가 없습니다.', '', '표 · 차트 빈 영역 (empty-case)'],
          ['등록된 관심 종목이 없습니다.', '관심 종목을 추가하시면 주요 변동 내역을 한눈에 확인하실 수 있습니다.', '마이페이지 · 내 포트폴리오'],
        ],
        next: '사용자가 바로 수행할 수 있는 동작(예: 포트폴리오 등록)이 있으면 안내 문구와 함께 버튼을 제공하고, 단순 미제공 상태라면 안내 문구만 표시합니다.',
        demo: () => `<div class="flex justify-center overflow-x-auto">${window.FN_LIVE_UI && FN_LIVE_UI.has('1904:18550') ? `<div style="zoom:0.65">${FN_LIVE_UI.one('1904:18550')}</div>` : ''}</div>` },
      { id: 'login', title: '로그인 필요',
        when: '회원 전용 데이터를 비로그인 상태에서 열람하려는 경우입니다. 콘텐츠를 완전히 숨기지 않고 흐림 처리(Blur)로 구성 윤곽을 유지한 채 로그인을 안내합니다.',
        parts: ['button-fill', 'button-outline'], tok: 'bg-blur · block-blur',
        copy: [
          ['로그인 후 전체 데이터를 확인하실 수 있습니다.', '법인 또는 개인 계정으로 로그인하시면 리포트와 컨센서스 데이터를 모두 이용하실 수 있습니다.', '홈 · 서비스 본문 가림'],
        ],
        next: '가려진 영역 위에 로그인 · 이용권 안내 버튼을 포함한 안내 카드를 배치합니다.',
        demo: blurDemo },
      { id: 'plan', title: '이용권(구독) 필요',
        when: '로그인은 완료했으나 현재 보유한 이용권 범위에 포함되지 않는 리포트 · 데이터에 접근한 경우입니다. 로그인 필요 상태와 구분하여 이용권 안내로 연결합니다.',
        parts: ['dialog', 'dialog-action'],
        copy: [
          ['유료 이용권이 필요한 서비스입니다.', '해당 서비스 이용권 신청 후 전체 내용을 열람하실 수 있습니다. 이용권 안내 페이지로 이동하시겠습니까?', '리서치 · 컨센서스 이용권한 안내'],
        ],
        next: '「취소」와 「이용권 안내 보기」 두 버튼을 제공합니다. 확인 시 이용권 안내 및 결제 페이지로 이동합니다.',
        demo: () => `<div class="flex justify-center">${window.FN_LIVE_UI && FN_LIVE_UI.has('2097:21538') ? FN_LIVE_UI.one('2097:21538') : ''}</div>` },
      { id: 'forbidden', title: '권한 없음 (403)',
        when: '이용권 보유 여부와 별개로 해당 메뉴나 기업 관리자 기능에 접근 권한이 없는 경우입니다. 전체 화면 오류 레이아웃으로 안내합니다.',
        parts: ['button-fill', 'button-outline'],
        copy: [
          ['이용 권한이 없습니다.', '해당 페이지에 접근할 수 있는 권한이 없습니다. 계정 권한을 확인하신 후 다시 시도해 주십시오.', '권한 오류 화면 기준'],
        ],
        next: '「이전 페이지로」 버튼과 「홈으로 이동」 버튼을 제공합니다.' },
      { id: 'not-found', title: '주소 없음 (404)',
        when: '존재하지 않는 URL로 접속했거나 요청한 리포트 · 게시글이 삭제된 경우입니다.',
        parts: ['button-fill', 'button-outline'],
        copy: [
          ['요청하신 페이지를 찾을 수 없습니다.', '존재하지 않는 주소를 입력하셨거나 페이지 주소가 변경 또는 삭제되어 찾을 수 없습니다. 주소를 다시 확인해 주십시오.', '페이지 없음 오류 화면 기준'],
        ],
        next: '「이전 페이지로」 버튼과 「홈으로 이동」 버튼을 제공합니다.',
        note: '제목에 느낌표(!)를 사용하지 않습니다. UX Writing 규칙에 따라 마침표로 간결하게 마무리합니다.' },
      { id: 'error', title: '불러오기 실패 · 서버 오류 (500)',
        when: '일시적인 시스템 장애로 화면 데이터를 불러올 수 없는 경우입니다. 사용자 과실이 아님을 명확히 밝히고 재시도 및 문의 경로를 함께 안내합니다.',
        parts: ['button-fill', 'button-outline'],
        copy: [
          ['일시적인 오류가 발생했습니다.', '서비스에 접속할 수 없습니다. 잠시 후 다시 시도해 주십시오. 동일한 현상이 반복될 경우 고객지원(1:1 문의)으로 연락해 주시기 바랍니다.', '서버 오류 화면 기준'],
        ],
        next: '「다시 시도」 · 「이전 페이지로」 버튼을 제공하며, 반복 시 1:1 문의 경로를 안내합니다.',
        check: 'FnGuide.com 피그마 복제본에 개별 위젯(표 · 차트 단일 영역) 로드 실패 전용 부품은 별도로 정의되어 있지 않습니다.' },
      { id: 'loading', title: '불러오는 중',
        when: '대용량 재무 데이터나 리포트 목록을 서버에서 조회하는 대기 상태입니다.',
        parts: [], copy: [], next: '',
        check: 'FnGuide.com 피그마 복제본에 스켈레톤(자리 표시) 및 로딩 스피너 전용 부품은 아직 등록되어 있지 않습니다.' },
    ];
    return `
      <h2 id="pick" class="h2">상황으로 고르기</h2>
      <p class="desc">화면을 표시할 수 없는 원인을 먼저 구분합니다. 원인에 따라 사용하는 부품과 안내 문구, 다음 동작이 달라집니다.</p>
      <div class="tbl mt-4">${S.map(s => `
        <a href="#${s.id}" class="tbl-row grid gap-1 px-4 py-3 md:grid-cols-[220px_minmax(0,1fr)] md:gap-4">
          <span class="font-semibold">${esc(s.title)}${s.check && !s.copy.length ? ' <span class="tag-flag">준비 중</span>' : ''}</span>
          <span class="text-[15px] text-tx-secondary">${esc(s.when)}</span></a>`).join('')}</div>
      ${S.map(s => `
        <h2 id="${s.id}" class="h2">${esc(s.title)}</h2>
        <p class="desc">${esc(s.when)}</p>
        ${s.parts.length || s.tok ? `<p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px]"><span class="text-tx-tertiary">쓰는 부품</span>${s.parts.map(fnComp).join('<span class="text-tx-tertiary">·</span>')}${s.tok ? `<span class="text-tx-tertiary">· 토큰</span><a href="fn-blur.html" class="font-mono text-[14px] font-semibold text-tx-brand hover:underline">${esc(s.tok)}</a>` : ''}</p>` : ''}
        ${s.demo ? `<div class="mt-4 overflow-x-auto rounded-xl border border-bd-light bg-bg-primary p-6" tabindex="0" aria-label="${esc(s.title)} 예시">${s.demo()}</div>` : ''}
        ${s.copy.length ? `<div class="mt-4 space-y-2">${s.copy.map(([t, b, src]) => `
          <div class="rounded-lg bg-bg-area px-4 py-3"><p class="font-semibold">${esc(t)}</p>${b ? `<p class="mt-1 text-[15px] text-tx-secondary">${esc(b)}</p>` : ''}<p class="mt-1 text-[13px] text-tx-tertiary">${esc(src)}</p></div>`).join('')}</div>` : ''}
        ${s.next ? `<p class="mt-3 text-[15px]"><span class="font-semibold">다음 할 일</span> <span class="text-tx-secondary">${esc(s.next)}</span></p>` : ''}
        ${s.note ? `<p class="mt-2 flex gap-2 text-[14px] text-tx-secondary"><i data-lucide="pencil" class="mt-0.5 h-4 w-4 shrink-0 text-tx-tertiary"></i>${esc(s.note)}</p>` : ''}
        ${s.check ? `<p class="mt-3 flex gap-2 rounded-lg border border-dashed border-bd-default px-4 py-3 text-[15px]"><span class="tag-flag shrink-0">준비 중</span><span class="text-tx-secondary">${esc(s.check)} 화면이 정해지면 이곳에 추가합니다.</span></p>` : ''}`).join('')}
      <p class="mt-10 text-[15px] text-tx-secondary">오류 안내 문체와 기준은 <a class="font-semibold text-tx-brand hover:underline" href="fn-writing.html#error">UX Writing · 오류는 원인과 해결 방법을 함께</a>를 따릅니다.</p>`;
  };

  const R = { 'fn-foundations': overview, 'fn-design-token': designToken, 'fn-palette': palette, 'fn-color': color, 'fn-typography': type, 'fn-radius': radius, 'fn-shadow': shadow, 'fn-blur': blur, 'fn-gradient': gradient, 'fn-writing': writing, 'fn-formatting': formatting, 'fn-components': components, 'fn-patterns': patterns, 'fn-states': states, 'fn-component': detail };
  // 카드 미리보기가 칸보다 크면 줄여서 다 보이게(와이즈 components.js fitPreviews 와 같음)
  const fit = () => document.querySelectorAll('[data-pv]').forEach(box => { const x = box.firstElementChild; if (!x) return; x.style.zoom = ''; window.DS_FIT(box, x); }); // S-15 맞춤은 app.js 한 곳
  const mount = () => { if (el && R[page]) { el.innerHTML = R[page](); buildToc(); icons(); if (page === 'fn-components' || page === 'fn-patterns') fit(); if (page === 'fn-component' && window.FN_LIVE_UI && FN_LIVE_UI.fitCells) FN_LIVE_UI.fitCells(); } };
  mount();
  if (page === 'fn-component' && window.FN_LIVE_UI && FN_LIVE_UI.fitCells) {
    window.addEventListener('resize', WRU.debounce ? WRU.debounce(FN_LIVE_UI.fitCells, 150) : FN_LIVE_UI.fitCells);
  }
  if (page === 'fn-components') {
    window.addEventListener('resize', WRU.debounce ? WRU.debounce(fit, 150) : fit);
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-fn-g]'); if (!b) return;
      compGroup = b.dataset.fnG; mount(); const f = document.querySelector(`[data-fn-g="${compGroup}"]`); if (f) f.focus(); // S-22
    });
    window.addEventListener('hashchange', () => {
      if (!/^#sec-/.test(location.hash) || document.getElementById(location.hash.slice(1))) return;
      compGroup = 'all'; compQuery = ''; mount(); window.revealHash && window.revealHash();
    });
  }
  if (page === 'fn-patterns') {
    window.addEventListener('resize', WRU.debounce ? WRU.debounce(fit, 150) : fit);
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-fn-pg]'); if (!b) return;
      patGroup = b.dataset.fnPg; mount(); const f = document.querySelector(`[data-fn-pg="${patGroup}"]`); if (f) f.focus();
    });
    window.addEventListener('hashchange', () => {
      if (!/^#sec-/.test(location.hash) || document.getElementById(location.hash.slice(1))) return;
      patGroup = 'all'; mount(); window.revealHash && window.revealHash();
    });
  }
  if (page === 'fn-color') {
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-fn-c]'); if (!b) return;
      colorGroup = b.dataset.fnC; mount(); const f = document.querySelector(`[data-fn-c="${colorGroup}"]`); if (f) f.focus();
    });
    window.addEventListener('hashchange', () => {
      if (!/^#(g|tok)-/.test(location.hash) || document.getElementById(location.hash.slice(1))) return;
      colorGroup = 'all'; mount(); window.revealHash && window.revealHash();
    });
  }
})();
