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

---

## 2단계: 페이지 이동

### SPA와 라우터
- **SPA (Single Page Application)**: HTML 파일은 `index.html` 하나뿐이다. 주소가 바뀌어도 서버에서 새 페이지를 받아 오지 않고, React가 화면 내용만 바꿔 끼운다.
- **라우터 (Router)**: "이 주소면 이 컴포넌트를 보여줘"를 정하는 장치. 서버의 URL 라우팅(`GET /users/:id` → 핸들러)과 같은 개념을 브라우저 안에서 하는 것.
- 라이브러리: `react-router`
- 쓰인 곳: `src/App.jsx`

### BrowserRouter / Routes / Route
```jsx
<BrowserRouter>                                      // 라우터 켜기 (앱 전체를 감쌈)
  <Routes>                                           // 아래 규칙 중 맞는 하나만 보여줌
    <Route path="/" element={<Home />} />            // "/"면 Home
    <Route path="/projects/:id" element={<ProjectDetail />} />
    <Route path="*" element={<NotFound />} />        // 나머지 전부
  </Routes>
</BrowserRouter>
```
- `:id`처럼 앞에 `:`이 붙은 부분은 **변수 자리**다. `/projects/black-gold`면 `id`는 `black-gold`.
- `*`는 "위에서 안 걸린 모든 주소".

### Layout과 Outlet
- `<Route element={<Layout />}>` 안에 다른 Route를 넣으면, Layout이 그 페이지들을 **감싼다**.
- Layout 안의 `<Outlet />` 자리에 현재 주소에 맞는 페이지가 들어온다.
- 헤더처럼 모든 페이지에 똑같이 나오는 부분을 한 번만 쓰기 위한 구조.
- 쓰인 곳: `src/components/Layout.jsx`

```
┌ Layout ──────────────┐
│ Header (항상 같음)    │
│ ┌ Outlet ──────────┐ │
│ │ Home 또는         │ │  ← 주소에 따라 바뀜
│ │ ProjectDetail ... │ │
│ └──────────────────┘ │
└──────────────────────┘
```

### Link (a 태그 대신)
- `<Link to="/">`는 화면에서 `<a>` 태그로 보이지만, 누르면 **페이지를 새로 불러오지 않고** React가 화면만 바꾼다. 그래서 빠르다.
- 사이트 안에서 이동할 때는 `Link`, 외부 사이트(GitHub 등)로 갈 때는 일반 `<a href>`를 쓴다.
- 쓰인 곳: `src/components/Header.jsx`

### 훅(Hook)과 useParams
- **훅**: `use`로 시작하는 React 함수. 컴포넌트 안에서 React의 기능(주소 정보, 상태 등)을 꺼내 쓸 때 부른다.
  - 규칙: 컴포넌트 함수의 맨 위에서만 부른다 (if문이나 반복문 안에서 X).
- **useParams()**: 주소의 변수 자리(`:id`) 값을 꺼낸다.
```jsx
const { id } = useParams()   // /projects/black-gold → id = "black-gold"
```
- 쓰인 곳: `src/pages/ProjectDetail.jsx`

### import / export (파일 나누기)
- 컴포넌트마다 파일을 따로 만들고, `export default`로 내보내고 `import`로 가져온다.
- 폴더 규칙: 주소 하나에 해당하는 화면은 `pages/`, 여러 곳에서 쓰는 부품은 `components/`.

---

## 3단계: 데이터

### 화면과 데이터 분리
- 내용(프로젝트, 프로필)은 `src/data/*.json`에, 그리는 방법은 컴포넌트에 둔다.
- 프로젝트를 추가할 때는 JSON만 고치면 화면이 알아서 늘어난다. 서버로 치면 "설정·데이터 파일"과 "로직"을 나누는 것과 같다.

### JSON 불러오기
```jsx
import projects from '../data/projects.json'   // 배열이 그대로 변수에 들어온다
```
- Vite가 JSON 파일을 JavaScript 값으로 바꿔 준다. 별도 요청(fetch) 없이 빌드할 때 포함된다.
- 쓰인 곳: `src/pages/Home.jsx`, `src/pages/ProjectDetail.jsx`

### props (부품에 값 넘기기)
- 컴포넌트에 HTML 속성처럼 값을 넘기는 것. 함수의 **매개변수**와 같다.
```jsx
<ProjectCard project={p} />                // 넘기는 쪽
function ProjectCard({ project }) { ... }  // 받는 쪽
```
- 같은 `ProjectCard`에 다른 `project`를 넘기면 다른 카드가 된다. 그래서 카드를 한 번만 만들어도 여러 번 찍어 낼 수 있다.
- 쓰인 곳: `src/components/ProjectCard.jsx`, `ProjectListItem.jsx`

### 배열 map으로 반복해서 그리기 + key
```jsx
{projects.map((p) => (
  <ProjectCard key={p.id} project={p} />
))}
```
- 데이터 배열을 컴포넌트 배열로 바꾼다. 항목이 3개면 카드 3개, 10개면 10개.
- **key**: 반복해서 그릴 때 각 항목에 붙이는 고유 이름. React가 "어떤 항목이 바뀌었는지" 구분하는 데 쓴다. 겹치지 않는 값(`id`)을 쓴다.
- `filter`(골라내기), `find`(하나 찾기)는 일반 JavaScript 배열 함수다.

### 조건부 렌더링
- 조건에 따라 보여주거나 숨기는 것.
```jsx
{project.github && <a href={project.github}>GitHub ↗</a>}   // 값이 있을 때만 보여줌
if (!project) { return <p>없음</p> }                         // 아예 다른 화면을 돌려줌
```
- 쓰인 곳: `ProjectCard.jsx`, `ProjectDetail.jsx`

### JSX 안의 { } 와 템플릿 문자열
- `{project.title.ko}`: 값을 화면에 넣는다.
- `` to={`/projects/${project.id}`} ``: 백틱(`` ` ``) 안에 `${ }`로 값을 끼워 문자열을 만든다.

---

## 4단계: 언어 전환

### state (바뀌는 값)와 useState
- **state**: 컴포넌트가 기억하는 "바뀌는 값". state가 바뀌면 React가 그 값을 쓰는 화면을 **자동으로 다시 그린다**.
- 일반 변수는 바꿔도 화면이 안 바뀐다. 화면에 반영돼야 하는 값은 state로 둔다.
```jsx
const [lang, setLang] = useState('ko')   // [현재 값, 바꾸는 함수] = useState(처음 값)
setLang('en')                            // 값을 바꾸면 → 화면이 다시 그려짐
```
- 쓰인 곳: `src/i18n/LanguageContext.jsx` (현재 언어)

### 이벤트 처리 (onClick)
```jsx
<button onClick={() => setLang('en')}>EN</button>   // 누르면 이 함수 실행
```
- HTML의 `onclick`과 같지만, 문자열이 아니라 **함수**를 넘긴다.
- 쓰인 곳: `src/components/LanguageToggle.jsx`

### Context (앱 전체 공용 값)
- props는 부모에서 자식으로 한 칸씩만 전달된다. 언어처럼 **모든 곳에서 필요한 값**을 props로 넘기면 모든 컴포넌트를 거쳐야 해서 번거롭다.
- Context는 앱 전체가 함께 쓰는 공용 저장소. 서버로 치면 전역 설정·싱글톤에 가깝다.
```
LanguageProvider (언어 값을 가지고 있음, 앱 전체를 감쌈)
 └ App
    ├ Header → LanguageToggle   ← useLanguage()로 꺼내서 바꿈
    └ Home → ProjectCard        ← useLanguage()로 꺼내서 읽음
```
- 만들기: `createContext()` → `<Context.Provider value={...}>`로 감싸기 → `useContext()`로 꺼내기
- 이 프로젝트에서는 `useLanguage()`라는 훅으로 한 번 더 감쌌다. 쓰는 쪽은 `const { t, pick } = useLanguage()`만 알면 된다.
- 쓰인 곳: `src/i18n/LanguageContext.jsx`, `src/App.jsx`

### children
- `<LanguageProvider> ... </LanguageProvider>` 처럼 컴포넌트 태그 **사이에 넣은 내용**이 `children` props로 들어온다.
- 감싸는 역할만 하는 컴포넌트(Provider, Layout 등)에서 쓴다.

### useEffect (그리고 난 뒤 할 일)
- 화면을 그린 **다음에** 실행할 일을 적는다. 브라우저 저장, 타이머, 외부와의 연결처럼 "화면 그리기 밖의 일"에 쓴다.
```jsx
useEffect(() => {
  localStorage.setItem('lang', lang)   // 할 일
}, [lang])                             // lang이 바뀔 때마다 다시 실행
```
- 두 번째 인자 `[ ]`: "이 값이 바뀌면 다시 실행해라" 목록.

### localStorage
- 브라우저에 작은 값을 저장하는 공간 (React가 아니라 브라우저 기능). 창을 닫아도 남는다.
- `localStorage.setItem('lang', 'en')` / `localStorage.getItem('lang')`
- 여기서는 선택한 언어를 기억해서 다음 방문 때 그대로 보여주는 데 쓴다.

### t()와 pick() (이 프로젝트에서 만든 함수)
| 함수 | 쓰는 곳 | 예시 |
|---|---|---|
| `t('키')` | 고정 문구 (`src/i18n/ko.json`, `en.json`) | `t('nav.about')` → "소개" / "about" |
| `pick(값)` | 데이터 내용 (`{ko, en}`) | `pick(project.title)` → 현재 언어 쪽 제목 |
- 문구를 추가하려면 `ko.json`과 `en.json`에 **같은 키**로 둘 다 넣는다. 한쪽에 없으면 키 이름이 그대로 보인다.
