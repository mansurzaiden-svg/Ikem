"use client"

import { useLanguage } from "@/lib/i18n"
import type { Lang } from "@/lib/content"
import { cn } from "@/lib/utils"

const langs: Lang[] = ["ru", "en"]

export function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage()
  return (
    <div role="group" aria-label={t.nav.language} className="glass flex h-11 items-center rounded-full p-1">
      {langs.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "h-9 min-w-11 rounded-full px-3 text-xs font-bold uppercase tracking-wider transition-colors",
            lang === l ? "gloss" : "text-foreground/70 hover:text-foreground",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  )
}
