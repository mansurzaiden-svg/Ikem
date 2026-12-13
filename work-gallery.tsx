"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { photos } from "@/lib/content"
import { cn } from "@/lib/utils"
import { SectionHeading } from "./section-heading"

type Filter = "all" | "equipment" | "installation"

export function WorkGallery() {
  const { t } = useLanguage()
  const w = t.work
  const [filter, setFilter] = useState<Filter>("all")
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const items = w.items.filter((i) => filter === "all" || i.category === filter)

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback(
    (dir: number) => setOpenIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (openIndex !== null && !d.open) d.showModal()
    if (openIndex === null && d.open) d.close()
  }, [openIndex])

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [openIndex, step])

  const current = openIndex !== null ? items[openIndex] : null

  return (
    <section id="work" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={w.eyebrow} title={w.title} lead={w.lead} />
          <div role="group" className="flex shrink-0 gap-1 self-start rounded-full bg-secondary p-1">
            {(Object.keys(w.filters) as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn("min-h-11 rounded-full px-4 text-sm font-semibold", filter === f ? "gloss" : "text-foreground/70")}
              >
                {w.filters[f]}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:auto-rows-[260px] lg:grid-cols-3">
          {items.map((item, i) => {
            const tall = item.photo === "frame"
            return (
              <li key={item.photo} className={cn(tall && "row-span-2", i === 0 && !tall && "lg:col-span-2")}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className="group relative block size-full overflow-hidden rounded-[1.6rem] bg-accent text-left"
                >
                  <Image
                    src={photos[item.photo].src || "/placeholder.svg"}
                    alt={item.caption}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="glass absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                    <span className="text-sm font-semibold leading-snug">{item.caption}</span>
                    <Expand className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="sr-only">{w.open}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={current?.caption}
        className="m-auto max-h-[92vh] w-[min(1100px,94vw)] rounded-[1.6rem] bg-foreground p-0 text-background backdrop:bg-foreground/80 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure className="flex flex-col">
            <div className="relative h-[70vh] w-full">
              <Image src={photos[current.photo].src || "/placeholder.svg"} alt={current.caption} fill sizes="94vw" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-3 p-3 pl-5">
              <span className="text-sm font-medium">{current.caption}</span>
              <span className="flex gap-2">
                <IconBtn label={w.prev} onClick={() => step(-1)}>
                  <ChevronLeft className="size-5" />
                </IconBtn>
                <IconBtn label={w.next} onClick={() => step(1)}>
                  <ChevronRight className="size-5" />
                </IconBtn>
                <IconBtn label={w.close} onClick={close}>
                  <X className="size-5" />
                </IconBtn>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-full bg-background/15 text-background hover:bg-background/25"
    >
      {children}
    </button>
  )
}
