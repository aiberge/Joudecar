import Image from "next/image"
import { ImageIcon } from "lucide-react"
import type { SiteImage } from "@/lib/images"
import { cn } from "@/lib/utils"

type PhotoProps = {
  image: SiteImage
  className?: string
  sizes?: string
  priority?: boolean
  /** Dark placeholder (for dark sections / hero) */
  tone?: "dark" | "light"
}

/**
 * Renders a site photo with `fill` (the parent must be `relative` and sized).
 * While the photo is pending, shows a refined gradient placeholder that
 * names the prompt to use.
 */
export function Photo({ image, className, sizes = "100vw", priority, tone = "light" }: PhotoProps) {
  if (image.src) {
    return <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />
  }
  return (
    <div
      role="img"
      aria-label={image.alt}
      className={cn(
        "grain absolute inset-0 flex items-end",
        tone === "dark"
          ? "bg-[radial-gradient(120%_80%_at_70%_30%,#3a3121_0%,#141210_45%,#0a0a0b_100%)]"
          : "bg-[radial-gradient(120%_80%_at_70%_30%,#f1e7d2_0%,#e2ded6_55%,#d6d0c4_100%)]",
        className,
      )}
    >
      <span
        className={cn(
          "m-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium",
          tone === "dark" ? "bg-white/10 text-white/60" : "bg-black/5 text-black/50",
        )}
      >
        <ImageIcon className="h-3.5 w-3.5" /> Image à venir · prompt #{image.prompt}
      </span>
    </div>
  )
}
