# CLAUDE.md

권대환(게임 서버 개발자 취준생)의 포트폴리오 사이트 프로젝트 지침서.

## 작업 규칙 (항상 지킬 것)

- 답변은 항상 **한국어**로 한다.
- **모든 작업은 먼저 물어보고 한다.** 파일 생성·수정·삭제, 패키지 설치, 개발 서버 실행, 커밋, push 모두 해당된다.
- 커밋 여부를 먼저 묻지 않는다. 사용자가 요청할 때만 커밋한다.
- 설명은 큰 그림 위주로 추상적으로 한다. 사용자는 다른 분야의 개발자이므로 일반적인 프로그래밍 개념은 따로 설명하지 않는다.
- 큰 틀을 먼저 잡고 세부 구현은 나중으로 미룬다. 빈 자리는 `TODO`로 남겨도 된다.

## React 개념 노트

사용자는 React가 처음이다.

- 코드 안에 긴 설명을 넣지 않는다.
- 새 React 개념이 처음 등장하면 `docs/react-concepts.md`에 짧게 정리한다. 무엇인지, 이 프로젝트의 어디에 쓰였는지를 적는다.
- 코드에는 `// 개념: 컴포넌트 → docs/react-concepts.md` 같은 한 줄 표시만 남긴다.

## 프로젝트 개요

- 배포 주소: https://mumyung3.github.io (저장소 `mumyung3/mumyung3.github.io`)
- `main`에 push하면 GitHub Actions가 자동으로 배포한다.
- 지금은 큰 틀만 만드는 단계다. 처음에는 작은 프로젝트(한 줄짜리) 6~7개로 채우고, 나중에 제대로 된 프로젝트를 추가한다.

## 기술 스택

- **React + Vite + JavaScript** (TypeScript는 쓰지 않는다)
- **React Router**: 메인 페이지와 프로젝트 상세 페이지에 쓴다.
- **일반 CSS**를 쓴다. Tailwind나 CSS-in-JS는 쓰지 않는다.
- **다크 모드만** 쓴다. 라이트 모드나 테마 전환은 만들지 않는다.
- **애니메이션**: 깔끔한 화면에 약간의 화려함을 더한다. 먼저 CSS만으로 처리하고, 라이브러리는 꼭 필요할 때 물어보고 추가한다.
- **배포**: GitHub Actions로 `dist/`를 GitHub Pages에 올린다. 새로고침해도 페이지가 깨지지 않도록 `404.html` 처리를 넣는다.

## 데이터 구조 (사이트가 커질 수 있게 하는 핵심)

화면(컴포넌트)과 내용(데이터)을 분리한다. 프로젝트를 추가할 때는 **데이터 파일만** 고친다.

- `src/data/projects.json`: 프로젝트 목록
  - 항목: `id`, `title {ko, en}`, `summary {ko, en}`, `tech[]`, `github`, `demo`, `image`, `date`, `featured`
  - `featured: true`인 프로젝트는 큰 카드로, 나머지는 한 줄짜리 작은 목록으로 보여준다.
  - 상세 페이지 주소는 `/projects/:id`
- `src/data/profile.json`: 이름, 소개, 기술 스택, 연락처
- 실제 내용(프로젝트 목록, 개인정보)은 사용자가 나중에 JSON으로 넣는다. **이 파일(CLAUDE.md)에는 개인정보를 적지 않는다.**

## 언어 전환 (한국어 / 영어)

- 화면 위쪽의 토글로 한국어와 영어를 바꾼다.
- 외부 라이브러리 없이 간단하게 만든다.
  - 메뉴나 버튼 같은 고정 문구: `src/i18n/ko.json`, `src/i18n/en.json`
  - 프로젝트와 프로필 내용: 데이터 안의 `{ko, en}`
- 선택한 언어는 브라우저(localStorage)에 저장해서 다음 방문 때도 유지한다.

## 페이지 구성

- **메인 (`/`)**: 소개(어떤 개발자인지) → 기술 스택 → 프로젝트 → 연락처(이메일 포함)
- **프로젝트 상세 (`/projects/:id`)**

## 폴더 구조 (큰 틀)

저장소 루트에 Vite 앱을 바로 둔다. 하위 앱 폴더는 만들지 않는다.

```
/
├─ CLAUDE.md
├─ docs/react-concepts.md       React 개념 노트
├─ .github/workflows/deploy.yml 자동 배포
├─ index.html, package.json, vite.config.js
└─ src/
   ├─ main.jsx, App.jsx         시작점, 페이지 연결
   ├─ pages/                    Home, ProjectDetail
   ├─ components/               Header, LanguageToggle, ProjectCard 등
   ├─ data/                     projects.json, profile.json
   ├─ i18n/                     ko.json, en.json
   └─ styles/                   CSS 파일
```

## 디자인

### 방향
**CLI 느낌이 살짝 나지만, 시각적으로 보기 좋은 다크 UI.** 터미널을 그대로 흉내 내지 않는다(초록 글씨에 검은 화면 같은 것 X).

- CLI 요소는 "양념"으로만 쓴다.
  - 라벨, 메타 정보, 내비게이션, 섹션 번호는 모노스페이스 폰트로 쓴다.
  - `$`, `>`, `~/projects` 같은 프롬프트 표시, `[ ]` 괄호, 깜빡이는 커서를 쓴다.
  - 히어로 영역의 타이핑 효과
- 본문은 읽기 쉬운 산세리프로 쓴다. 카드와 넉넉한 여백으로 깔끔하게 정리한다.
- 강조색은 하나만 쓰고 절제한다.
- 애니메이션: 스크롤하면 요소가 나타나는 효과, 카드에 마우스를 올리면 살짝 떠오르는 효과, 인트로 연출. `prefers-reduced-motion`이면 애니메이션을 끈다.

### 참고 1: 내 디자인 시안 (기본 베이스)
Claude 아티팩트 "권대환 포트폴리오 메인화면": https://claude.ai/artifact/GGv7HxApdvXEZJfHCKcerF

- 색: 배경 `#0F1012`, 카드 `#17181B`, 테두리 `#2A2B2F`, 글자 `#F2F0EA`, 보조 글자 `#C9C7C0` / `#A3A39C`, 강조 `#FF7A45`
- 폰트: Space Grotesk(제목), Noto Sans KR(본문), JetBrains Mono(라벨·메타)
- 가져올 것
  - 스크롤 인트로: 픽셀 공이 커지다 터지면서 "Projects." 제목이 등장한다.
  - 프로젝트 카드 그리드: 번호, 썸네일 자리, 모노 메타 줄, 둥근 칩 버튼
  - 카드에 마우스를 올리면 강조색 테두리와 함께 위로 뜬다.
  - CSS `animation-timeline: view()`로 스크롤 등장 효과를 낸다.
  - "NOW BUILDING" 메인 프로젝트 배너, 큰 제목과 `.` 강조 마침표
- 시안 안의 텍스트(프로젝트, 이메일, 직무 등)는 실제 데이터가 아니다. 내용은 항상 `src/data/`의 JSON을 따른다.

### 참고 2: https://hyunjunstar.github.io/portfolio1/
- 가져올 것
  - 구조: `00`~`04` 섹션 번호, 영어 대문자 마이크로 라벨
  - 수치 카드: "30→4초" 같은 before→after 형식
  - 프로젝트 상세 페이지를 케이스 스터디 형식으로 구성한다. 아키텍처 단계, 문제 / 해결 / 결과 카드, 파일명 헤더가 붙은 코드 블록을 넣는다.
  - 연락처의 이메일 복사 버튼
- 참고용 색과 폰트: 배경 `#14161a`, 강조 노랑 `#f2b705`, Barlow Condensed와 IBM Plex Sans KR. 기본 베이스는 참고 1을 따른다.
- 이 사이트는 GSAP(애니메이션 라이브러리)를 쓴다. 이 프로젝트는 CSS로 먼저 처리하고, GSAP가 필요하면 물어보고 추가한다.
- 다른 사람의 사이트이므로 레이아웃 아이디어만 참고하고, 디자인과 문구를 그대로 복제하지 않는다.

## 자주 쓰는 명령 (실행 전에 항상 물어볼 것)

```bash
npm install     # 패키지 설치
npm run dev     # 로컬 미리보기 (http://localhost:5173)
npm run build   # 배포용 파일을 dist/에 생성
```
