// 언어 전환 토글 [KO | EN]. 누르면 앱 전체의 언어가 바뀐다.
import { useLanguage } from '../i18n/LanguageContext.jsx'

const options = [
  { code: 'ko', label: 'KO' },
  { code: 'en', label: 'EN' },
]

function LanguageToggle() {
  const { lang, setLang } = useLanguage()

  return (
    <div role="group" aria-label="Language">
      [
      {options.map((o, i) => (
        <span key={o.code}>
          {i > 0 && ' | '}
          <button
            type="button"
            onClick={() => setLang(o.code)}
            aria-pressed={lang === o.code}
          >
            {o.label}
          </button>
        </span>
      ))}
      ]
    </div>
  )
}

export default LanguageToggle
