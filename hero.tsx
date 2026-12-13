"use client"

import Image from "next/image"
import { ArrowDown, ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { photos } from "@/lib/content"

const bubbles = [
  { left: "6%", size: 18, duration: 14, delay: 0 },
  { left: "18%", size: 10, duration: 11, delay: 3 },
  { left: "34%", size: 26, duration: 18, delay: 6 },
  { left: "62%", size: 12, duration: 12, delay: 1 },
  { left: "78%", size: 22, duration: 16, delay: 4 },
  { left: "90%", size: 9, duration: 10, delay: 7 },
]

export function Hero() {
  const { t } = useLanguage()
  return (
    <section id="home" className="sky relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {bubbles.map((b, i) => (
          <span
            key={i}
            className="bubble"
            style={{ left: b.left, width: b.size, height: b.size, animationDuration: `${b.duration}s`, animationDelay: `${b.delay}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 md:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="reveal flex flex-col gap-6">
          <span className="eyebrow">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-leaf" />
            {t.hero.eyebrow}
          </span>
          <h1 className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {t.hero.title}
          </h1>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{t.hero.lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#technologies"
              className="gloss inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold"
            >
              {t.hero.ctaPrimary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="glass inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold"
            >
              {t.hero.ctaSecondary}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="reveal relative" style={{ animationDelay: "0.15s" }}>
          <div className="glass relative overflow-hidden rounded-[2rem] p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem]">
              <Image
                src={photos.mobile.src || "/placeholder.svg"}
                alt={t.hero.photoCaption}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background/40 to-transparent"
              />
            </div>
          </div>
          <figcaption className="mt-3 px-2 text-sm text-muted-foreground">{t.hero.photoCaption}</figcaption>
        </figure>
      </div>

      <dl className="relative mx-auto mt-12 grid max-w-6xl gap-3 px-4 sm:grid-cols-3 md:px-6">
        {t.hero.facts.map((f) => (
          <div key={f.label} className="glass flex flex-col gap-1 rounded-2xl px-5 py-4">
            <dt className="order-2 text-sm leading-snug text-muted-foreground">{f.label}</dt>
            <dd className="order-1 font-display text-2xl font-extrabold text-primary">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
