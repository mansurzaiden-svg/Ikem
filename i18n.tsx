"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { content, type Content, type Lang } from "./content"

type LanguageContextValue = {
  lang: Lang
  t: Content
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru")

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem("ikem-lang", next)
    } catch {}
  }, [])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ikem-lang")
      if (saved === "ru" || saved === "en") setLangState(saved)
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => ({ lang, t: content[lang], setLang }), [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
