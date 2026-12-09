// Foundations 개요 쪽 — SEED /foundations 처럼 항목 카드 격자. 견본은 모두 자료(tokens.js · writing.js)에서 그림
(function () {
  const { esc } = WRU;
  const step = n => +(String(n).match(/(\d+)$/) || [0, 0])[1];
  const shadowCss = s => s[2].map(l => `${l[0] === 'inner' ? 'inset ' : ''}${l[1]}px ${l[2]}px ${l[3]}px ${l[4]}px rgba(${l[5]})`).join(', ');

  // 견본들
  const iris = WR.base.filter(b => b.group === 'main' && b.name.startsWith('iris-indigo')).filter(b => step(b.name) >= 100 && step(b.name) % 100 === 0).sort((a, b) => step(a.name) - step(b.name)); // 12-03 사용자: 기본 10단계(100~1000)만, 50 · 150 · 250 · 350 뺌
  const basePv = `<div class="flex h-12 w-full overflow-hidden rounded-lg">${iris.map(b => `<span class="flex-1" style="background:#${b.light.hex.replace('#', '')}"></span>`).join('')}</div>`;
  const semPv = `<div class="flex w-full flex-col gap-2">
      <span class="flex h-9 items-center rounded-md border border-bd-default bg-bg-primary px-3 text-[14px] text-tx-tertiary">bd-default · tx-tertiary</span>
      <span class="flex h-9 items-center justify-center rounded-md bg-bg-brand text-[14px] font-semibold text-white">bg-brand</span></div>`;
  const typoPv = `<div class="wr-font flex items-end gap-3 text-tx-primary"><span class="text-[48px] font-bold leading-none">Aa</span><span class="text-[24px] font-semibold leading-none">가나</span><span class="text-[15px] leading-none text-tx-secondary">Wanted Sans</span></div>`;
  const radPick = WR_RADIUS.filter(([, v]) => [2, 8, 16, 999].includes(v));
  const radPv = `<div class="flex gap-3">${radPick.map(([n, v]) => `<span class="h-12 w-12 border-2 border-bd-brand bg-bg-primary" style="border-radius:${Math.min(v, 999)}px" title="${esc(n)}"></span>`).join('')}</div>`;
  const sh = WR_SHADOWS.find(s => s[0] === 'shadow-md') || WR_SHADOWS[0];
  const shPv = sh ? `<div class="grid h-full w-full place-items-center rounded-lg" style="background:#f2f2f3"><span class="h-14 w-28 rounded-lg" style="background:#ffffff; box-shadow:${shadowCss(sh)}"></span></div>` : '';
  const gr = WR_GRADIENTS.find(g => g[0] === 'gradient-gage') || WR_GRADIENTS[0];
  const grPv = gr ? `<div class="h-12 w-full rounded-lg" style="background:${gr[2]}"></div>` : '';
  const pr = (window.WR_WRITING && WR_WRITING.principles) || [];
  const wrPv = `<div class="flex flex-wrap gap-2">${pr.map(p => `<span class="rounded-full bg-bg-primary px-3 py-1 text-[14px] font-semibold text-tx-brand">${esc(p[1])}</span>`).join('')}</div>`;

  const bb = WR.semantic.find(c => c.name === 'bg-brand');
  const tokPv = `<div class="flex flex-wrap items-center justify-center gap-2 font-mono text-[14px]">
      <span class="rounded-md bg-bg-primary px-2 py-1 text-tx-tertiary">${esc(bb ? bb.light.hex : '')}</span><span class="text-tx-tertiary">→</span>
      <span class="rounded-md bg-bg-primary px-2 py-1 text-tx-secondary">${esc(bb ? bb.light.base : '')}</span><span class="text-tx-tertiary">→</span>
      <span class="rounded-md bg-bg-primary px-2 py-1 font-semibold text-tx-brand">bg-brand</span></div>`;
  const blPv = `<div class="relative h-20 w-48 overflow-hidden rounded-lg bg-bg-primary">${['iris-indigo-700', 'fn-red-400'].map((c, i) => { const b = WR.base.find(x => x.name === c); return b ? `<span class="absolute h-12 w-12 rounded-full" style="left:${10 + i * 30}%;top:${15 + i * 20}%;background:${b.light.hex}"></span>` : ''; }).join('')}<span class="absolute inset-y-0 right-0 w-1/2" style="backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)"></span></div>`;
  const inc = WR.semantic.find(c => c.name === 'tx-increase') || { light: {}, dark: {} };
  const fmtPv = `<style>.fmt-neg{color:${inc.light.hex}}:root[data-theme="dark"] .fmt-neg{color:${inc.dark.hex}}</style><div class="flex flex-col items-end gap-1 font-mono text-[14px] font-semibold tabular-nums"><span>1,452,000원</span><span class="fmt-neg">-939.50</span><span class="text-tx-tertiary">-</span></div>`;
  // Naming Convention 견본: 이름을 부위 · 컴포넌트 · 역할 · 상태 조각으로 (12-09, plan/phase-9/04)
  const nmPv = `<div class="flex flex-wrap items-start justify-center gap-1 font-mono text-[14px] font-semibold">${[['bg', '부위'], ['btn', '컴포넌트'], ['primary', '역할'], ['hover', '상태']].map(([t, k], i) => `${i ? '<span class="py-1 text-tx-tertiary">-</span>' : ''}<span class="flex flex-col items-center gap-1"><span class="rounded-md bg-bg-primary px-2 py-1 ${i === 3 ? 'text-tx-brand' : 'text-tx-primary'}">${t}</span><span class="font-sans text-[12px] font-medium text-tx-tertiary">${k}</span></span>`).join('')}</div>`;
  const ITEMS = [
    ['design-token.html', 'Design Tokens', '디자인 토큰', '3단계', '실제 값이 Base를 거쳐 Semantic 토큰이 되기까지, 짜임과 읽는 법을 정리했어요.', tokPv],
    ['palette.html', 'Base Colors', '기초 색', `${WR.base.length}개`, '의미 색이 가져다 쓰는 뿌리 색이에요. 메인 · 뉴트럴 · 서브 세 묶음이 있어요.', basePv],
    ['color.html', 'Semantic Colors', '의미 색', `${WR.common.length}개`, '화면에서 실제로 고르는 색이에요. 쓰임으로 이름이 붙어 있어서 다크 모드도 저절로 맞아요.', semPv],
    ['typography.html', 'Typography', '글자', `${WR.text.length}개`, 'Wanted Sans 한 가지로 만든 제목 · 본문 · 표 글자 스타일이에요.', typoPv],
    ['radius.html', 'Corner Radius', '모서리', `${WR_RADIUS.length}개`, '카드와 버튼, 입력칸의 모서리를 얼마나 둥글게 할지 정해 둔 값이에요.', radPv],
    ['shadow.html', 'Shadows', '그림자', `${WR_SHADOWS.length}개`, '카드나 팝업을 살짝 띄우는 그림자예요. xs부터 xl까지 다섯 단계가 있어요.', shPv],
    ['blur.html', 'Blur', '흐림', `${(window.WR_BLURS || []).length}개`, '뒤를 유리처럼 흐리게 하거나, 로그인 전 내용을 가릴 때 써요.', blPv],
    ['gradient.html', 'Gradients', '그라데이션', `${WR_GRADIENTS.length}개`, '차트의 오름 · 내림 영역과 배너, 게이지에 쓰는 그라데이션이에요.', grPv],
    ['writing.html', 'UX Writing', '글쓰기', `원칙 ${pr.length}개`, '버튼과 안내, 오류 문구를 한 사람이 쓴 것처럼 맞추는 말투 규칙이에요.', wrPv],
    ['naming.html', 'Naming Convention', '이름 규칙', '새 서비스용', '새로 만드는 서비스에서 토큰 · 스타일 · 컴포넌트에 이름을 붙이는 순서와 낱말이에요.', nmPv],
    ['formatting.html', 'Data Formatting', '숫자 표기', `규칙 ${((window.WR_WRITING && WR_WRITING.format) || []).length}개`, '금액 · 비율 · 날짜를 화면마다 같은 꼴로 — 정렬 · 단위 · 부호와 색 · 없는 값.', fmtPv],
  ];

  document.getElementById('foundations').innerHTML = `
    <div class="grid gap-4 sm:grid-cols-2">${ITEMS.map(([href, en, ko, cnt, desc, pv]) => `
      <a href="${href}" class="card group flex flex-col overflow-hidden">
        <div class="flex h-36 items-center justify-center border-b border-bd-light bg-bg-area p-6" aria-hidden="true">${pv}</div>
        <div class="p-5">
          <p class="flex items-baseline gap-2"><span class="font-semibold group-hover:text-tx-brand">${en}</span><span class="text-[14px] text-tx-tertiary">${ko} · <span class="tabular-nums">${cnt}</span></span></p>
          <p class="mt-1 text-[15px] text-tx-secondary">${desc}</p>
        </div>
      </a>`).join('')}
    </div>`;
  buildToc(); icons();
})();
