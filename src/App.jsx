// 개념: 라우터(Router), Routes / Route → docs/react-concepts.md
// 주소(URL)와 페이지를 연결하는 "지도". 페이지를 추가하려면 여기에 <Route>를 한 줄 넣는다.
import { BrowserRouter, Routes, Route } from 'react-router'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    // 언어 저장소가 앱 전체를 감싼다 → 어느 페이지에서든 현재 언어를 꺼내 쓸 수 있다
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          {/* Layout(공통 헤더)이 아래 페이지들을 감싼다 */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
