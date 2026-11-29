// 개념: Outlet(레이아웃) → docs/react-concepts.md
// 모든 페이지에 공통으로 들어가는 틀. 헤더는 고정, <Outlet /> 자리에 현재 페이지가 들어온다.
import { Outlet } from 'react-router'
import Header from './Header.jsx'

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      {/* TODO: 공통 푸터 */}
    </>
  )
}

export default Layout
