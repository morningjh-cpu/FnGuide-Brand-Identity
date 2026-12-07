// Design Token 쪽 — SEED /foundations/design-token 의 짜임(무엇 · 구성 · 예시)을 와이즈리포트 자료로. 예시 값은 모두 tokens.js 에서
(function () {
  const { esc, swatch } = WRU;
  const sem = n => WR.semantic.find(c => c.name === n);
  const cnt = g => WR.base.filter(b => b.group === g).length;
  const arrow = '<i data-lucide="arrow-right" class="h-4 w-4 shrink-0 self-center text-ic-secondary max-md:rotate-90"></i>';

  // 1. 구성 — 실제 값 → Base → Semantic
  const tiers = [
    ['실제 값', 'Raw value', '#594fc8 · 8px 처럼 눈에 보이는 값 그 자체예요. 화면에 바로 쓰지 않아요.', ''],
    ['Base 토큰', 'Base Colors · Corner Radius', `실제 값마다 붙인 이름이에요. 색은 메인 ${cnt('main')} · 뉴트럴 ${cnt('neutral')} · 서브 ${cnt('sub')}, 모서리는 ${WR_RADIUS.length}개로 쓸 수 있는 값을 정해 둬요.`, 'iris-indigo-700 · radius-8'],
    ['Semantic 토큰', 'Semantic Colors', `어디에 · 무엇에 쓰는지 이름에 담은 공통 토큰 ${WR.common.length}개예요. 화면과 부품은 이 토큰을 써요.`, 'bg-brand · tx-error'],
  ];
  const tierHtml = `<div class="mt-6 flex flex-col items-stretch gap-3 md:flex-row">${tiers.map(([ko, en, d, ex], i) => `
    ${i ? arrow : ''}
    <div class="card flex-1 p-5 ${i === 2 ? 'border-bd-brand' : ''}">
      <p class="text-[13px] font-semibold text-tx-tertiary">${en}</p>
      <p class="mt-1 font-semibold">${ko}</p>
      <p class="mt-2 text-[15px] text-tx-secondary">${d}</p>
      ${ex ? `<p class="mt-3 flex flex-wrap gap-x-2 font-mono text-[14px] text-tx-brand">${ex.split(' · ').map(x => `<span class="whitespace-nowrap">${x}</span>`).join('')}</p>` : ''}
    </div>`).join('')}</div>`;

  // 2. 예시 — 색: 의미 토큰 → 기초 토큰 → 값 (라이트 · 다크)
  const row = n => {
    const c = sem(n); if (!c) return '';
    const side = (m, label) => `<div class="flex items-center gap-2">${swatch(c[m].hex, 'h-6 w-6', `${n} ${label} ${c[m].hex}`)}
      <span class="text-[14px]"><span class="text-tx-tertiary">${label}</span> <span class="font-mono">${esc(c[m].base || '-')}</span> <span class="tabular-nums text-tx-tertiary">${esc(c[m].hex)}</span></span></div>`;
    return `<tr class="border-t border-bd-light align-top">
      <td class="py-3 pr-4"><button class="token" data-copy="${esc(n)}" aria-label="${esc(n)} 복사">${esc(n)}</button></td>
      <td class="py-3"><div class="flex flex-col gap-2 sm:flex-row sm:gap-6">${side('light', '라이트')}${side('dark', '다크')}</div></td></tr>`;
  };
  const colorEx = `<div class="mt-4 overflow-x-auto"><table class="w-full text-left text-[15px]">
    <thead><tr class="text-[13px] text-tx-tertiary"><th class="pb-2 pr-4 font-semibold">Semantic 토큰</th><th class="pb-2 font-semibold">가리키는 Base 토큰 · 값</th></tr></thead>
    <tbody>${['bg-brand', 'tx-brand', 'tx-error'].map(row).join('')}</tbody></table></div>`;
  const r8 = WR_RADIUS.find(r => r[0] === 'radius-8');
  const radiusEx = r8 ? `<div class="mt-4 flex items-center gap-4">
    <span class="grid h-16 w-16 place-items-center rounded-lg bg-bg-area"><span class="h-10 w-10 border-2 border-bd-brand bg-bg-primary" style="border-radius:${r8[1]}px"></span></span>
    <p class="text-[15px] text-tx-secondary"><button class="token" data-copy="radius-8">radius-8</button> = ${r8[1]}px. 모서리는 Base 토큰을 바로 써요(라이트 · 다크 값이 같아요).</p></div>` : '';

  const bb = sem('bg-brand');
  document.getElementById('token').innerHTML = `
    <h2 id="what" class="h2">디자인 토큰이 무엇인가요?</h2>
    <p class="desc">디자인에서 정한 것에 이름을 붙여 저장해 둔 값이에요. "주된 버튼 바탕은 브랜드 색"이라는 결정을 <span class="font-mono text-[14px]">bg-btn-fill-primary</span> 라는 이름에 담아, 디자이너와 개발자가 같은 말로 이야기할 수 있게 해요. 색 · 모서리처럼 디자인 뜻이 있는 값은 모두 토큰이 될 수 있어요.</p>

    <h2 id="structure" class="h2">와이즈리포트 토큰의 구성</h2>
    <p class="desc">세 단계로 이어져요. 화면은 맨 오른쪽 Semantic 토큰만 쓰고, 값을 바꿀 땐 Base 토큰 쪽만 고치면 돼요.</p>
    ${tierHtml}

    <h2 id="example" class="h2">토큰 예시</h2>
    <h3 class="mt-8 font-semibold">색</h3>
    <p class="desc">같은 브랜드 색이라도 바탕은 <span class="font-mono text-[14px]">bg-brand</span>, 글자는 <span class="font-mono text-[14px]">tx-brand</span> 로 나눠 써요. 그래서 다크 모드에서 둘이 서로 다른 단계로 바뀔 수 있어요.</p>
    ${colorEx}
    <h3 class="mt-10 font-semibold">모서리</h3>
    ${radiusEx}

    <h2 id="mode" class="h2">라이트 · 다크</h2>
    <p class="desc">Semantic 토큰 하나에 라이트 · 다크 두 값이 들어 있어요. 예를 들어 <span class="font-mono text-[14px]">bg-brand</span> 는 라이트에서 <span class="font-mono text-[14px]">${esc(bb ? bb.light.base : '')}</span>, 다크에서 <span class="font-mono text-[14px]">${esc(bb ? bb.dark.base : '')}</span> 를 가리켜요. 화면은 이름만 쓰니, 모드를 바꾸면 값이 저절로 바뀌어요. 오른쪽 위 해 · 달 버튼으로 이 사이트에서 바로 볼 수 있어요.</p>

    <h2 id="figma" class="h2">피그마와 이름</h2>
    <ul class="mt-4 space-y-2 text-[16px] text-tx-secondary">
      <li>· 색은 피그마 토큰 묶음 <span class="font-mono text-[14px]">wisereport</span> 에 라이트 · 다크 두 모드로 들어 있어요. Base 는 <span class="font-mono text-[14px]">base/…</span>, Semantic 은 <span class="font-mono text-[14px]">semantic/…</span> 폴더예요.</li>
      <li>· 모서리는 토큰 묶음 <span class="font-mono text-[14px]">wisereport-size</span> 에 있어요.</li>
      <li>· 이름은 <b class="text-tx-primary">부위 - 대상 - 변형 - 상태</b> 순서예요. 자세한 읽는 법은 <a class="text-tx-brand underline underline-offset-4" href="wisereport.html#rule">소개 쪽</a>에 있어요.</li>
    </ul>`;
  buildToc(); icons();
})();
