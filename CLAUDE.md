이 폴더는 FnGuide Brand Identity Management(회사 CI/BI 자원 관리·공유 서비스) 웹페이지 디자인 프로젝트다.
처음 시작할 때는 내 말을 plan/phase-1/01-상황.md 에 받아쓰고 위 첫 줄의 (주제)를 채운 뒤, 이 폴더에서 git init 하고 "시작"으로 첫 커밋한다.
폴더 역할 — plan/: 계획·결정, phase 별로 나누고 파일은 01-부터 번호. data/: 받은 파일, 고치지 않는다. out/: 만든 결과물. scripts/: 네가 짠 도구.
흐름이 크게 바뀌면 plan/phase-2/ 를 새로 만든다. 새 일은 번호를 늘려 새 파일, 옛 파일은 지우지 않는다.
다른 폴더가 필요하면 영문 이름으로 만들고 이 파일에 역할을 한 줄 적는다.
.vscode/: VS Code 설정. 마크다운 미리보기를 밝은 화면으로(markdown-light.css).out/font-backup/: 옛 버전 폰트 압축 파일 보관.
data/Symbol/: 서비스 심볼 원본(피그마 내보내기 포함). 사이트용은 py scripts/build_symbols.py 로 out/brand-site/symbols.js 에 만든다.
data/glyph-svg/: 사용자가 그린 글자 윤곽 SVG(v1.34 의 & X z). v134_edits.py 가 불러온다.
ds/: 디자인시스템(WiseReport-DS) 사이트의 공개용 사본(주소 /ds/). 고치지 말고 원본 ../Design-System/WiseReport-DS/site/ 를 고친 뒤 py scripts/sync_ds.py 로만 갱신한다. DS 를 고쳐 공개할 때마다 갱신하고 BIM 도 커밋한다. 회사 배포는 Dockerfile·.dockerignore 에 적힌 파일만 서버로 가니, 사이트가 새로 링크하는 파일은 두 곳에 함께 적는다.
index.html(맨 위): 브랜드 사이트 페이지(2026-10-30부터 스킬 적용 리뉴얼판, 모양·동작은 Apply skills Ver/). 이전 버전은 index_old.html 로 보관. out/ 규칙의 예외로 맨 위에 둔다. 서체·logos.js·font-data.js·다운로드 파일은 out/brand-site/ 에 그대로 두고 페이지가 그 위치를 불러온다.
폰트가 업데이트되면 — ① 폰트 안의 버전을 확인하고 ② otf·ttf·woff 3개만 out/FnGuideLogotype-v(버전).zip 으로 묶는다(압축 안 폴더·파일 이름에도 버전 표시). ③ out/ 에 있던 옛 버전 zip은 out/font-backup/ 으로 옮긴다. out/ 에는 최신 zip 하나만 둔다. ④ 와이즈리포트 디자인시스템(../Design-System/WiseReport-DS/site/assets/fonts/FnGuide/)의 웹폰트 woff2·woff 도 같이 바꾼다(웹폰트만 씀, otf·ttf 는 두지 않음). site/src/site.css 의 ?v= 버전을 올리고 site 폴더에서 npx tailwindcss -i ./src/site.css -o ./assets/site.css --minify 로 다시 만든다. 커밋은 저장소마다 따로.
올리기(cmt): 깃허브는 master(`git push origin`), 깃랩은 develop(`git push gitlab` — 설정이 master 를 develop 으로 보냄). 회사 배포는 깃랩 develop → production MR (2026-12-18 서버 담당자 요청, plan/phase-2/12).
HANDOFF.md 에 현재 상태와 다음 할 일을 적어 두고, clear 하기 전에 항상 최신으로 덮어쓴다.
내 수준에 맞춰 전문용어 없이 말해라. 애매하면 먼저 물어라.

Apply skills Ver/: 정식 사이트(index.html)의 모양(style.css)·동작(app.js). 서체·로고는 out/brand-site/ 를 불러온다. 기록 plan/phase-2/.
.taste-skill/: taste-skill 검사 도구가 만든 화면 캡처·방향 기록(다시 만들 수 있음).

docs/: AI 협업 문서(코덱스·안티그라비티와 주고받는 브리핑·의견·크리틱). 규칙은 맨 위 AGENTS.md. 다른 AI가 쓴 파일은 사용자 승인 없이 고치지 않는다.
