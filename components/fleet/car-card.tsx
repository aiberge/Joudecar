"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, Fuel, Gauge, Users } from "lucide-react"
import { carImage, formatMAD, type Car } from "@/lib/cars"
import { cn } from "@/lib/utils"

export function CarCard({ car, query, className, priority }: { car: Car; query?: string; className?: string; priority?: boolean }) {
  const href = `/flotte/${car.slug}${query ? `?${query}` : ""}`
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group relative", className)}
    >
      <Link href={href} className="block rounded-[28px] bg-white p-2 shadow-[0_1px_0_rgba(10,10,11,0.04)] ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgba(10,10,11,0.35)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-gradient-to-b from-ivory-300 to-ivory-400/70">
          <div className="absolute left-4 top-4 z-10 flex gap-1.5">
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur">{car.category}</span>
            {car.featured && <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-gold-300">Populaire</span>}
          </div>
          <Image
            src={carImage(car)}
            alt={`${car.name} — location à Oujda`}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            className="object-contain p-6 mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </div>
        <div className="px-4 pb-4 pt-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">{car.brand}</p>
              <h3 className="mt-1 font-display text-2xl leading-tight text-ink">{car.name.replace(car.brand + " ", "")}</h3>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/10 transition-all duration-300 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-ink/55">
            <li className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5" />{car.transmission}</li>
            <li className="flex items-center gap-1.5"><Fuel className="h-3.5 w-3.5" />{car.fuel}</li>
            <li className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{car.seats} places</li>
          </ul>
          <div className="mt-5 flex items-end justify-between border-t border-dashed border-ink/10 pt-4">
            <span className="text-xs text-ink/45">À partir de</span>
            <p className="text-ink">
              <span className="font-display text-2xl">{formatMAD(car.price)}</span>
              <span className="text-sm text-ink/45"> / jour</span>
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
