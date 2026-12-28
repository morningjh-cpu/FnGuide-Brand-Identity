# HANDOFF — 이 파일은 clear 전에 항상 최신으로 덮어쓴다 (이 줄 포함)

## 폴더 위치 (2026-12-22 회사 PC 폴더 정리)
- DS 위치가 `~/my-projects/Design-System/WiseReport-DS` 로 바뀌어 `scripts/sync_ds.py` 원본 경로와 CLAUDE.md 안내를 고침(3de8e68). BIM 자체 위치는 그대로.
- 3de8e68 과 12-18 배포 규칙 커밋(a5fcd9d)은 깃허브에만 있음. 12-28 사용자 요청으로 v1.35 와 함께 깃랩 develop 에 올라감.

## 현재 상태
2026-12-28 (회사 PC): **전용서체 v1.35 공개(깃허브)** — out/FnGuideLogotype-v1.35.zip(4개), v1.34 zip 은 out/font-backup/. 사이트 서체·font-data.js, index.html(폰트 업데이트 v1.35 · 5차 크리틱), 공유 문서, DS 웹폰트(?v=1.35) · ds/ 사본. 로고타입은 다시 만들어도 그대로. check_v135.py 닿음 0·겹침 0. 5차 보고서를 Dockerfile·.dockerignore 에 추가. **깃랩 develop 에도 올림**(12-28, develop 새로 만들어짐, 09e8a9f). production MR 은 아직. 이 PC 깃랩 로그인은 토큰 PC-git 으로 저장함. 전후 비교 화면은 파일로 바로 열어도 보이게 폰트를 안에 넣음(preview_v135.py). 기록 plan/phase-2/16

2026-12-18 (회사 PC): **깃랩 배포 규칙 바뀜(서버 담당자)** — production 은 develop 에서 MR. 오늘 master → production MR 은 이미 합쳐짐(a848426). 깃랩의 develop 갈래는 지금 없음 → 처음 한 번 `git push gitlab` 으로 만들어야 함(클로드 실행은 자동 검사에서 멈춰 사용자가 직접). 순서 plan/phase-2/12 맨 위

2026-12-18 (회사 PC): **QuantiWise 서비스 심볼 등록(사용자 디자인)** — data/Symbol/quantiwise/QuantiWise-icon.svg(256, 바탕 #19181F, 흰 Q + 파란 별). build_symbols.py KEEP 에 quantiwise 추가, 필터(그림자) id 를 지우지 않고 서비스 이름을 붙이게 고침 → symbols.js(기존 4개 그대로) ?v=12. **오픈 그래프 배경**: QuantiWise 만 #19181F(app.js OG_BG, ?v=1.34m). 로고 페이지 배경 #2D2D30·Fn 아이콘은 그대로. 심볼 설명 "QuantiWise의 Q와 반짝이는 별"은 클로드가 지음 — 사용자 확인 필요. 첫 화면 아이콘 미리보기 칸(DataGuide·WiseReport·Retamin)에 넣을지는 미정

2026-12-14 (회사 PC): 브랜드 서비스 시안 3개를 깃랩에서 볼 수 있게 `out/brand-renewal/` 에 복사(사용자 A) — fnspectrum · quantiwise · companywise. 원본은 Brand-Service-DS `out/brand-renewal/`(fnspectrum · quantiwise · companywise-draft), 거기서 고치고 다시 복사한다. Dockerfile 에 안 넣어 배포되지 않음(코드로만 보임). 저녁에 원본 dc4c6d8 상태로 다시 맞춤(c91644d, 깃랩·깃허브 push 끝). 다음 할 일 없음.

기준: 2026-12-12 (회사 PC) **QuantiWise B2B 대표상품 → B2C 독립 체계(사용자)**: 로고 #007ACC, 서브컬러(=배경) #2D2D30, 그 위에도 컬러 로고 #007ACC, 흰색 버전 대신 「컬러2」 다운로드(배경 #2D2D30 + 로고 #007ACC, app.js COLOR2 · ZIP 은 color2 폴더). build_logotypes.py(B2C 순서 Retamin·WiseReport·FnAPI·QuantiWise) → logos.js·logos/quantiwise.svg, app.js(B2C_COLORS·컬러 띠·B2C 컬러 목록·안내 문구·배경 조합 표, 대비 4.51), index.html 홈 B2B 설명에서 뺌, 불러오기 logos.js ?v=1.34d · app.js ?v=1.34l. 커밋·push 끝 — 깃허브 12-12, **깃랩은 12-14 회사 PC 에서 올림(a2b9154)**. 다음 할 일 없음

기준: 2026-12-09 (회사 PC IMORNING02) ds/ 사본 갱신(DS e224447 Naming Convention 쪽 추가 → 63c72ba, 이어서 DS 23fdf83 기초 색 50 단위 단계 반영), 깃허브·깃랩 push 끝. 다음 할 일 없음. 그 전: 2026-12-07 (회사 PC IMORNING02). 모두 커밋·push 끝 — 깃허브·깃랩 master cfdd028(이 HANDOFF 커밋 전). 깃허브 페이지 https://morningjh-cpu.github.io/FnGuide-Brand-Identity/ 반영 확인

### 다음 할 일
- **깃랩 production 반영**: 2026-12-18 사용자 요청으로 master → production MR 합쳐짐(a848426, DS 네이밍 컨벤션 포함). 앞으로는 develop → production MR(plan/phase-2/12 맨 위)
  - 반영할 때 회사 사이트에서 확인: /ds/ 열림, 2·3·4차 크리틱 보고서 열림(Dockerfile·.dockerignore 에 새로 넣음, 이 PC 에 docker 가 없어 빌드 시험은 못 함)
- DS 를 고쳐 공개할 때마다: `py scripts/sync_ds.py` → BIM 커밋. DS 일 자체는 DS 대화에서 한다(사용자, 두 곳에서 동시에 고치지 않기)
- 전용서체를 다시 업데이트하면 DS 웹폰트도 같이(CLAUDE.md "폰트가 업데이트되면" ④)

### 2026-12-07 (회사 PC)
- **크리틱 안내 문구 바꿈(사용자)**: 「실제 디자이너의 검수를 대신하지 않습니다」가 AI 의견을 그대로 반영하는 것처럼 읽힘 → 「AI가 관점을 나눠 맡은 참고 의견 … 반영 여부와 수정·최종 검수는 서체 관리자가 했습니다」. index.html 4곳, out/font-critique 보고서 4개(「합니다」), 만드는 도구 crit3_report.py·critique4/report.py. docs/·plan/·index_old.html·content-critique 는 그대로
- **머리 바뀜 움직임(끝, 12-07 오후)**: ① BIM ↔ DS 첫 화면 — 로고 옆 글자 아래→위, 메뉴·전환 링크 녹아 바뀌기(0.77초), 전환 링크 옛 자리→새 자리 미끄러짐, 「서체 다운로드」 단추는 BIM 도착 때 천천히 나타남(BIM app.js hdrArrive · style.css .hs-* · ?v=1.34o/1.34g, sessionStorage "hdrFrom") ② DS 첫 화면 ↔ 와이즈리포트·FnGuide.com — DS 저장소 site/assets/hdr-move.js(같은 칸 이어 움직이기). 견본: BIM out/header-motion/preview.html(6번 결정), DS out/header-motion/preview.html(2번)·preview-logo.html(D). DS 탑 메뉴 WiseReport → FnGuide.com. ds/ 사본 = DS ff363ba
- **WR 아이콘 새로(사용자 디자인)**: data/Symbol/📒 공통 컴포넌트/WR-web-icon.svg·WR-channel-icon.svg 바꿈(그러데이션 은은하게·가운데 맞춤) → build_symbols.py 로 symbols.js, 불러오기 ?v=11
- **ds/ 사본 갱신(2026-12-07)**: DS 원본 f8e2155(새 WR 심볼 → 파비콘 · 로고 그림 · 부품 카드 그림, ?v=20261207a) → BIM 4304cdd, 깃허브·깃랩 push 끝. 깃허브 페이지 반영 확인(b3e564b 빌드, 아이콘 7개 같음). 옛 사본 _trash/2026-12-07-083950-ds
- **ds/ 사본 갱신(2026-12-07 6차)**: DS 원본 273d419(Overview 「색 토큰」 의미 색만). 옛 사본 _trash/2026-12-07-162753-ds
- **ds/ 사본 갱신(2026-12-07 5차)**: DS 원본 7926bf5(의미 색 공통 209개만 · 모서리 radius-0 · 20 뺌, ?v=20261207j/k). 옛 사본 _trash/2026-12-07-161942-ds
- **ds/ 사본 갱신(2026-12-07 4차)**: DS 원본 8cbfa2e(쪽 옮길 때 흔들림 막기 — 스크롤 막대 자리 늘 비워 둠, site.css?v=20261207i). 옛 사본 _trash/2026-12-07-141515-ds
- **ds/ 사본 갱신(2026-12-07 3차)**: DS 원본 0c4235f(banner-side-area 폭 240 → 220 견본 · 설명, ?v=20261207h). 옛 사본 _trash/2026-12-07-140429-ds
- **ds/ 사본 갱신(2026-12-07 2차)**: DS 원본 d6d72d2(Screen States 「불러오는 중」·「준비 중」, FN 규칙 「확인 필요」 근거 줄, FN 「복제본」 출처 줄 뺌, ?v=20261207b). 옛 사본 _trash/2026-12-07-113825-ds
- **쪽 큰 제목 움직임**: DS 첫 화면(FnGuide.com)처럼 단어마다 아래→위로 올라옴(0.9초·단어마다 0.11초). app.js rise() 가 단어를 .rw 로 나눔, style.css 맨 끝
- **서체 견본 칸**: 처음 보일 때 "FnGuide Brand Identity" 타이핑 → 지움 → "Type anything here" 타이핑 후 커서 깜빡(마우스 화면만). 기본 크기 90px. 불러오기 style.css ?v=1.34m, app.js ?v=1.34c
- 이 PC 저장소 설정(2026-12-18 바꿈): 받기는 깃허브(origin). 올리기는 `git push origin`(깃허브 master) + `git push gitlab`(깃랩 develop). pushDefault 지움
- **깃랩은 회사에서만 연결됨**(2026-12-26 사용자 확인). 밖에서는 `git push origin master`(깃허브)만 하고, 깃랩은 회사에서 `git push gitlab`(→ develop) 으로 따로 올린다. 2026-12-26 작업한 PC에도 gitlab 연결과 master:develop 설정을 넣음(올리기는 아직 안 함)
- **전용서체 사용 범위 결정(2026-12-26 사용자)**: 로고·제목 전용. 표·보고서 본문에는 쓰지 않음. 1차 크리틱부터 미정이던 것(plan/phase-2/05)
- **5차 디자인 크리틱 끝(2026-12-26)**: v1.34, 로고·제목 기준, 클로드·코덱스·안티그라비티(오르카). 수정 필요 0·개선 권장 4·유지 4, 로고 19종은 고칠 것 없음. 종합 docs/critique5/30-종합.md. 사용자가 T-01~T-04 모두 반영하기로 함. 숫자 1 받침은 90%로 결정. **v1.35 제작·검사 끝, 12-28 공개**(out/font-update/v1.35/, 전후 비교 out/font-update/v1.35-preview/index.html, 기록 plan/phase-2/16). 기록 plan/phase-2/15

### 오늘 한 일 (2026-12-04)
- **ds/ 사본 갱신(2026-12-06 6차)**: DS 원본 221595c(첫 화면 색 띠 어두운 색부터). 옛 사본 _trash/2026-12-06-201406-ds
- **ds/ 사본 갱신(2026-12-06 5차)**: DS 원본 5fc3a1d(쪽 큰 제목 펼쳐지는 움직임 · 왼쪽 메뉴 스크롤 막대 올렸을 때 색 · ?v=20261206i). 옛 사본 _trash/2026-12-06-201042-ds
- **ds/ 사본 갱신(2026-12-06 4차)**: DS 원본 ce3a627(FN 소개 문구 · 같음/비슷함 태그 지움 · 머리 30px · ?v=20261206e). 옛 사본 _trash/2026-12-06-195659-ds
- **ds/ 사본 갱신(2026-12-06 3차)**: DS 원본 43a9fee(디자인시스템 피그마 이름 오타 반영 · FN 「와이즈리포트 짝」 지움 · ?v=20261206c). 옛 사본 _trash/2026-12-06-194453-ds
- **ds/ 사본 갱신(2026-12-06 2차)**: DS 원본 0ac159e(FnGuide 이름 오타 고침 · ?v=20261206b). 옛 사본 _trash/2026-12-06-193856-ds
- **ds/ 사본 갱신(2026-12-06)**: DS 원본 5daa3d1(「피그마에서 확인할 곳」 구역 뺌 · ?v=20261206a). 옛 사본 _trash/2026-12-06-191711-ds
- **ds/ 사본 갱신**: DS 원본 eea118c → ff33f33(첫 화면 새로·FnGuide.com Design Principles fn-principle.html·크리틱 반영·fn-changelog.html). 파일 497개·11.7MB, 옛 사본 _trash/2026-12-04-120248-ds. 커밋 cfdd028 — 깃허브·깃랩 master 에 올림(깃랩 production 반영은 아직 대기). BIM 으로 가는 링크(머리·꼬리 ../index.html) 그대로
- **Plane BRAND 프로젝트 설명**: 운영 범위에 "FnGuide 디자인시스템" 넣고, "※ 웹 배포를 간소화하려고 브랜드 아이덴티티 사이트에 함께 공개하는 것이며, 작업 영역은 분리되어 있음" 덧붙임

### 지난 일 (2026-12-02~03)
- **4차 디자인 크리틱**: 대상 v1.33, 전문가 4명(타이포그라퍼·그래픽 디자이너·폰트 디자이너·브랜드 전문가), 클로드·코덱스·안티그라비티 따로 → 클로드 종합. docs/critique4/30-종합.md, 보고서 out/font-critique/FnGuide-Logotype-v1.33-critique4.html. 수정 필요 4·개선 권장 17·확인 보류 5. 안티그라비티 요청은 클로드가 `agy -p` 로 직접
- **전용서체 v1.34 만듦·공개**: 21건 반영 + 사용자 의견 보완(숫자 1, E–S 중간값, ‰, *, ® A안 470, … 중간값, & X z 는 사용자 SVG data/glyph-svg/). 만들기 `py scripts/build_v13.py --v134`, 확인 check_v134.py(겹침 0·닿음 0). 공개: out/FnGuideLogotype-v1.34.zip, 사이트 서체, 로고타입 6종 다시, 홈페이지(폰트 업데이트·4차 크리틱(전문가 총평 4칸)·사용 규칙 최소 크기/Index 녹색 바탕), 공유 문서. 기록 plan/phase-2/13
- **DS 웹폰트**: WiseReport-DS site/assets/fonts/FnGuide/ 를 v1.200 → v1.34 woff2·woff 로(otf·ttf 뺌)
- **DS 를 BIM 안에 공개**: `ds/` = DS 사이트 사본(원본 WiseReport-DS site/, 그때 eea118c). BIM 머리(메뉴 가운데 · "Design System ↗" · 서체 다운로드)·푸터 바로가기 ↔ DS 머리·푸터 "Brand Identity". 메뉴 글자 16px·간격 +10 (BIM·DS 같이). 기록 plan/phase-2/14
- **Plane**: 프로젝트 "FnGuide Brand Identity 운영"(BRAND, 공개) · BRAND-1 v1.34 업데이트(완료, 담당 사용자). Plane 글에는 줄임말 대신 원래 이름
- 줄임말: DS = 디자인시스템, BIM = 브랜드 아이덴티티 운영(전역 규칙에 넣음)

### 이전 기록
- **WiseReport 웹·터치 아이콘 분리(2026-12-02, 회사 PC)**: 웹 아이콘 = data/Symbol/📒 공통 컴포넌트/WR-web-icon.svg(파비콘·icon·SVG·PNG·오픈 그래프), 채널 아이콘 = 애플 터치 아이콘 WR-channel-icon.svg(W·R 이 조금 작은 판). build_symbols.py 의 APPLE 표 → symbols.js 의 apple 칸, app.js 는 apple 칸이 있으면 터치 아이콘에 씀. 불러오기 symbols.js ?v=10, app.js ?v=1.33c. 같은 폴더의 WR-icon-261130·WR-cahnnel-profile-261130 은 두 파일과 똑같은 내용(보관)
- **깃랩 MR 순서(2026-11-09)**: master → production 합치기 요청은 깃랩에서(production 은 깃랩에만 있음). 순서 plan/phase-2/12-깃랩-MR-순서.md. glab 은 설치했지만 회사 깃랩 토큰 화면이 404 라 로그인 못 함
- **최신(2026-11-06, 회사 PC)**: 전용서체 **v1.33 공개** · 홈페이지 반영 · 커밋·push 완료 — 깃랩·깃허브 모두 c0440d2 까지 같음. 사이트·문서에 보이는 v1.33·3차 크리틱 날짜는 사용자 요청으로 **2026.11.09**(실제 작업일 11-06, plan 기록은 실제 날짜). 기록 plan/phase-2/08~11
  - 시작: 사용자가 F 줄기 오른쪽 선 위아래 x 차이(261/263) 발견(data/F 글자 조정.png) → 같은 경우 11자 축선 맞춤(기둥 굵기 검토 plan/phase-1/08 기준: 대문자 129·소문자 120·m 123). 찾기 도구 scripts/font_critique/find_axis_misalign.py
  - 3차 디자인 크리틱(폰트 디자이너·CI/BI 디자이너·프로덕트 디자이너, 미적·조형 완성도): 수정 필요 3·개선 권장 6·유지 5 → 사용자가 ❶~❾ 모두 반영 결정. 보고서 out/font-critique/FnGuide-Logotype-v1.33-critique.html(만들기 crit3_report.py, 그림 img/60~69 crit3_figs.py, 수치 metrics-v1.33.json crit3_measure.py)
  - 추가 요청 반영: 깃발 아래 "짧은 수평선+곡선" 꼭지점 2개 → 하나로(소문자 깃발 17자, data/h.png)
  - v1.33 만들기 py scripts/build_v13.py --v133(축선 AXIS_FIX + 고칠 목록 scripts/font_critique/v133_edits.py 의 SUB·SUB2·SHIFT_Y·COLLINEAR·SHIFT_X). 확인 check_v133.py: 바뀐 글자 64·예상 밖 0·간격 규칙 변화 0·12,544쌍 닿음 0. I·K 폭 347→344·713→706(좌우 여백 유지)
  - 압축 out/FnGuideLogotype-v1.33.zip(otf·ttf·woff·woff2), 옛 zip 은 out/font-backup/. 로고타입 19종 다시 만듦(build_logotypes.py FONT=v1.33, 개선 로고 FnGuide·회사 CI·리타민은 그대로). 이전 사이트 서체·로고는 _trash/2026-11-06-v1.32-사이트/
  - 사이트: 폰트 업데이트 v1.33 단락(표 8줄·그림 v133-*.png, site_v133_figs.py)·버전 이력, 디자인 크리틱 3차 줄·단락, 다운로드 단추·홈·서체 소개 v1.33. 불러오기 번호 style.css·서체·logos.js·font-data.js ?v=1.33, app.js ?v=1.33b(채널톡 문구·PNG-180px 단추 없앰), symbols.js ?v=9
  - 사이트 표현 원칙(사용자): "오류 수정"이 아니라 "조형 완성도 다듬기", 3차 크리틱 등급은 사이트에서만 "우선 다듬기·함께 다듬기"(보고서는 원래 등급으로 자세히). 전문가 이름에 "(경력 20년 이상)" 쓰지 않음(사이트·보고서 모두 뺌). 3차 크리틱에서 한글 짝·사내 전용/외부 공개는 언급 금지
  - 공유 문서 out/FnGuide-Logotype-share.md·html v1.33
  - 미리보기 기록: out/font-update/v1.33-preview/(axis.html 축선·critique3.html 전체 전후). HTML 은 크롬에 file:/// 전체 경로로 연다(상대 경로는 "사이트에 연결할 수 없음" 오류)
  - 그대로 둔 것(이번 범위 밖): G 아래 모서리, R X Z x z K l t 사선 끝 깎인 모서리, 5 의 짧은 사선, & 몸통의 직선 조각, 숫자·괄호·@·~ 의 작은 꺾임
- **(이전) 2026-11-02, 회사 PC**: 전용서체 v1.32 공개 · 깃랩·깃허브 모두 a886eb8 까지 올라가 같음(깃허브에만 있던 문구 검수 3커밋은 합침)
- **전용서체 v1.32 (2026-11-02)**: 2차 디자인 크리틱 반영. 기록 plan/phase-2/05(크리틱)·06(제작)·07(대각선 간격)
  - 바뀐 것: 수학 기호 높이 B안(가운데 대문자의 0.43)·가운뎃점·하이픈·대시·빗금·@ 높이, ₩ 왼쪽 위 세리프 제거, 보고서용 기호 8개(▲▼°‰…—™®), 대문자 대각선 18쌍 Avenir Next Demi 비율(대문자 평균 간격 기준 — Helvetica·Inter 안은 너무 촘촘해 사용자가 뺌, v1.33 은 만들었다가 v1.32 에 합침), 글꼴 포함 금지(fsType 2), 사용 조건 문구(한·영), woff2
  - 만들기 py scripts/build_v13.py --v132 → out/font-update/v1.32/fonts(+features.fea), 확인 py scripts/font_critique/check_v132.py(바뀐 글자 18·새 글자 8, 간격 바뀐 쌍은 대각선 18쌍뿐, 12,544쌍 닿음 0), 로고 23종 변화 없음
  - 압축 out/FnGuideLogotype-v1.32.zip(otf·ttf·woff·woff2), 옛 zip 은 out/font-backup/. 처음 낸 Inter 판 v1.32·v1.33 파일은 _trash/2026-11-02-v1.33-합침/
  - 사이트 불러오기 번호: style.css·logos.js·font-data.js·서체 ?v=1.32b, app.js ?v=1.32c, symbols.js ?v=9. 서체를 또 고치면 build_v13.py 에 옵션을 더하는 방식(앞 버전 서체 읽어 바꿀 것만 바꿈)
  - 공유 문서 out/FnGuide-Logotype-share.md·html v1.32
- **2차 디자인 크리틱(v1.31, 2026-11-02)**: 타이포·CI/BI·PM급 브랜드 디자이너 + 사용자 의견(기호가 낮음). 보고서 out/font-critique/FnGuide-Logotype-v1.31-critique.html(그림 img/50~55), 사이트 크리틱 화면 2차 단락(반영 칸 "v1.32에 반영")
  - 미리보기 기록: out/font-update/v1.32-preview/preview.html(기호·₩·대각선·새 기호), out/font-update/kern-diag-compare/preview.html(해외 15종 대각선 비교), out/font-critique/korean-pair/preview.html(명조 비교)
  - 측정 도구 lib.py 는 폴더 이름과 무관하게 동작(ROOT=스크립트 기준). crit2_*.py, check_v132*.py, site_v132_figs.py
- **사용 규칙·사이트 결정(2026-11-02, 사용자)**
  - 한글: "한글은 들어 있지 않습니다. 한글 로고타입 "에프앤가이드"는 로고 파일로만 제공합니다. 문장 속 한글이 빈칸으로 보이지 않도록 Pretendard Medium을 함께 씁니다." — 한글 짝 서체 디자인 예정 없음, 빈칸 방지용 임시 대처. 명조(Source Han Serif)는 볼륨이 안 맞아 쓰지 않음, 맑은 고딕 문장은 삭제
  - 디자인 크리틱 화면 제목 "Design Critique"(Critic 은 사람). 화면 맨 위 "전문가 의견은 AI가…" 문장 삭제(1·2차 단락 아래 안내 2곳은 남아 있음)
  - 사이트 글 AI 티 검사: 연결어미 뒤 쉼표 13곳 삭제
- **디자이너 확인 항목 모두 완료(2026-11-02, 사용자)**: 로고 17종, f 이어 쓰기 8종, 1·l·₩·× 등 시안, data/FnGuide-Logotype-Font/README 검토 항목까지 전부 ✔. "디자이너 확인 필요/아직"을 다시 언급하지 말 것
- 커밋하지 않고 둔 파일: 없음(2026-11-06 기준 작업 폴더 깨끗함). .taste-skill/ 은 다시 만들 수 있는 캡처라 .gitignore
- **사이트 문구 AI 티 다듬기(2026-10-31)**: 화면 문구 279곳 점검, 이어지는 말 뒤 쉼표 10곳만 뺌(index.html 9·app.js 1, 나머지 그대로). app.js 불러오기 ?v=5. 바꾸기 전 원본 _trash/2026-10-31-문구윤문전/
- **정식 사이트 교체(2026-10-30)**: 스킬 적용 리뉴얼판을 index.html 로 정함(사용자 결정). 모양·동작은 Apply skills Ver/(style.css·app.js), 서체·로고는 out/brand-site/ 그대로. 이전 사이트는 index_old.html(꼬리의 "이전 버전 보기" 링크). 화면 구조·주소(#font/update 등)는 이전과 같아서 아래의 "index.html 의 page-update 에 단락 추가" 같은 안내는 새 index.html 에 그대로 적용, 단 그룹 정보·받기 동작은 이제 Apply skills Ver/app.js 에 있음. 받기 13종 자동 확인, 전체 ZIP 은 이전과 크기 같음. 기록 plan/phase-2/01~04
  - 위쪽 바 오른쪽 단추 = "서체 다운로드 v1.32"(out/FnGuideLogotype-v1.32.zip, 2026-10-30 사용자 요청으로 로고 전체 받기 대신). 서체가 업데이트되면 index.html 의 이 단추 파일 이름·버전 글자도 바꿀 것
  - 이후 다듬기(2026-10-30): 하위 메뉴(탭) 스크롤해도 붙어 있음, 디자인 아티클 서비스 고르기 = 바의 단추 → 그룹 단추 + 같은 폭 로고 카드 판(검색 없음, 심볼 표시는 옅은 회색), icon.ico 에 512px 포함(8개 크기), 꼬리 큰 FnGuide 불투명도 10%
- **WiseReport B2C 전환(2026-10-30)**: B2B 대표상품 → B2C 독립 체계, 색 #594FC8, 전용서체 그대로. 순서는 어디서나 Retamin → WiseReport → FnAPI(다운로드 표 예외 삭제). 서체 미리보기 칩 추가(FnAPI 칩 이름은 API). 기록 plan/phase-1/18
- 주제: FnGuide Brand Identity Management(회사 CI/BI 자원 관리·공유 서비스) 웹페이지 디자인
- 요청·결정 기록: plan/phase-1/01~06 (06에 최종 콘텐츠 결정)
- 왼쪽 메뉴: 마우스를 올리면 글자색 #B9023D(위쪽 메뉴 회사소개와 같은 색), 선택된 1단계 메뉴는 배경 없이 글자색 #B9023D + 굵게 + 밑줄(글자와 1px 띄움, offset 2px), 선택된 하위 메뉴는 옅은 배경 + 글자색 #B9023D + 굵게
- **디자인 아티클(#article, 2026-10-29)**: 서비스를 고르면 브라우저에서 바로 만들고 받기. 기록 plan/phase-1/17
  - 아이콘: 심볼 · 이니셜 Fn 선택(심볼 있으면 기본 심볼). 받기 favicon.ico(16·32·48) · icon.ico(16~256) · SVG · PNG-512px. Fn 간격은 피그마 원본처럼 좁게
  - 애플 터치 아이콘: 심볼 · 이니셜 선택(심볼 있으면 기본 심볼), 이니셜 글자·크기(50~150%) 조절, 그림자 유지. 받기 기기별 PNG ZIP만(PNG-180px 단추·채널톡 문구는 2026-11-13 없앰)
  - 오픈 그래프(1200×630): 사업 색 바탕 + 흰 로고 + 가로선(가운데 흰색→양 끝 흐림, 폭 932) + 소개 문구. 시안 data/Symbol/오픈그래프-WiseReport.svg. 문구 Pretendard 600 기본 50px(28~72 조절)·줄간격 148%·폭 1040 넘으면 줄 바꿈. 로고·가로선은 글자 크기와 상관없이 같은 자리(50px 한 줄 기준 가운데), 문구는 아래로 늘어남. 서비스별 기본 문구는 OG_TEXT·OG_GROUP, 없으면 Your Best Financial Guide
  - 서비스를 바꾸면 문구 크기·애플 아이콘 이니셜·크기가 기본값으로 돌아감
  - 한 번에 받기 ZIP <id>-web-icons/ 15개(icon.ico 는 넣지 않음 — 사용자 결정)
  - 심볼 4종(Retamin·DataGuide·CryptoGuide·WiseReport)은 data/Symbol → py scripts/build_symbols.py → out/brand-site/symbols.js(불러오기 ?v=9). WiseReport 는 사용자 수정본 data/Symbol/WR-icon-new2.svg(피그마 내보내기, 2026-11-13 12:12 반영 — W 획 하나를 그림자 위로 올린 판. 앞 수정본 WR-icon.svg·WR-icon-new.svg 도 보관. 옛 일러스트레이터본 wisereport/WR-White-modify.svg 는 보관). DataGuide 바탕은 FnRed #B9023D(피그마 #BF2645 대신, 결정 완료). 오픈 그래프 바탕도 시안의 #BF2645 대신 사이트 색
- 사이트 파비콘(2026-10-29): FnGuide 개선 로고 Fn 아이콘(FnRed), out/brand-site/favicon/. 내 컴퓨터 파일로 열면 크롬이 탭 아이콘을 안 보여 줌(웹 주소로 열 때만 보임, 확인 완료)
- 깃: origin = 깃허브(비공개) https://github.com/morningjh-cpu/FnGuide-Brand-Identity.git (2026-11-05 FnGudie-BI-Manager 에서 이름 변경. 폴더 이름은 그대로). **집 PC·노트북은 다음 시작 때 `git remote set-url origin https://github.com/morningjh-cpu/FnGuide-Brand-Identity.git` 필요(아직 안 함)**. gitlab = 사내 깃랩 igit.fnguide.com/design/brand-design-management. gitlab 연결은 **회사 PC에만** 있음(사내망 전용) — 회사 PC에선 `! git push` 한 번에 둘 다, 집 PC·노트북은 깃허브에만 올라감(정상). 깃허브 무료 계정의 Pages 는 저장소가 비공개여도 공개라 사내 서체가 드러날 수 있음 — 깃랩 Pages(사내 회원만) 검토 제안했고 결정 안 됨
- 로고타입 다운로드 맨 아래 "전체 로고타입 받기 (ZIP)" 버튼(2026-10-29): 표의 로고 23종 × 컬러·흰색 × SVG·PNG(4배) = 90개 파일을 브라우저에서 바로 묶음(외부 라이브러리 없음, 개별 받기와 같은 여백·크기). 크롬에서 눌러 ZIP 정상 확인
- 담당 부서 표기: "웹&모바일팀 디자인 파트"(사이트·공유 문서 모두, 2026-10-29)
- 홈 바로가기 카드: 링크 문구는 카드 맨 아래 고정, 마우스를 올리면 움직이지 않고 약한 그림자. 본문 글자 링크는 마우스를 올리면 #B9023D
- 2차 시안 완성: index.html(폴더 맨 위로 옮김, 그림·서체·logos.js 등은 out/brand-site/ 그대로) — 위쪽 메뉴(왼쪽 FnGuide Brand Identity, 오른쪽 회사소개·그룹웨어·FnGuide.com 새 창) + 왼쪽 메뉴 구조
  - 왼쪽 메뉴 순서(2026-10-29): CI/BI 디자인 운영 · 브랜드 전용서체 소개(하위 3) · 브랜드 로고타입 소개(하위: 6개 그룹 + 맨 아래 로고타입 다운로드) · 디자인 아티클 · 사용 규칙
  - CI/BI 디자인 운영(홈: 위 카드 3개 Typeface·Brand Logotype·Guidelines(Download 카드는 뺌), 브랜드 방향·사업별 컬러 체계·B2B/B2C·기대 효과·최근 업데이트) — 메뉴 숫자는 없앰
  - 브랜드 전용서체 소개 — 하위 메뉴 3개(이 순서): 서체 소개(#font) · 폰트 업데이트(#font/update, 제목 Font Update, 2026-10-29 추가. 버전별 수정 전/후 + 버전 이력 표. 새 버전은 page-update 맨 위에 단락 추가 + 버전 이력 맨 위에 한 줄) · 디자인 크리틱(#font/critique, 제목 Design Critique, 2026-10-29 추가. 크리틱 이력 표 + 회차별 결과. 그림은 out/font-critique/img 를 불러옴. 새 회차는 index.html 의 page-critique 이력 표에 줄 추가 + 회차 단락 추가)
  - 서체 소개(왜·현재 버전 한 줄 링크·사양·품질 기준·미리보기·사용 방법·파일 받기). 미리보기 문구를 SVG·PNG로 받기 가능(font-data.js 의 글자 윤곽·간격으로 그림, 하르프버즈 조판과 5천여 문구 일치 확인)
  - 브랜드 로고타입 소개(하위: B2B 대표/지수/펀드/B2B 계약/B2C/회사 CI — 흰 배경+컬러 배경 흰색 판, 웹사이트 링크(서비스 이력 메모는 삭제), CI 화면에 로고타입 개선·이전 CI 2종 전시용)
  - 로고타입 다운로드(#download, 제목 Downloads · 작은 글씨 Logotype · 로고 받기. 로고 컬러·흰색 SVG/PNG. 서체 파일은 전용서체 소개에만), 사용 규칙(원칙·배경 조합·협력사·매뉴얼 빈칸)
- **사이트 콘텐츠 크리틱 완료(2026-10-29)**: 브랜드 전략가·카피라이터·UX 콘텐츠 3인, 수정 필요 6·개선 권장 18·유지 6, 문장 수정안(지금→수정안). 보고서 out/content-critique/brand-site-content-critique.html, 기록 plan/phase-1/15. 결정 필요 없는 수정안 45곳 반영 완료(plan/phase-1/15 반영 단락). 품질 수치 v1.3 으로 다시 잼(1,268 규칙·9,793쌍 충돌 0), 그 과정에서 CV·CW·CY 닿음 발견 → 서체 커닝 고침(plan/phase-1/14). 폰트 업데이트 화면은 ₩ 숨김·받기 항목 삭제. 결정 완료(2026-10-29): 헤더 안내문 유지(이후 사용자 요청으로 삭제), 연락처 넣지 않음, 한글 지정 서체 없음(규칙 04 문장 삭제), 메뉴 이름·기대 효과는 제외(현행 유지), 사양의 ₩ 유지
- **전용서체 v1.31 완성·사이트 반영(2026-10-29)**: v1.3 + 대문자–숫자 커닝 519쌍(공통 −25 + 모양 보정, 해외 서체 중 Inter 만 같은 쌍을 조임). 서체 out/font-update/v1.31/fonts, 압축 out/FnGuideLogotype-v1.31.zip(v1.3 zip 은 font-backup), 만들기 py scripts/build_v13.py --v131, 값 계산 scripts/font_critique/kern_ucdigit.py. 규칙 1,787·충돌 검사 10,808쌍 0. 로고는 숫자가 없어 그대로. 불러오기 ?v=1.31. 기록 plan/phase-1/16
- 사이트 이름 정리(2026-10-29): 홈 카드 Brand Logotype, 회사 CI → FnGuide CI, 로고타입 페이지 제목 전용서체(영문 60px + 한글 34px #778288), 상품군 → 상품, 다운로드 표 줄 높이 70px, 폰트 업데이트 그림은 같은 배율 SVG(scripts/font_critique/update_figs.py)
- **전용서체 v1.3 완성·사이트 반영(2026-10-29)**: 크리틱 수정 필요 5건 + ⑥ 1 받침·l 꼬리 + ⑨ 금융 기호 5개·고정폭 숫자(tnum). 서체 out/font-update/v1.3/fonts, 압축 out/FnGuideLogotype-v1.3.zip(옛 v1.200 zip 은 out/font-backup/), 만드는 도구 py scripts/build_v13.py(v1.200 서체 + 개선안 윤곽, --control 로 v1.200 그대로 다시 만들어 비교 가능). 로고타입 17종도 v1.3 으로 다시 만듦(사용자 결정). 기록 plan/phase-1/14. 디자이너 확인 완료(사용자 확인 2026-11-02 — 다시 "확인 안 됨"으로 언급하지 말 것)
- (이전) 사이트 v1.200 반영 기록: plan/phase-1/09. 옛 v1.100 서체·로고는 _trash/
- 로고 만들기: py scripts/build_logotypes.py (fonttools·uharfbuzz 설치됨). 서체는 최신 out/font-update/v1.31/fonts 를 씀(v1.200·조정 전 서체는 out/font-update/v1.200, logo-font). 불러오기 번호 ?v=1.3 (logos.js 는 ?v=1.31w)
  - 펀드에 FnSpectrum·FnARES 추가(2026-10-27). 서비스 웹사이트 링크는 스크립트의 SERVICE_URL(서비스 18종 입력됨. FnARES 는 개발 서버(devares) 주소. 없는 것: MarketMonitor·FnAPI·회사 CI)
  - 서비스 17종 전용서체 조판 / 회사 CI 공식 원본 / 리타민 피그마 원래 로고 / 흰색 판 logos/white / 이전 CI는 data/figma-logo-parts 조각으로 합침
  - 미리보기용 글자 정보만 다시 만들 땐 py scripts/build_logotypes.py --font-data (사이트 fonts/ 의 OTF 를 읽음)
  - scripts/build_logos.py 는 옛 피그마 로고용, 더 이상 안 씀
- 회사 CI(공식) = 홈페이지 CIP 파일(data/corp-cip), 색 FnWine #94243A(홈페이지 표기 Fn Red, 홈페이지 HEX #962E45는 오류)·FnDarkGray #778288(홈페이지 표 #6B7B84 대신). 개선된 브랜드 로고 = FnRed 2025 #B9023D(B2B와 같은 색)
- 리타민 주 #1C1C3A · 보조 #26C0D2
- 로고 표시 크기: 다운로드 표·로고타입 카드 모두 같은 배율(DL_SCALE·STAGE_SCALE)로 글자 크기 통일
- 사이트는 내 컴퓨터용 파일. 서체가 사내 전용이라 인터넷 공유 안 함
- 받는 SVG·PNG는 그림 둘레에 여백을 넣음(2026-10-27 요청): SVG 10px, PNG는 파일 안에서 16px(4배 크기 기준). index.html 의 PAD_SVG·PAD_PNG. 회사 CI 원본 압축(AI·PNG)은 원본 그대로라 해당 없음
- 서체 미리보기(2026-10-27): 입력한 문구는 색을 바꿔도 유지, 색상칩 B2B 대표·B2B 계약·펀드·지수·WiseReport·API·흰색·사용자(웹 컬러 코드 입력) 순·같은 간격·이름 표기, 기본색 FnRed, 크기 32~150px 게이지+숫자 칸, 미리보기 칸 높이 고정(한 줄, 긴 문구는 옆으로 넘김), 게이지 막대 연회색·손잡이 고른 색, 알파벳 세트 36px·자간 6px
- 그룹 순서: 홈 컬러 카드·다운로드 표 = 회사 CI→B2B 대표→B2B 계약→펀드→지수→B2C, 로고타입 소개 하위 메뉴 = B2B 대표→B2B 계약→펀드→지수→B2C→회사 CI
- 확인 완료(2026-10-27, Edge 자동 조작): 로고 SVG·PNG 단추 90종, 서체 3종, 회사 CI 압축 2종, 서체 미리보기 SVG·PNG 받기 모두 정상
- FnAPI 로고는 이미 전용서체로 만든 것(별도 작업 없음)
- 회사 CI 전용색상 표의 Pantone·CMYK 값은 홈페이지 값 그대로(검증 안 됨)

## 다음 할 일
- v1.35 회사 배포 반영: 깃랩 develop → production MR(사용자 결정). 그 밖에 서체로 열린 것 없음. 서체를 또 고치면 build_v13.py 에 --v134 처럼 옵션을 더하고(앞 버전 위에 바꿀 것만), 공개 순서는 plan/phase-2/11 그대로(zip·font-backup → brand-site/fonts → build_logotypes.py → index.html ?v= · 폰트 업데이트·크리틱 화면 · 공유 문서)
- 사용자 결정 대기(2026-11-02): 서체 사용 범위(로고·제목 / 표·보고서까지) · 사용 규칙에 최소 크기(16px) · 버전 확인 안내(받는 곳 한 군데) · 로고 전환 순서(서비스 웹사이트 로고·파비콘·OG 교체) · 사이트 글꼴·웹 예시 코드 대체 서체 serif → Pretendard · 크리틱 단락 아래 AI 안내 2곳 삭제 여부
- 전역 지시문 원본(~/.claude/skills/공통설정/CLAUDE.md)에 "미리보기는 링크 + 크롬 바로 띄우기(Windows PowerShell Start-Process chrome)" 넣을지 제안함(사용자 답 없음)
- 열린 제안(사용자 결정 안 됨): 오픈 그래프 문구가 가로선보다 넓을 때 선 폭 안에서 줄 바꿀지 / 문구가 크고 3줄 이상이면 아래로 잘릴 수 있음 / 다운로드 표 순서를 디자인 아티클처럼(개선 로고 먼저) / 깃랩 기본 README 를 프로젝트 소개로 / 깃허브 Pages 끄고 깃랩 Pages
- 크리틱 개선 권장 ⑥(1·I·l 구분)·⑨(고정폭 숫자·금융 기호) 개선안 각 2개 제안(2026-10-29): plan/phase-1/12, 보고서 out/font-critique/FnGuide-Logotype-v1.200-proposal.html, 그림 out/font-critique/img/20~25, 도구 scripts/font_critique/drafts.py. ⑥ 은 안 A 결정 — 받침을 F 왼쪽 위 세리프를 뒤집어 좌우 대칭으로 붙인 형태로 수정, 받침 너비는 해외 서체 비율로 420(그림 28). 안 B(l 꼬리)도 시안 진행 — t 꼬리를 가져와 끝이 얇게(그림 31·32, tail_l.py), 1 과 l 모두 마지막 수정본으로 반영 결정(로고 CompanyGlobal·ETF Global 2종도 바뀜). 금융 기호: − 는 + 너비 기준 0.98, × 는 492 네모·획 94, ₩ 가로획 65(그림 26·27, one_base.py). ⑨ 은 안 B 결정 — 비례 숫자 유지 + 고정폭 선택 기능, 새 1 반영, 금융 기호 1순위(₩ 한 줄형 − ± × ·)만(그림 29·30, symbols.py). 시안 그림만, 서체 파일은 그대로
- 개선안 보고서를 수정 전/후 형식으로 다시 씀(2026-10-29): 수정 필요 ①~⑤ + ⑥ 1 받침·l 꼬리 + ⑨ 안 B·금융 기호 5개만 실음. 그림 33~39, 도구 scripts/font_critique/after.py, 기록 plan/phase-1/13. 이전판은 _trash/. 서체 파일은 그대로 — 이후 v1.3 제작 완료
- 전용서체 v1.200 디자인 크리틱 완료(2026-10-27): 기록 plan/phase-1/11, 보고서 out/font-critique/FnGuide-Logotype-v1.200-critique.html(그림 img/, 수치 metrics.json), 도구 scripts/font_critique/. 사용자 결정 대기: 수정 필요 5건(C·G 높이, v·w·x·y 높이, o·c·e 위 넘침, ft·fj 이어 쓰기, 파일 높이 값·Regular 표시)을 v1.300으로 반영할지 / 서체 사용 범위(로고·제목 전용 또는 본문·표까지) / 사용 규칙에 최소 크기·한글 짝 서체 넣을지
- 전용서체 v1.200 완성(새 글자 f m M s S y r 반영 + I 기둥 -4% 시안 A 반영 + f 이어 쓰기 8종 다시 만듦): out/font-update/v1.200/ (fonts, preview, 만든 과정). 기록: plan/phase-1/07
- r 까지 사이트 반영 완료(plan/phase-1/09 추가분). 불러오기 주소 ?v=1.200r
- f·m·r 기둥 0.15(≈4%) 가늘게 조정 완료(plan/phase-1/08 추가분). 사이트 다운로드 파일·업데이트 글·규칙 수(1,203)·로고타입 모두 반영(plan/phase-1/09·10)
- 공유 문서(전용서체 결과 공유) = out/FnGuide-Logotype-share.md · .html (v1.33). 서체·사이트가 바뀌면 이 문서도 함께 갱신(사용자 요청). data/ 의 v1.0 copy.md 는 받은 원본 그대로
- 결정 대기 4건 정리 완료(plan/phase-1/10): 로고타입 조정본으로 다시 만듦, data/FnGuide-Logotype-Font 의 fonts·spacing 을 v1.200 으로 교체(source-svg 는 8_v1.200/ 추가; README·proof·preview·build 는 아직 v1.100 기준으로 섞여 있음; 옛 파일 _trash/data-font-v1.100/)
- f 이어 쓰기 8종 확인: ✔ 디자이너 확인 완료(2026-11-02) (보낸 글 out/font-update/f-이어쓰기-디자이너확인요청.md)
- 서체를 또 고치면(v1.3 부터): scripts/build_v13.py 처럼 앞 버전 서체를 읽어 바꿀 글자만 바꿔 새 버전 폴더에 만들기 → zip·옛 zip 은 font-backup → out/brand-site/fonts 복사 → py scripts/build_logotypes.py(또는 --font-data) → index.html 의 ?v= 숫자 올리기(서체·logos.js·font-data.js)
- 서체 다시 만드는 법: out/font-update/work 에서 sh run_all.sh (numpy·matplotlib·scipy·scikit-image 설치 필요). 새 글자 SVG 는 py scripts/font_prepare_update.py 로 정리해 all/ 에 넣음
