// 개념: Context, useState, useEffect, localStorage → docs/react-concepts.md
// 현재 언어(ko / en)를 앱 전체가 함께 쓰는 공용 저장소.
import { createContext, useContext, useEffect, useState } from 'react'
import ko from './ko.json'
import en from './en.json'

const dictionaries = { ko, en }
const STORAGE_KEY = 'lang'

const LanguageContext = createContext(null)

// 앱 전체를 감싸서 언어 값을 아래 모든 컴포넌트에 나눠 준다
export function LanguageProvider({ children }) {
  // 처음 값: 브라우저에 저장된 언어가 있으면 그것, 없으면 한국어
  const [lang, setLang] = useState(() => localStorage.getItem(STORAGE_KEY) || 'ko')

  // 언어가 바뀔 때마다 브라우저에 저장하고, <html lang>도 맞춘다
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  // 고정 문구: t('nav.about') → "소개" / "about"
  const t = (key) =>
    key.split('.').reduce((obj, k) => obj?.[k], dictionaries[lang]) ?? key

  // 데이터 내용: pick({ ko: '...', en: '...' }) → 현재 언어 쪽 (없으면 한국어)
  const pick = (value) => value?.[lang] ?? value?.ko ?? ''

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  )
}

// 컴포넌트에서 꺼내 쓰는 훅: const { t, pick } = useLanguage()
export function useLanguage() {
  return useContext(LanguageContext)
}
