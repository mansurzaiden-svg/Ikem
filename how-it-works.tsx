"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useEffect, useState } from "react"
import { ArrowRight, Info, Pause, Play, RotateCcw } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { photos, stageOrder, type StageId } from "@/lib/content"
import { cn } from "@/lib/utils"
import { SectionHeading } from "../section-heading"

const ProcessScene = dynamic(() => import("./process-scene"), {
  ssr: false,
  loading: () => <SceneMessage>…</SceneMessage>,
})

function SceneMessage({ children }: { children: React.ReactNode }) {
  return <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">{children}</div>
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas")
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"))
  } catch {
    return false
  }
}

export function HowItWorks() {
  const { t } = useLanguage()
  const h = t.how
  const [active, setActive] = useState<StageId>("activation")
  const [playing, setPlaying] = useState(false)
  const [resetSignal, setResetSignal] = useState(0)
  const [webgl, setWebgl] = useState<boolean | null>(null)

  useEffect(() => setWebgl(hasWebGL()), [])

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setActive((current) => {
        const i = stageOrder.indexOf(current)
        if (i >= stageOrder.length - 1) {
          setPlaying(false)
          return current
        }
        return stageOrder[i + 1]
      })
    }, 3200)
    return () => window.clearInterval(id)
  }, [playing])

  const startOrStop = () => {
    if (playing) {
      setPlaying(false)
      return
    }
    if (active === stageOrder[stageOrder.length - 1]) setActive(stageOrder[0])
    setPlaying(true)
  }

  const select = (id: StageId) => {
    setPlaying(false)
    setActive(id)
  }

  const stage = h.stages[active]
  const index = stageOrder.indexOf(active)
  const labels = Object.fromEntries(stageOrder.map((id) => [id, h.stages[id].short])) as Record<StageId, string>

  return (
    <section id="how" className="sky py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:px-6">
        <SectionHeading eyebrow={h.eyebrow} title={h.title} lead={h.lead} />

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="glass relative flex flex-col overflow-hidden rounded-[2rem]">
            <div className="relative h-[58vh] min-h-80 w-full md:h-[540px]">
              {webgl === false ? (
                <SceneMessage>
                  <span className="flex max-w-sm flex-col gap-2">
                    <strong className="font-display text-lg text-foreground">{h.fallbackTitle}</strong>
                    {h.fallbackText}
                  </span>
                </SceneMessage>
              ) : webgl ? (
                <ProcessScene active={active} onSelect={select} resetSignal={resetSignal} labels={labels} feedLabel={h.feed} />
              ) : (
                <SceneMessage>{h.loading}</SceneMessage>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-background/70 p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={startOrStop}
                  className="gloss inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
                >
                  {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                  {playing ? h.stop : h.start}
                </button>
                <button
                  type="button"
                  onClick={() => setResetSignal((n) => n + 1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-background/80 px-4 text-sm font-semibold"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  {h.reset}
                </button>
              </div>
              <p className="px-1 text-xs text-muted-foreground">{h.hint}</p>
            </div>
          </div>

          <aside aria-live="polite" className="glass flex flex-col gap-5 rounded-[2rem] p-5 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {index + 1} / {stageOrder.length}
              </span>
              {stage.optional && (
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold">{h.optional}</span>
              )}
            </div>
            <h3 className="text-balance text-2xl font-extrabold tracking-tight">{stage.name}</h3>
            {stage.photo && (
              <figure className="flex flex-col gap-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-accent">
                  <Image
                    src={photos[stage.photo].src || "/placeholder.svg"}
                    alt={stage.photoCaption ?? stage.name}
                    fill
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="object-cover"
                  />
                  <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                    {t.tech.photoNote}
                  </span>
                </div>
                <figcaption className="text-xs text-muted-foreground">{stage.photoCaption}</figcaption>
              </figure>
            )}
            <dl className="flex flex-col gap-4 text-sm leading-relaxed">
              <Row term={h.labels.what} value={stage.what} />
              <Row term={h.labels.why} value={stage.why} />
              <div className="grid gap-3 rounded-2xl bg-secondary p-4">
                <Row term={h.labels.input} value={stage.input} />
                <Row term={h.labels.output} value={stage.output} />
              </div>
              <div className="flex gap-2 font-medium">
                <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="sr-only">{h.labels.next}: </span>
                  {stage.next}
                </span>
              </div>
            </dl>
          </aside>
        </div>

        <nav aria-label={h.stagesTitle}>
          <ol className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:px-0">
            {stageOrder.map((id, i) => (
              <li key={id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => select(id)}
                  aria-current={active === id ? "step" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
                    active === id ? "gloss" : i < index ? "bg-secondary" : "glass",
                  )}
                >
                  <span className="text-xs opacity-80">{i + 1}</span>
                  {h.stages[id].short}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <p className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {h.conceptual}
        </p>
      </div>
    </section>
  )
}

function Row({ term, value }: { term: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-xs font-bold uppercase tracking-wider text-primary">{term}</dt>
      <dd>{value}</dd>
    </div>
  )
}
