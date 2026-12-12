"use client"

import { useMemo, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { SlidersHorizontal, X } from "lucide-react"
import { CarCard } from "./car-card"
import { DateRangeField, LocationField } from "@/components/booking/fields"
import { fromSearchParams, rentalDays, toSearchParams, type BookingQuery } from "@/lib/booking"
import { cars, categories, type Category, type Fuel, type Transmission } from "@/lib/cars"
import { cn } from "@/lib/utils"

type Sort = "price-asc" | "price-desc" | "popular"

export function FleetExplorer() {
  const params = useSearchParams()
  const router = useRouter()
  const [booking, setBooking] = useState<BookingQuery>(() => fromSearchParams(params))
  const [category, setCategory] = useState<Category | "all">(() => (params.get("categorie") as Category) ?? "all")
  const [transmission, setTransmission] = useState<Transmission | "all">("all")
  const [fuel, setFuel] = useState<Fuel | "all">("all")
  const [sort, setSort] = useState<Sort>("popular")

  const updateBooking = (next: BookingQuery) => {
    setBooking(next)
    const p = toSearchParams(next)
    if (category !== "all") p.set("categorie", category)
    router.replace(`/flotte?${p.toString()}`, { scroll: false })
  }

  const query = toSearchParams(booking).toString()
  const days = rentalDays(booking.range)

  const list = useMemo(() => {
    const filtered = cars.filter(
      (c) =>
        (category === "all" || c.category === category) &&
        (transmission === "all" || c.transmission === transmission) &&
        (fuel === "all" || c.fuel === fuel),
    )
    return [...filtered].sort((a, b) =>
      sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : Number(b.featured) - Number(a.featured) || a.price - b.price,
    )
  }, [category, transmission, fuel, sort])

  const activeFilters = Number(category !== "all") + Number(transmission !== "all") + Number(fuel !== "all")
  const reset = () => {
    setCategory("all")
    setTransmission("all")
    setFuel("all")
  }

  return (
    <div className="container">
      {/* Booking summary */}
      <div className="-mt-12 grid gap-1 rounded-[28px] bg-white p-2 shadow-[0_30px_80px_-40px_rgba(10,10,11,0.35)] ring-1 ring-ink/5 md:grid-cols-[1fr_1.4fr_auto] md:items-center">
        <LocationField label="Prise en charge" value={booking.pickup} onChange={(v) => updateBooking({ ...booking, pickup: v, dropoff: v })} />
        <DateRangeField value={booking.range} onChange={(r) => updateBooking({ ...booking, range: r })} />
        <div className="px-5 py-3 text-sm text-ink/55 md:text-right">
          {days > 0 ? (
            <>Durée : <span className="font-semibold text-ink">{days} jour{days > 1 ? "s" : ""}</span></>
          ) : (
            "Choisissez vos dates"
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="mt-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:px-0">
          {(["all", ...categories] as const).map((c) => (
            <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
              {c === "all" ? "Toutes" : c}
              <span className={cn("ml-1.5 text-xs", category === c ? "text-ivory/50" : "text-ink/35")}>
                {c === "all" ? cars.length : cars.filter((car) => car.category === c).length}
              </span>
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="mr-1 hidden h-4 w-4 text-ink/40 sm:block" />
          <Select label="Boîte" value={transmission} onChange={(v) => setTransmission(v as Transmission | "all")} options={[["all", "Toutes boîtes"], ["Manuelle", "Manuelle"], ["Automatique", "Automatique"]]} />
          <Select label="Carburant" value={fuel} onChange={(v) => setFuel(v as Fuel | "all")} options={[["all", "Tous carburants"], ["Diesel", "Diesel"], ["Essence", "Essence"]]} />
          <Select label="Trier" value={sort} onChange={(v) => setSort(v as Sort)} options={[["popular", "Populaires"], ["price-asc", "Prix croissant"], ["price-desc", "Prix décroissant"]]} />
          {activeFilters > 0 && (
            <button type="button" onClick={reset} className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm text-ink/55 hover:text-ink">
              <X className="h-3.5 w-3.5" /> Effacer
            </button>
          )}
        </div>
      </div>

      <p className="mt-8 text-sm text-ink/45" aria-live="polite">
        {list.length} véhicule{list.length > 1 ? "s" : ""} disponible{list.length > 1 ? "s" : ""}
      </p>

      <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((car, i) => (
            <CarCard key={car.slug} car={car} query={query} priority={i < 3} />
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="mt-6 rounded-[28px] border border-dashed border-ink/15 p-16 text-center">
          <p className="font-display text-2xl text-ink">Aucun véhicule ne correspond.</p>
          <button type="button" onClick={reset} className="mt-4 text-sm font-semibold underline decoration-gold-500 underline-offset-4">Effacer les filtres</button>
        </div>
      )}
    </div>
  )
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex h-11 shrink-0 items-center rounded-full px-5 text-sm font-medium transition-all",
        active ? "bg-ink text-ivory" : "bg-white text-ink/70 ring-1 ring-ink/10 hover:text-ink hover:ring-ink/30",
      )}
    >
      {children}
    </button>
  )
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 cursor-pointer appearance-none rounded-full bg-white pl-4 pr-9 text-sm font-medium text-ink ring-1 ring-ink/10 hover:ring-ink/30 focus:outline-none focus:ring-2 focus:ring-gold-500"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>{l}</option>
        ))}
      </select>
      <svg className="pointer-events-none absolute right-3.5 top-1/2 h-3 w-3 -translate-y-1/2 text-ink/40" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 4.5 3 3 3-3" /></svg>
    </label>
  )
}
