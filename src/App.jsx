// 개념: 라우터(Router), Routes / Route → docs/react-concepts.md
// 주소(URL)와 페이지를 연결하는 "지도". 페이지를 추가하려면 여기에 <Route>를 한 줄 넣는다.
import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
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
  )
}

export default App
