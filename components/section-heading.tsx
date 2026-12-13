import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
  align = "left",
}: {
  eyebrow: string
  title: string
  lead?: string
  className?: string
  align?: "left" | "center"
}) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-4", align === "center" && "mx-auto items-center text-center", className)}>
      <span className="eyebrow">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-leaf" />
        {eyebrow}
      </span>
      <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</h2>
      {lead && <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{lead}</p>}
    </div>
  )
}
