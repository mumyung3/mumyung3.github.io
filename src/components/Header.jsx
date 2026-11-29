// 개념: Link → docs/react-concepts.md
// 사이트 맨 위 헤더. 로고를 누르면 메인으로, 메뉴를 누르면 메인의 해당 섹션으로 간다.
import { Link } from 'react-router'

const menu = [
  { href: '/#about', label: 'about' },
  { href: '/#skills', label: 'skills' },
  { href: '/#projects', label: 'projects' },
  { href: '/#contact', label: 'contact' },
]

function Header() {
  return (
    <header>
      <Link to="/">~/kwon-daehwan</Link>
      <nav>
        {/* TODO(5단계): 새로고침 없이 부드럽게 스크롤 이동 */}
        {menu.map((m) => (
          <a key={m.href} href={m.href}>{m.label}</a>
        ))}
      </nav>
      {/* TODO(4단계): 언어 전환 토글 */}
    </header>
  )
}

export default Header
