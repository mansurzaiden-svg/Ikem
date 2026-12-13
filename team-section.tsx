"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/i18n"
import { SectionHeading } from "./section-heading"

const portraits: ({ src: string; position: string } | null)[] = [
  { src: "/images/team/mariyam.jpg", position: "78% 30%" },
  { src: "/images/team/uteshkali.jpg", position: "72% 25%" },
]

export function TeamSection() {
  const { t } = useLanguage()
  return (
    <section id="team" className="bg-secondary/60 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <SectionHeading eyebrow={t.team.eyebrow} title={t.team.title} />
        <div className="grid gap-6 md:grid-cols-2">
          {t.team.members.map((m, i) => {
            const portrait = portraits[i]
            return (
              <article key={m.name} className="glass flex flex-col gap-6 rounded-[2rem] p-3 sm:flex-row sm:items-stretch">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.6rem] bg-accent sm:w-56 sm:shrink-0">
                  {portrait ? (
                    <Image
                      src={portrait.src || "/placeholder.svg"}
                      alt={m.name}
                      fill
                      sizes="(min-width: 640px) 224px, 100vw"
                      className="object-cover"
                      style={{ objectPosition: portrait.position }}
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
                      <span className="font-display text-5xl font-extrabold text-primary/70" aria-hidden="true">
                        {m.initials}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {t.team.photoPending}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-center gap-3 px-3 pb-4 sm:py-4 sm:pr-5">
                  <h3 className="text-2xl font-extrabold tracking-tight">{m.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wider text-primary">{m.role}</p>
                  <p className="leading-relaxed text-muted-foreground">{m.bio}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
