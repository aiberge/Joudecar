"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { defaultBooking, toSearchParams, type BookingQuery } from "@/lib/booking"
import { cn } from "@/lib/utils"
import { DateRangeField, LocationField, TimeField } from "./fields"

/** Hero booking bar: where, when → fleet page with the dates kept in the URL. */
export function SearchBar({ className }: { className?: string }) {
  const router = useRouter()
  const [q, setQ] = useState<BookingQuery>(defaultBooking)
  const set = <K extends keyof BookingQuery>(k: K, v: BookingQuery[K]) => setQ((prev) => ({ ...prev, [k]: v }))

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        router.push(`/flotte?${toSearchParams(q).toString()}`)
      }}
      className={cn("glass grid gap-1 rounded-[28px] p-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] md:grid-cols-[1.2fr_1.6fr_0.7fr_0.7fr_auto] md:items-center", className)}
    >
      <LocationField tone="glass" label="Lieu de prise en charge" value={q.pickup} onChange={(v) => setQ((p) => ({ ...p, pickup: v, dropoff: v }))} />
      <DateRangeField tone="glass" value={q.range} onChange={(r) => set("range", r)} />
      <div className="grid grid-cols-2 gap-1 md:contents">
        <TimeField tone="glass" label="Heure départ" value={q.pickupTime} onChange={(v) => set("pickupTime", v)} />
        <TimeField tone="glass" label="Heure retour" value={q.dropoffTime} onChange={(v) => set("dropoffTime", v)} />
      </div>
      <Button type="submit" variant="gold" size="lg" className="h-16 rounded-[22px] px-7">
        <Search className="h-4 w-4" /> Rechercher
      </Button>
    </form>
  )
}
