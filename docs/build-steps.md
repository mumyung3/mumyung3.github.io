# 사이트 제작 단계 기록

큰 틀을 한 단계씩 만든다. 각 단계에서 무엇을 왜 만들었는지 기록한다.

| 단계 | 내용 | 상태 |
|---|---|---|
| 1. 뼈대 | Vite + React 기본 파일 | ✅ 완료 |
| 2. 페이지 이동 | React Router, 메인 / 상세 페이지 | ⬜ |
| 3. 데이터 | JSON 파일로 프로젝트 카드 그리기 | ⬜ |
| 4. 언어 전환 | 한국어 / 영어 토글 | ⬜ |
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
