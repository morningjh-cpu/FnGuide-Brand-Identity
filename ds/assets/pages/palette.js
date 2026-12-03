// 기초 색 쪽 — 메인 · 뉴트럴 · 서브, 의미 색 연결 수로 핵심 표시
(function () {
  const { esc } = WRU;
  // 핵심 = 의미 색이 10개 이상 연결된 단계, 또는 색 계열에서 가장 많이 쓰는 단계 (메인·뉴트럴)
  const CORE_MIN = 10;

  // 기초 색마다 연결된 의미 색
  const uses = {};
  for (const c of WR.semantic) for (const b of new Set([c.light.base, c.dark.base])) if (b) (uses[b] = uses[b] || []).push(c.name);
  const n = name => (uses[name] || []).length;
  const step = name => { const m = name.match(/-(\d+)$/); return m ? +m[1] : -1; };
  const family = name => name.replace(/-\d+$/, '');
  const byStep = (a, b) => step(a.name) - step(b.name);
  const topOfFamily = new Set();
  { const best = {}; for (const b of WR.base) if (b.group !== 'sub' && !b.name.includes('alpha')) { const f = family(b.name); if (!best[f] || n(b.name) > n(best[f])) best[f] = b.name; }
    const size = {}; for (const b of WR.base) size[family(b.name)] = (size[family(b.name)] || 0) + 1;
    Object.entries(best).forEach(([f, x]) => size[f] > 1 && n(x) && topOfFamily.add(x)); }

  function chip(b, opts = {}) {
    const k = n(b.name), core = opts.core ?? (k >= CORE_MIN || topOfFamily.has(b.name));
    const alpha = b.light.hex.length > 7;
    const examples = (uses[b.name] || []).slice(0, 3).join(', ');
    return `<div class="min-w-0" ${opts.rep ? '' : `id="c-${WRU.slug(b.name)}"`}>
      <button class="group block w-full text-left" data-copy="${esc(b.name)}" aria-label="${esc(b.name)} 복사, 라이트 ${b.light.hex}, 다크 ${b.dark.hex}">
        <span class="swatch flex h-16 w-full flex-col ${alpha ? 'checker' : ''}">
          <span class="!static block flex-1" style="background:${b.light.hex}"></span>
          <span class="!static block h-5" style="background:${b.dark.hex}"></span>
        </span>
        <span class="mt-2 flex items-center gap-1">
          <span class="truncate font-mono text-[14px] font-semibold group-hover:underline underline-offset-4">${esc(opts.label || b.name)}</span>
          ${core ? '<span class="pill-pass shrink-0">핵심</span>' : ''}
        </span>
      </button>
      <p class="mt-0.5 text-[12px] leading-[1.5] text-tx-tertiary tabular-nums">L <button class="hex" data-copy="${b.light.hex}" aria-label="라이트 값 ${b.light.hex} 복사">${b.light.hex}</button><br>D <button class="hex" data-copy="${b.dark.hex}" aria-label="다크 값 ${b.dark.hex} 복사">${b.dark.hex}</button></p>
      <p class="mt-0.5 text-[12px] leading-[1.5] ${k ? 'text-tx-secondary' : 'text-tx-tertiary'}" ${examples ? `title="${esc(examples)}${k > 3 ? ' …' : ''}"` : ''}>${k ? `의미 색 ${k}개` : '연결 없음'}</p>
    </div>`;
  }
  const grid = (items, cols = 'grid-cols-3 sm:grid-cols-5') => `<div class="mt-4 grid ${cols} gap-x-3 gap-y-5">${items}</div>`;
  const legend = `<p class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-tx-tertiary">
    <span class="inline-flex items-center gap-1.5"><span class="inline-block h-3 w-5 rounded-sm border border-bd-light bg-white"></span>위 = 라이트</span>
    <span class="inline-flex items-center gap-1.5"><span class="inline-block h-3 w-5 rounded-sm border border-bd-default" style="background:#141414"></span>아래 띠 = 다크</span>
    <span>견본을 누르면 이름, 값을 누르면 값이 복사돼요</span></p>`;

  const main = WR.base.filter(b => b.group === 'main');
  const neutral = WR.base.filter(b => b.group === 'neutral');
  const sub = WR.base.filter(b => b.group === 'sub');
  const iris = main.filter(b => b.name.startsWith('iris-indigo')).sort(byStep);
  const gray = neutral.filter(b => /^gray-\d+$/.test(b.name)).sort(byStep);
  const grayExtra = neutral.filter(b => ['gray-light', 'white'].includes(b.name));
  const alphas = neutral.filter(b => b.name.includes('alpha'));

  // 서브: 색 계열마다 가장 많이 쓰는 단계 하나를 대표로
  const fams = {};
  for (const b of sub) (fams[family(b.name)] = fams[family(b.name)] || []).push(b);
  const famList = Object.entries(fams).map(([f, list]) => ({ f, list: list.sort(byStep), rep: [...list].sort((a, b) => n(b.name) - n(a.name) || step(b.name) - step(a.name))[0], total: list.reduce((s, b) => s + n(b.name), 0) }))
    .sort((a, b) => b.total - a.total);

  // 개요(SEED /foundations/color 의 '역할 색 · 팔레트 색' 설명을 와이즈리포트 자료로) — 단계 예시는 iris-indigo 50 · 500 · 1000
  const ex = ['iris-indigo-50', 'iris-indigo-500', 'iris-indigo-1000'].map(nm => WR.base.find(b => b.name === nm)).filter(Boolean);
  const exRow = m => `<div class="flex gap-1">${ex.map(b => `<span class="flex-1"><span class="block h-8 rounded-md border border-bd-light" style="background:${b[m].hex}"></span><span class="mt-1 block text-center font-mono text-[13px] text-tx-tertiary">${step(b.name)}</span></span>`).join('')}</div>`;
  const overview = `
    <h2 id="overview" class="h2" data-toc="기초 색이란">기초 색이란 <span class="h2-count">${WR.base.length}</span></h2>
    <p class="desc">와이즈리포트 색은 <b class="text-tx-primary">의미 색</b>과 <b class="text-tx-primary">기초 색</b> 두 가지예요. 의미 색은 쓰임(바탕 · 글자 · 테두리 …)을 이름에 담고, 그 값은 모두 이 쪽의 기초 색에서 가져와요.</p>
    <div class="mt-6 grid gap-4 md:grid-cols-3">
      <div class="card p-5"><p class="font-semibold">화면엔 의미 색 먼저</p><p class="mt-2 text-[15px] text-tx-secondary">의미 색 ${WR.semantic.length}개로 대부분을 나타낼 수 있어요. 기초 색은 의미 색으로 나타낼 수 없는 드문 경우에만 바로 써요.</p></div>
      <div class="card p-5"><p class="font-semibold">의미로 바꾸기 쉬워요</p><p class="mt-2 text-[15px] text-tx-secondary">값이 같아도 뜻이 다르면 의미 색이 따로 있어요. 그래서 오류 글자만, 브랜드 바탕만 골라 바꿀 수 있어요.</p></div>
      <div class="card p-5"><p class="font-semibold">단계마다 다크 값</p><p class="mt-2 text-[15px] text-tx-secondary">기초 색은 단계마다 라이트 · 다크 값이 따로 있어서, 의미 색이 모드에 맞춰 저절로 바뀌어요.</p></div>
    </div>
    <h3 class="mt-10 font-semibold">단계 번호 읽는 법</h3>
    <p class="desc">이름 끝 숫자가 단계예요. 라이트에서는 숫자가 클수록 진하고, 다크에서는 거꾸로 숫자가 클수록 밝아져요. 그래서 같은 이름이 두 모드에서 비슷한 대비를 지켜요.</p>
    <div class="mt-4 grid max-w-md grid-cols-2 gap-6 text-[13px]">
      <div><p class="mb-2 font-semibold text-tx-secondary">라이트</p>${exRow('light')}</div>
      <div><p class="mb-2 font-semibold text-tx-secondary">다크</p>${exRow('dark')}</div>
    </div>`;

  // 토큰 표(SEED 'Tokens' 표처럼 이름 · 값) — 묶음 순서 메인 · 뉴트럴 · 서브
  const GK = { main: '메인', neutral: '뉴트럴', sub: '서브' };
  const tokRows = ['main', 'neutral', 'sub'].flatMap(g => WR.base.filter(b => b.group === g).sort((a, b) => family(a.name).localeCompare(family(b.name)) || byStep(a, b)))
    .map(b => `<tr class="border-t border-bd-light">
      <td class="py-2 pr-4"><button class="token" data-copy="${esc(b.name)}" aria-label="${esc(b.name)} 복사">${esc(b.name)}</button></td>
      <td class="py-2 pr-4 text-tx-tertiary">${GK[b.group] || ''}</td>
      ${['light', 'dark'].map(m => `<td class="py-2 pr-4"><span class="inline-flex items-center gap-2">${WRU.swatch(b[m].hex, 'h-4 w-4', `${b.name} ${m === 'light' ? '라이트' : '다크'} ${b[m].hex}`)}<button class="hex font-mono text-[14px]" data-copy="${b[m].hex}" aria-label="${m === 'light' ? '라이트' : '다크'} 값 ${b[m].hex} 복사">${b[m].hex}</button></span></td>`).join('')}
      <td class="py-2 text-right tabular-nums ${n(b.name) ? 'text-tx-secondary' : 'text-tx-tertiary'}">${n(b.name)}</td></tr>`).join('');
  const tokens = `
    <h2 id="tokens" class="h2" data-toc="토큰 표">토큰 표 <span class="h2-count">${WR.base.length}</span></h2>
    <p class="desc">모든 기초 색의 이름과 라이트 · 다크 값이에요. 피그마에서는 <span class="font-mono text-[14px]">base/main · neutral · sub/이름</span> 으로 들어 있어요. 마지막 칸은 이 색을 쓰는 의미 색 개수예요.</p>
    <details class="mt-6 rounded-xl border border-bd-light p-4">
      <summary class="cursor-pointer select-none text-[15px] font-semibold">표 펼치기 (${WR.base.length}개)</summary>
      <div class="mt-4 overflow-x-auto"><table class="w-full min-w-[560px] text-left text-[14px]">
        <thead><tr class="text-[13px] text-tx-tertiary"><th class="pb-2 pr-4 font-semibold">이름</th><th class="pb-2 pr-4 font-semibold">묶음</th><th class="pb-2 pr-4 font-semibold">라이트</th><th class="pb-2 pr-4 font-semibold">다크</th><th class="pb-2 text-right font-semibold">의미 색</th></tr></thead>
        <tbody>${tokRows}</tbody></table></div>
    </details>`;

  document.getElementById('palette').innerHTML = overview + `
    <h2 id="main-color" class="h2" data-toc="메인">메인 <span class="h2-count">${main.length}</span></h2>
    <p class="desc">브랜드 색이에요. <b class="text-tx-primary">iris-indigo</b> 14단계가 버튼 · 선택 · 링크 같은 강조에 쓰여요.</p>
    ${legend}
    <h3 class="mt-8 font-semibold">iris-indigo <span class="text-[14px] font-medium text-tx-tertiary">14단계</span></h3>
    ${grid(iris.map(b => chip(b, { label: String(step(b.name)) })).join(''))}

    <h2 id="neutral-color" class="h2" data-toc="뉴트럴">뉴트럴 <span class="h2-count">${neutral.length}</span></h2>
    <p class="desc">글자 · 바탕 · 테두리의 대부분을 만드는 회색이에요. 메인 색과 같은 번호를 쓰는 15단계와, 옆 메뉴 바탕 전용 <span class="font-mono text-[14px]">gray-light</span> 가 있어요.</p>
    ${grid(gray.map(b => chip(b, { label: String(step(b.name)) })).join(''), 'grid-cols-3 sm:grid-cols-5')}
    <h3 class="mt-10 font-semibold">그 밖의 회색</h3>
    ${grid(grayExtra.map(b => chip(b)).join(''), 'grid-cols-3 sm:grid-cols-5')}
    <details class="mt-8 rounded-xl border border-bd-light p-4">
      <summary class="cursor-pointer select-none text-[15px] font-semibold">투명 색 ${alphas.length}개 보기</summary>
      ${grid(alphas.map(b => chip(b)).join(''), 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5')}
    </details>

    <h2 id="sub-color" class="h2" data-toc="서브">서브 <span class="h2-count">${sub.length}</span></h2>
    <p class="desc">상태 · 차트 · 태그에 쓰는 보조 색이에요. 계열이 ${famList.length}가지라, 계열마다 <b class="text-tx-primary">가장 많이 쓰는 단계 하나</b>만 먼저 보여 드려요.</p>
    ${grid(famList.map(x => chip(x.rep, { core: false, label: x.rep.name, rep: true })).join(''), 'grid-cols-2 sm:grid-cols-4 md:grid-cols-5')}
    <details class="mt-8 rounded-xl border border-bd-light p-4">
      <summary class="cursor-pointer select-none text-[15px] font-semibold">모든 단계 보기 (${sub.length}개)</summary>
      ${famList.map(x => `<h3 class="mt-6 text-[15px] font-semibold">${esc(x.f)} <span class="font-medium text-tx-tertiary">${x.list.length}단계</span></h3>
        ${grid(x.list.map(b => chip(b, { core: false, label: String(step(b.name)) })).join(''))}`).join('')}
    </details>` + tokens;
  buildToc(); icons();
})();
