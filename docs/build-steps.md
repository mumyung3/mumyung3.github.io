# 사이트 제작 단계 기록

큰 틀을 한 단계씩 만든다. 각 단계에서 무엇을 왜 만들었는지 기록한다.

| 단계 | 내용 | 상태 |
|---|---|---|
| 1. 뼈대 | Vite + React 기본 파일 | ✅ 완료 |
| 2. 페이지 이동 | React Router, 메인 / 상세 페이지 | ✅ 완료 |
| 3. 데이터 | JSON 파일로 프로젝트 카드 그리기 | ✅ 완료 |
| 4. 언어 전환 | 한국어 / 영어 토글 | ✅ 완료 |
| 5. 디자인 | 다크 CLI 스타일, 애니메이션 | ⬜ |
| 6. 배포 | GitHub Actions로 자동 배포 | ⬜ |

---

## 1단계: 뼈대

**목표**: React가 화면에 글자 한 줄을 그리는, 가장 작은 앱.

**만든 파일**
| 파일 | 역할 |
|---|---|
| `package.json` | 쓰는 패키지와 명령 목록 |
| `vite.config.js` | Vite 설정 (React 플러그인 켜기) |
| `index.html` | 빈 상자 `<div id="root">` 하나만 있는 HTML |
| `src/main.jsx` | 시작점. 빈 상자에 `App`을 그린다 |
| `src/App.jsx` | 최상위 컴포넌트. 지금은 글자 한 줄 |
| `.gitignore` | git에 올리지 않을 것 (`node_modules`, `dist`) |
| `public/` | 이미지처럼 그대로 복사될 파일 자리 (지금은 비어 있음) |

**설치한 패키지**: `react`, `react-dom` (사이트용), `vite`, `@vitejs/plugin-react` (개발 도구용)

**확인**: `npm run build` 성공

**새 개념**: npm, package.json, Vite, React, 컴포넌트, JSX → `docs/react-concepts.md`

---

## 2단계: 페이지 이동

**목표**: 주소에 따라 다른 페이지가 보이게 한다. 모든 페이지 위에는 공통 헤더를 붙인다.

**주소와 페이지**
| 주소 | 페이지 | 파일 |
|---|---|---|
| `/` | 메인 (섹션 자리만 잡아 둠) | `src/pages/Home.jsx` |
| `/projects/:id` | 프로젝트 상세 | `src/pages/ProjectDetail.jsx` |
| 그 외 | 404 페이지 없음 | `src/pages/NotFound.jsx` |

**만들거나 바꾼 파일**
| 파일 | 역할 |
|---|---|
| `src/App.jsx` | 주소와 페이지를 잇는 "지도" (라우터) |
| `src/components/Layout.jsx` | 공통 틀: 헤더 + 현재 페이지 자리 |
| `src/components/Header.jsx` | 로고(메인으로 가는 링크), 임시 테스트 링크 |
| `src/pages/*.jsx` | 위 표의 페이지 3개 |

**설치한 패키지**: `react-router`

**확인**: `npm run build` 성공

**남겨 둔 TODO**: 헤더 메뉴, 언어 토글, 푸터, 각 섹션 내용, 임시 테스트 링크 삭제

**알아 둘 점**: GitHub Pages에서 `/projects/xxx` 주소로 바로 들어가거나 새로고침하면 404가 난다. 6단계(배포)에서 `404.html`로 해결한다. 로컬 `npm run dev`에서는 문제없다.

**새 개념**: SPA, 라우터, Route, Layout / Outlet, Link, 훅, useParams, import / export → `docs/react-concepts.md`

---

## 3단계: 데이터

**목표**: 화면과 내용을 분리한다. 내용은 JSON에 두고, 화면은 JSON을 읽어 그린다.

**데이터 흐름**
```
src/data/profile.json  ──→ Home (소개, 기술, 연락처)
src/data/projects.json ──→ Home ─┬ featured: true  → ProjectCard (큰 카드)
                                 └ featured: false → ProjectListItem (한 줄)
                       ──→ ProjectDetail (주소의 id로 하나 찾기)
```

**만들거나 바꾼 파일**
| 파일 | 역할 |
|---|---|
| `src/data/projects.json` | 프로젝트 목록 (지금은 샘플 3개) |
| `src/data/profile.json` | 이름, 직무, 소개(TODO), 기술, 연락처 |
| `src/components/ProjectCard.jsx` | 대표 프로젝트용 큰 카드 |
| `src/components/ProjectListItem.jsx` | 작은 프로젝트용 한 줄 항목 |
| `src/pages/Home.jsx` | JSON을 읽어 섹션 4개를 채움 |
| `src/pages/ProjectDetail.jsx` | id로 프로젝트를 찾아 보여줌. 없으면 안내 문구 |
| `src/components/Header.jsx` | 임시 테스트 링크를 섹션 메뉴로 교체 |

**확인**: `npm run build` 성공

**남겨 둔 TODO**: 언어 선택(지금은 한국어 고정), 썸네일, 이메일 복사 버튼, 부드러운 스크롤, 상세 페이지 케이스 스터디, 프로필 소개 문구

**프로젝트 추가 방법**: `projects.json`에 항목을 추가하거나, "프로젝트 추가해줘"라고 말하면 `add-project` 스킬이 넣어 준다.

**새 개념**: 화면/데이터 분리, JSON 불러오기, props, map + key, 조건부 렌더링 → `docs/react-concepts.md`

---

## 4단계: 언어 전환

**목표**: 헤더의 `[KO | EN]` 토글로 사이트 전체 언어를 바꾼다. 선택한 언어는 다음 방문 때도 유지한다.

**구조**
```
LanguageProvider (현재 언어 state + 브라우저 저장)
 ├ t('nav.about')       → src/i18n/ko.json / en.json 에서 고정 문구
 └ pick(project.title)  → 데이터의 {ko, en} 중 현재 언어 쪽
```

**만들거나 바꾼 파일**
| 파일 | 역할 |
|---|---|
| `src/i18n/ko.json`, `en.json` | 메뉴, 섹션 제목, 버튼 같은 고정 문구 |
| `src/i18n/LanguageContext.jsx` | 언어 공용 저장소. `useLanguage()` 훅으로 `t`, `pick`, `lang`, `setLang`을 꺼내 씀 |
| `src/components/LanguageToggle.jsx` | `[KO \| EN]` 버튼 |
| `src/App.jsx` | 앱 전체를 `LanguageProvider`로 감쌈 |
| `Header`, `Home`, `ProjectCard`, `ProjectListItem`, `ProjectDetail`, `NotFound` | `.ko` 고정 → `t()` / `pick()`으로 교체 |

**확인**: `npm run build` 성공

**문구 추가 방법**: `ko.json`과 `en.json`에 같은 키로 넣고, 화면에서 `t('키')`로 부른다.

**새 개념**: state / useState, onClick, Context, children, useEffect, localStorage → `docs/react-concepts.md`
