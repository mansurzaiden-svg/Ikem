import { cn } from "@/lib/utils"

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="gloss flex size-9 items-center justify-center rounded-full font-display text-sm font-extrabold"
      >
        IK
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-lg font-extrabold tracking-tight", inverted ? "text-background" : "text-foreground")}>
          IKEM
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.22em]",
            inverted ? "text-background/80" : "text-primary",
          )}
        >
          Technologies
        </span>
      </span>
    </span>
  )
}
