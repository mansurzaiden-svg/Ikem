"use client"

import Image from "next/image"
import { useState } from "react"
import { AlertCircle, Check } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { photos } from "@/lib/content"
import { cn } from "@/lib/utils"
import { SectionHeading } from "./section-heading"

export function TechnologiesSection() {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState(t.tech.items[0].id)
  const [level, setLevel] = useState<"simple" | "technical">("simple")
  const item = t.tech.items.find((i) => i.id === activeId) ?? t.tech.items[0]
  const photo = item.photo ? photos[item.photo] : null
  const L = t.tech.labels

  return (
    <section id="technologies" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <SectionHeading eyebrow={t.tech.eyebrow} title={t.tech.title} lead={t.tech.lead} />

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label={t.tech.eyebrow} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {t.tech.items.map((tech) => {
              const active = tech.id === item.id
              return (
                <button
                  key={tech.id}
                  role="tab"
                  type="button"
                  id={`tab-${tech.id}`}
                  aria-selected={active}
                  aria-controls="tech-panel"
                  onClick={() => setActiveId(tech.id)}
                  className={cn(
                    "flex min-h-14 shrink-0 flex-col items-start justify-center gap-0.5 rounded-2xl px-4 py-3 text-left transition-colors lg:w-full",
                    active ? "gloss" : "bg-secondary hover:bg-accent",
                  )}
                >
                  <span className={cn("text-[11px] font-semibold uppercase tracking-wider", active ? "text-background/85" : "text-primary")}>
                    {tech.tag}
                  </span>
                  <span className="whitespace-nowrap text-sm font-bold lg:whitespace-normal">{tech.name}</span>
                </button>
              )
            })}
          </div>

          <article id="tech-panel" role="tabpanel" aria-labelledby={`tab-${item.id}`} className="glass flex flex-col gap-8 rounded-[2rem] p-5 md:p-8">
            <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{item.tag}</span>
                <h3 className="text-balance text-2xl font-extrabold tracking-tight md:text-3xl">{item.name}</h3>
              </div>
              <div role="group" className="flex shrink-0 rounded-full bg-secondary p-1">
                {(["simple", "technical"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={level === lvl}
                    onClick={() => setLevel(lvl)}
                    className={cn(
                      "min-h-10 rounded-full px-4 text-sm font-semibold transition-colors",
                      level === lvl ? "gloss" : "text-foreground/70",
                    )}
                  >
                    {lvl === "simple" ? t.tech.simpleLabel : t.tech.technicalLabel}
                  </button>
                ))}
              </div>
            </header>

            <div className={cn("grid gap-6", photo && "md:grid-cols-[1.1fr_1fr]")}>
              <p className="text-pretty text-base leading-relaxed md:text-lg">{level === "simple" ? item.simple : item.technical}</p>
              {photo && (
                <figure className="flex flex-col gap-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-accent">
                    <Image
                      src={photo.src || "/placeholder.svg"}
                      alt={item.photoCaption ?? item.name}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="object-cover"
                    />
                    <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                      {t.tech.photoNote}
                    </span>
                  </div>
                  <figcaption className="text-sm text-muted-foreground">{item.photoCaption}</figcaption>
                </figure>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <InfoBlock title={L.problem}>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.problem}</p>
              </InfoBlock>
              <InfoBlock title={L.feedstock}>
                <List items={item.feedstock} />
              </InfoBlock>
              <InfoBlock title={L.process}>
                <ol className="flex flex-col gap-2">
                  {item.process.map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm leading-relaxed">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-foreground">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </InfoBlock>
              <div className="flex flex-col gap-6">
                <InfoBlock title={L.outputs}>
                  <ul className="flex flex-wrap gap-2">
                    {item.outputs.map((o) => (
                      <li key={o} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium">
                        {o}
                      </li>
                    ))}
                  </ul>
                </InfoBlock>
                <InfoBlock title={L.value}>
                  <List items={item.value} />
                </InfoBlock>
              </div>
            </div>

            {item.confirm && (
              <aside className="flex gap-3 rounded-2xl border border-dashed border-primary/40 bg-background/60 p-4 text-sm leading-relaxed">
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <p>
                  <strong className="font-semibold">{L.confirm}: </strong>
                  {item.confirm}
                </p>
              </aside>
            )}
          </article>
        </div>
      </div>
    </section>
  )
}

function InfoBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-xs font-bold uppercase tracking-wider text-primary">{title}</h4>
      {children}
    </div>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((i) => (
        <li key={i} className="flex gap-2 text-sm leading-relaxed">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  )
}
