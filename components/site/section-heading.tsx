import { cn } from "@/lib/utils"
import { Reveal } from "./reveal"

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  align?: "left" | "center"
  dark?: boolean
  className?: string
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow", dark && "text-gold-400")}>{eyebrow}</p>
      <h2 className={cn("heading-lg mt-4", dark ? "text-ivory" : "text-ink")}>{title}</h2>
      {intro && <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/60" : "text-ink/60")}>{intro}</p>}
    </Reveal>
  )
}
