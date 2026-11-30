// 없는 주소로 들어왔을 때 보여주는 페이지
import { Link } from 'react-router'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function NotFound() {
  const { t } = useLanguage()

  return (
    <section>
      <p>$ cd ???</p>
      <h2>{t('notFound.title')}</h2>
      <Link to="/">{t('common.backHome')}</Link>
    </section>
  )
}

export default NotFound
