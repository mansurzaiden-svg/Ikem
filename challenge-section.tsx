"use client"

import Image from "next/image"
import { ArrowDown, Droplets, Factory, Recycle, Sprout } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { photos } from "@/lib/content"
import { SectionHeading } from "./section-heading"

const pointIcons = [Factory, Droplets, Sprout, Recycle]

export function ChallengeSection() {
  const { t } = useLanguage()
  const c = t.challenge
  const photo = photos.sludge

  return (
    <section id="challenge" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />

        <figure className="flex flex-col gap-3">
          <div className="relative overflow-hidden rounded-[1.6rem] bg-accent">
            <Image
              src={photo.src || "/placeholder.svg"}
              alt={c.photoAlt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="h-auto w-full object-cover"
            />
            <span className="glass absolute left-3 top-3 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              {c.photoBadge}
            </span>
          </div>
          <figcaption className="text-pretty text-sm leading-relaxed text-muted-foreground">{c.photoCaption}</figcaption>
        </figure>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.points.map((p, i) => {
            const Icon = pointIcons[i]
            return (
              <li key={p.title} className="flex flex-col gap-3 rounded-3xl bg-secondary p-6">
                <span className="gloss flex size-11 items-center justify-center rounded-full">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold leading-snug">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            )
          })}
        </ul>

        <div className="glass flex flex-col gap-5 rounded-3xl p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <p className="text-pretty text-lg font-semibold leading-relaxed md:max-w-2xl">{c.transition}</p>
          <a
            href="#how"
            className="gloss inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full px-5 text-sm font-semibold md:self-auto"
          >
            {c.cta}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
