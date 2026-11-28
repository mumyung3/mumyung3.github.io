# React 개념 노트

코드에 `// 개념: ○○ → docs/react-concepts.md` 표시가 있으면 여기서 찾아보면 된다.
새 개념이 나올 때마다 단계별로 추가한다.

---

## 1단계: 뼈대

### npm과 package.json
- **npm**: JavaScript 패키지(라이브러리) 관리자. 서버 쪽으로 치면 NuGet, vcpkg, pip 같은 것.
- **package.json**: 이 프로젝트가 어떤 패키지를 쓰는지, 어떤 명령을 쓰는지 적어 둔 설정 파일.
  - `dependencies`: 사이트가 실제로 쓰는 것 (React)
  - `devDependencies`: 개발할 때만 쓰는 도구 (Vite)
  - `scripts`: `npm run dev`처럼 줄여 부르는 명령
- **node_modules/**: 설치된 패키지가 실제로 들어 있는 폴더. 용량이 커서 git에 올리지 않고, `npm install`로 언제든 다시 받는다.
- **package-lock.json**: 설치된 정확한 버전 기록. 직접 고치지 않는다.

### Vite
- React 코드를 브라우저가 읽을 수 있는 파일로 바꿔 주는 **빌드 도구**이자 **개발용 서버**.
- `npm run dev`: 내 컴퓨터에서 미리보기. 파일을 저장하면 화면이 바로 바뀐다.
- `npm run build`: 배포용 파일을 `dist/` 폴더에 만든다.
- 설정 파일: `vite.config.js`

### React
- 화면을 **부품(컴포넌트) 단위**로 만들고 조립하는 라이브러리.
- 핵심 아이디어: "데이터가 바뀌면 화면은 React가 알아서 다시 그린다." 개발자는 "이 데이터일 때 화면은 이렇게 생겼다"만 적는다.

### 컴포넌트 (Component)
- 화면 조각을 돌려주는 **함수**. 이름은 대문자로 시작한다 (`App`, `Header`).
- 다른 컴포넌트 안에서 `<App />`처럼 HTML 태그 모양으로 불러 쓴다.
- 쓰인 곳: `src/App.jsx`

```jsx
function App() {
  return <p>hello</p>   // 이 함수가 그릴 화면
}
export default App      // 다른 파일에서 import 할 수 있게 내보냄
```

### JSX
- JavaScript 안에 HTML처럼 생긴 코드를 쓰는 문법. 파일 확장자는 `.jsx`.
- HTML과 다른 점 몇 가지:
  - `class` 대신 `className`
  - 태그는 반드시 닫는다 (`<img />`)
  - `{ }` 안에는 JavaScript 값을 넣을 수 있다: `<p>{name}</p>`
  - `return` 하는 태그는 하나로 감싸야 한다 (여러 개면 `<> </>`로 감싼다)

### 시작 흐름 (main.jsx → App.jsx)
```
index.html   <div id="root"></div>     ← 빈 상자
   ↓
src/main.jsx  createRoot(...).render(<App />)   ← "이 상자에 App을 그려라"
   ↓
src/App.jsx   function App() { ... }   ← 실제 화면 내용
```
- `StrictMode`: 개발 중에만 실수를 더 잘 잡아 주는 검사 모드. 화면에는 영향 없음.
