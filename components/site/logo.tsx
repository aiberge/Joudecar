import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({ variant = "light", className }: { variant?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" aria-label="Joude Car — accueil" className={cn("inline-flex items-center", className)}>
      <Image
        src={variant === "light" ? "/brand/logo-light.png" : "/brand/logo-dark.png"}
        alt="Joude Car"
        width={420}
        height={111}
        priority
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  )
}
