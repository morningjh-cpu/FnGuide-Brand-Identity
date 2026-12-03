// 모서리 · 그림자 · 그라데이션 쪽
(function () {
  const { esc } = WRU;
  const shadowCss = layers => layers.map(l => `${l[0] === 'inner' ? 'inset ' : ''}${l[1]}px ${l[2]}px ${l[3]}px ${l[4]}px rgba(${l[5]})`).join(', ');

  const radius = WR_RADIUS.map(([name, v]) => `
    <div class="min-w-0" id="s-${WRU.slug(name)}">
      <button class="group block w-full text-left" data-copy="${esc(name)}" aria-label="${esc(name)} 복사, ${v}px">
        <span class="grid aspect-square w-full place-items-center rounded-lg bg-bg-area">
          <span class="h-3/5 w-3/5 border-2 border-bd-brand bg-bg-primary" style="border-radius:${Math.min(v, 999)}px"></span>
        </span>
        <span class="mt-2 block truncate font-mono text-[14px] font-semibold group-hover:underline underline-offset-4">${esc(name)}</span>
      </button>
      <p class="text-[13px] tabular-nums text-tx-tertiary">${v === 999 ? '999px · 둥글게' : v + 'px'}</p>
    </div>`).join('');

  const shadows = WR_SHADOWS.map(([name, use, layers]) => `
    <div class="min-w-0" id="s-${WRU.slug(name)}">
      <div class="grid h-32 place-items-center rounded-xl p-6" style="background:#f2f2f3">${/* gray-100 고정: 그림자는 라이트 화면 값이라 다크에서도 밝은 판에 보여 줌 */ ''}
        <div class="h-full w-full rounded-lg" style="background:#ffffff; box-shadow:${shadowCss(layers)}"></div>
      </div>
      <button class="token mt-3" data-copy="${esc(name)}" aria-label="${esc(name)} 복사">${esc(name)}</button>
      <p class="mt-1 text-[13px] text-tx-secondary">${esc(use)}</p>
      ${layers.map(l => `<p class="text-[13px] tabular-nums text-tx-tertiary">x ${l[1]} y ${l[2]} · 흐림 ${l[3]} · 퍼짐 ${l[4]} · rgba(${l[5]})</p>`).join('')}
    </div>`).join('');

  // 흐림: 배경 흐림은 뒤 내용 위에 유리판을 반쯤 겹치고, 레이어 흐림은 흰 판 자체를 흐려 뒤를 가림
  const dots = [['iris-indigo-700', 'left:8%;top:18%'], ['fn-red-400', 'left:38%;top:42%'], ['emerald-500', 'left:66%;top:12%']].map(([c, pos]) => { const b = WR.base.find(x => x.name === c); return b ? `<span class="absolute h-16 w-16 rounded-full" style="${pos};background:${b.light.hex}"></span>` : ''; }).join('');
  const blurs = (window.WR_BLURS || []).map(([name, use, kind, r]) => `
    <div class="min-w-0" id="s-${WRU.slug(name)}">
      <div class="relative h-32 overflow-hidden rounded-xl bg-bg-area" aria-hidden="true">${dots}
        ${kind === 'layer'
          ? `<div class="absolute inset-y-4 right-4 w-1/2 rounded-lg" style="background:#ffffff; filter:blur(${Math.min(r, 24)}px)"></div>`
          : `<div class="absolute inset-y-0 right-0 w-1/2 border-l border-white/40" style="backdrop-filter:blur(${r}px); -webkit-backdrop-filter:blur(${r}px)"></div>`}
      </div>
      <button class="token mt-3" data-copy="${esc(name)}" aria-label="${esc(name)} 복사">${esc(name)}</button>
      <p class="mt-1 text-[13px] text-tx-secondary">${esc(use)}</p>
      <p class="text-[13px] tabular-nums text-tx-tertiary">${kind === 'layer' ? '레이어 흐림' : '배경 흐림'} ${r}${kind === 'layer' && r > 24 ? ' · 견본은 줄여 보여 드려요' : ''}</p>
    </div>`).join('');

  const grads = WR_GRADIENTS.map(([name, use, css, img]) => `
    <div class="min-w-0" id="s-${WRU.slug(name)}">
      ${img ? `<div class="flex h-24 items-center rounded-xl border border-bd-light bg-bg-area p-2"><img src="${img}" alt="${esc(name)} 견본" class="h-auto w-full" loading="lazy"></div>`
        : `<div class="h-24 rounded-xl border border-bd-light" style="background:${css}, #ffffff"></div>`}${/* 흰 바탕 고정: 투명이 섞인 값이 있고 다크 값이 따로 없음 */ ''}
      <button class="token mt-3" data-copy="${esc(name)}" aria-label="${esc(name)} 복사">${esc(name)}</button>
      <p class="mt-1 text-[13px] text-tx-secondary">${esc(use)}</p>
      <p class="break-all text-[13px] text-tx-tertiary">${img ? '피그마 색 스타일 6겹 · 그림 파일로 쓰기 권장' : esc(css.replace(/^linear-gradient\(|\)$/g, ''))}</p>
    </div>`).join('');

  // 모서리 · 그림자 · 그라데이션은 쪽이 따로라(radius · shadow · gradient.html) 지금 쪽 것만 그림
  const SECTIONS = {
    radius: `
    <h2 id="radius" class="h2" data-toc="모서리">모서리 <span class="h2-count">${WR_RADIUS.length}</span></h2>
    <p class="desc">0 · 2 · 4 · 6 · 8 · 10 · 12 · 16 · 20 · 24 와 끝까지 둥근 full 이 있어요. 견본을 누르면 이름이 복사돼요.</p>
    <div class="mt-6 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 md:grid-cols-6">${radius}</div>`,
    shadow: `
    <h2 id="shadow" class="h2" data-toc="그림자">그림자 <span class="h2-count">${WR_SHADOWS.length}</span></h2>
    <p class="desc">크기 순 <span class="font-mono text-[14px]">shadow-xs ~ xl</span> 다섯 단계와, 정해진 부품에만 쓰는 그림자가 있어요. 피그마에서는 효과 스타일 <span class="font-mono text-[14px]">shadow/</span> 폴더에 있어요. 다크 값이 따로 없어 다크 모드에서도 밝은 판에 보여 드려요.</p>
    <div class="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">${shadows}</div>
`,
    blur: `
    <h2 id="blur" class="h2" data-toc="흐림">흐림 <span class="h2-count">${WR_BLURS.length}</span></h2>
    <p class="desc"><b class="text-tx-primary">배경 흐림</b>은 뒤에 있는 내용을 유리처럼 흐리게 보이게 하고, <b class="text-tx-primary">레이어 흐림</b>은 그 레이어 자체를 흐려요. 피그마에서는 효과 스타일 <span class="font-mono text-[14px]">blur/</span> 폴더에 있어요. 오른쪽 반이 흐림을 준 모습이에요.</p>
    <div class="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">${blurs}</div>`,
    gradient: `
    <h2 id="gradient" class="h2" data-toc="그라데이션">그라데이션 <span class="h2-count">${WR_GRADIENTS.length}</span></h2>
    <p class="desc">차트 영역 · 띠 배너 · 게이지에 쓰는 색 스타일이에요. 피그마에서는 <span class="font-mono text-[14px]">gradient/</span> 폴더에 있어요. 다크 모드 값이 따로 없어 흰 바탕에 보여 드려요.</p>
    <div class="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">${grads}</div>`,
  };
  document.getElementById('shape').innerHTML = SECTIONS[document.body.dataset.page] || '';
  buildToc(); icons();
})();
