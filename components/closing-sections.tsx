"use client"

import { Award, ExternalLink, Globe, Handshake, Mail, MapPin, Phone, Recycle } from "lucide-react"
import { useLanguage } from "@/lib/i18n"
import { contact } from "@/lib/content"
import { Logo } from "./logo"
import { SectionHeading } from "./section-heading"

export function ApproachSection() {
  const { t } = useLanguage()
  const a = t.approach
  return (
    <section id="approach" className="bg-secondary/60 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} lead={a.lead} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {a.points.map((p) => (
            <li key={p.title} className="glass flex flex-col gap-3 rounded-3xl p-6">
              <Recycle className="size-6 text-primary" aria-hidden="true" />
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-muted-foreground">{a.note}</p>
      </div>
    </section>
  )
}

export function PartnersSection() {
  const { t } = useLanguage()
  const p = t.partners
  return (
    <section id="partners" className="py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:px-6">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} />
        <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
          <article className="flex flex-col gap-4 rounded-3xl bg-foreground p-6 text-background md:p-8">
            <Handshake className="size-7 text-leaf" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider text-background/80">{p.partnerLabel}</span>
            <h3 className="text-2xl font-extrabold">{p.partnerName}</h3>
            <p className="leading-relaxed text-background/85">{p.partnerText}</p>
          </article>
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">{p.recognitionLabel}</span>
            {p.recognition.map((r) => {
              const body = (
                <>
                  <Award className="size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="font-bold">{r.name}</span>
                    <span className="text-sm text-muted-foreground">{r.text}</span>
                  </span>
                  {"href" in r && r.href && <ExternalLink className="size-4 shrink-0 text-primary" aria-hidden="true" />}
                </>
              )
              return "href" in r && r.href ? (
                <a
                  key={r.name}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex items-start gap-4 rounded-3xl p-5 transition-colors hover:bg-accent"
                >
                  {body}
                </a>
              ) : (
                <div key={r.name} className="glass flex items-start gap-4 rounded-3xl p-5">
                  {body}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactsSection() {
  const { t } = useLanguage()
  const c = t.contacts
  const rows = [
    { icon: Phone, label: c.phone, value: contact.phoneDisplay, href: `tel:${contact.phone}` },
    { icon: Mail, label: c.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: Globe, label: c.website, value: contact.websiteDisplay, href: contact.website },
    { icon: MapPin, label: c.location, value: c.locationValue },
  ]
  return (
    <section id="contacts" className="sky py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${contact.email}`} className="gloss inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold">
              <Mail className="size-4" aria-hidden="true" />
              {c.write}
            </a>
            <a href={`tel:${contact.phone}`} className="glass inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold">
              <Phone className="size-4" aria-hidden="true" />
              {c.call}
            </a>
          </div>
        </div>
        <ul className="glass flex flex-col rounded-[2rem] p-2">
          {rows.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">{label}</span>
                  <span className="text-base font-semibold">{value}</span>
                </span>
              </>
            )
            return (
              <li key={label}>
                {href ? (
                  <a href={href} className="flex min-h-16 items-center gap-4 rounded-3xl px-4 py-3 hover:bg-background/70">
                    {inner}
                  </a>
                ) : (
                  <div className="flex min-h-16 items-center gap-4 px-4 py-3">{inner}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const { t } = useLanguage()
  return (
    <footer className="bg-foreground py-10 text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between md:px-6">
        <Logo inverted />
        <p className="font-display text-lg font-bold">{t.footer.tagline}</p>
        <p className="text-sm text-background/80">
          {"© "}
          {new Date().getFullYear()} {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
