"use client"

import { BadgeCheck, Factory, Truck } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { SectionHeading } from "./section-heading"

const areaIcons = [Factory, Truck]

export function AboutSection() {
  const { t } = useLanguage()
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
          {t.about.paragraphs.map((p) => (
            <p key={p} className="text-pretty leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-bold">{t.about.areasTitle}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.about.areas.map((a, i) => {
              const Icon = areaIcons[i]
              return (
                <article key={a.title} className="flex flex-col gap-3 rounded-3xl bg-secondary p-6">
                  <span className="gloss flex size-11 items-center justify-center rounded-full">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h4 className="text-lg font-bold">{a.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{a.text}</p>
                </article>
              )
            })}
          </div>

          <div className="rounded-3xl border border-border p-6">
            <h3 className="mb-4 text-lg font-bold">{t.about.proofTitle}</h3>
            <ul className="flex flex-col gap-3">
              {t.about.proof.map((p) => (
                <li key={p} className="flex gap-3 text-sm leading-relaxed">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
