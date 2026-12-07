// 12-07 사용자: DS 첫 화면 ↔ 와이즈리포트 · FnGuide.com 쪽으로 넘어갈 때 머리 바뀜 — 견본 out/header-motion/preview.html 2번 「같은 것은 이어 움직이기」.
// 누를 때 지금 머리의 칸(글자 · 위치 · 크기 · 글꼴)을 이 창의 sessionStorage("dsHdr")에 적고, 도착한 쪽이:
//   · 두 머리에 다 있는 칸(Design System 글자, 누른 메뉴, FnGuide Brand Identity 링크)은 옛 자리 · 옛 크기에서 제자리로 옮겨 감(1.1초)
//   · 옛 머리에만 있던 칸(FnGuide 로고, 나머지 메뉴)은 옛 자리에 잠깐 그려 두었다가 흐려지며 사라짐
//   · 새 머리에만 있는 칸(파운데이션 · 컴포넌트 …, 찾기 칸)은 흐려졌다 또렷하게 나타남(0.77초, 차례로)
// 쓰는 곳: index.html(첫 화면), assets/app.js(나머지 쪽). 칸 목록은 각자 parts() 로 넘김: [{ key, el, img? }]
(function () {
  var KEY = 'dsHdr', E = 'cubic-bezier(.22,.8,.24,1)', D = 1100, DM = 770, STEP = 63;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function box(el) { var r = el.getBoundingClientRect(); return { l: r.left, t: r.top, w: r.width, h: r.height }; }
  // 글자 칸은 안쪽 여백을 빼고 글자가 실제로 놓인 자리로 잼(첫 화면 메뉴는 안쪽 여백 12px, 나머지 쪽 메뉴는 0 — 글자끼리 맞춰야 안 튐)
  function tbox(el) { var g = document.createRange(); g.selectNodeContents(el); var r = g.getBoundingClientRect(); return r.width ? { l: r.left, t: r.top, w: r.width, h: r.height } : box(el); }
  function where(p) { return p.img ? box(p.el) : tbox(p.el); }
  function shown(p) { return p.el && p.el.getBoundingClientRect().width > 0; }

  // 떠날 때: from = 지금 쪽 이름, to = 가는 쪽 이름
  function save(from, to, parts) {
    try {
      var items = parts.filter(shown).map(function (p) {
        var cs = getComputedStyle(p.el), it = { key: p.key, r: where(p) };
        if (p.slow) it.slow = 1; // 로고 표시(사라질 때 따로 다룸)
        if (p.img) it.src = p.el.currentSrc || p.el.src;
        else { it.text = p.el.textContent.trim(); it.font = cs.font; it.color = cs.color; it.ls = cs.letterSpacing; }
        return it;
      });
      sessionStorage.setItem(KEY, JSON.stringify({ from: from, to: to, items: items }));
    } catch (e) {}
  }

  // 도착했을 때: here = 이 쪽 이름
  function arrive(here, parts) {
    try { go(here, parts); } finally { document.documentElement.classList.remove('hdr-wait'); }
  }
  // 넘어오는 중인지(페이지가 그려지기 전에 머리를 숨겨 두려고 씀 — 끝 모습이 잠깐 보였다 사라지지 않게)
  function pending(here) { try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); return !!s && s.to === here && s.from !== here && !reduce; } catch (e) { return false; } }
  function go(here, parts) {
    var st = null;
    try { st = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch (e) {}
    if (!st || st.to !== here || st.from === here || reduce || !document.body.animate) return;
    var old = {}; st.items.forEach(function (it) { var r = it.r; it.l = r.l; it.t = r.t; it.w = r.w; it.h = r.h; old[it.key] = it; });
    var now = parts.filter(shown), used = {}, k = 0;
    // 12-07 사용자(견본 preview-logo.html D): 옛 머리의 FnGuide 로고가 사라질 때는 로고가 0.6초에 비켜난 뒤 「Design System」 글자가 0.5초 늦게 출발(겹치지 않게)
    var logoGone = st.items.some(function (it) { return it.slow; }) && !now.some(function (p) { return old[p.key] && old[p.key].slow; });
    now.forEach(function (p) {
      var o = old[p.key];
      if (o) { // 같은 칸: 옛 자리 · 옛 크기에서 제자리로
        used[p.key] = 1;
        var n = where(p), s = o.h && n.h ? o.h / n.h : 1;
        if (p.key !== 'word') s = 1; // 크기가 바뀌는 건 로고 글자뿐
        p.el.animate([
          { transform: 'translate(' + (o.l - n.l) + 'px,' + (o.t - n.t) + 'px) scale(' + s + ')', transformOrigin: 'left top' },
          { transform: 'none', transformOrigin: 'left top' }
        ], { duration: D, easing: E, delay: p.key === 'word' && logoGone ? 500 : 0, fill: 'backwards' });
      } else { // 새 칸: 흐려졌다 또렷하게
        p.el.animate([
          { opacity: 0, filter: 'blur(8px)', transform: 'translateX(20px)' },
          { opacity: 1, filter: 'blur(0)', transform: 'none' }
        ], { duration: DM, easing: E, delay: (p.delay || 450) + (k++) * STEP, fill: 'backwards' }); // 옮겨 가는 칸이 거의 지나간 뒤 나타남(겹쳐 보이지 않게)
      }
    });
    // 옛 머리에만 있던 칸: 옛 자리에 그려 두고 흐려지며 사라짐
    var j = 0;
    st.items.forEach(function (o) {
      if (used[o.key]) return;
      var g = document.createElement(o.src ? 'img' : 'span');
      if (o.src) { g.src = o.src; g.alt = ''; } else { g.textContent = o.text; g.style.font = o.font; g.style.color = o.color; g.style.letterSpacing = o.ls; g.style.whiteSpace = 'nowrap'; g.style.lineHeight = o.h + 'px'; }
      g.setAttribute('aria-hidden', 'true');
      g.style.cssText += ';position:fixed;left:' + o.l + 'px;top:' + o.t + 'px;width:' + o.w + 'px;height:' + o.h + 'px;margin:0;z-index:60;pointer-events:none';
      document.body.appendChild(g);
      g.animate([
        { opacity: 1, filter: 'blur(0)', transform: 'none' },
        { opacity: 0, filter: 'blur(8px)', transform: 'translateX(-20px)' }
      ], o.slow ? { duration: 600, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' } : { duration: DM, easing: E, delay: (j++) * STEP, fill: 'forwards' }).onfinish = function () { g.remove(); };
    });
  }
  window.HdrMove = { save: save, arrive: arrive, pending: pending };
})();
