// 개념: Link → docs/react-concepts.md
// 사이트 맨 위 헤더. 로고를 누르면 메인으로, 메뉴를 누르면 메인의 해당 섹션으로 간다.
import { Link } from 'react-router'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import LanguageToggle from './LanguageToggle.jsx'

const menu = ['about', 'skills', 'projects', 'contact']

function Header() {
  const { t } = useLanguage()

  return (
    <header>
      <Link to="/">~/kwon-daehwan</Link>
      <nav>
        {/* TODO(5단계): 새로고침 없이 부드럽게 스크롤 이동 */}
        {menu.map((id) => (
          <a key={id} href={`/#${id}`}>{t(`nav.${id}`)}</a>
        ))}
      </nav>
      <LanguageToggle />
    </header>
  )
}

export default Header
