import { addDays, differenceInCalendarDays, format, isValid, parseISO, startOfDay } from "date-fns"
import { fr } from "date-fns/locale"
import type { DateRange } from "react-day-picker"
import { locations } from "./site"

export type BookingQuery = {
  pickup: string
  dropoff: string
  range: DateRange | undefined
  pickupTime: string
  dropoffTime: string
}

export const times = Array.from({ length: 33 }, (_, i) => {
  const minutes = 6 * 60 + i * 30 // 06:00 → 22:00
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`
})

export function defaultBooking(): BookingQuery {
  const from = addDays(startOfDay(new Date()), 1)
  return { pickup: locations[0], dropoff: locations[0], range: { from, to: addDays(from, 3) }, pickupTime: "10:00", dropoffTime: "10:00" }
}

const iso = (d?: Date) => (d ? format(d, "yyyy-MM-dd") : undefined)
const parse = (v: string | null) => {
  if (!v) return undefined
  const d = parseISO(v)
  return isValid(d) ? d : undefined
}

export function toSearchParams(q: BookingQuery) {
  const p = new URLSearchParams()
  p.set("lieu", q.pickup)
  if (q.dropoff !== q.pickup) p.set("retour", q.dropoff)
  const from = iso(q.range?.from)
  const to = iso(q.range?.to)
  if (from) p.set("du", from)
  if (to) p.set("au", to)
  p.set("h1", q.pickupTime)
  p.set("h2", q.dropoffTime)
  return p
}

export function fromSearchParams(params: URLSearchParams | null): BookingQuery {
  const d = defaultBooking()
  if (!params) return d
  const pickup = params.get("lieu") ?? d.pickup
  const from = parse(params.get("du"))
  const to = parse(params.get("au"))
  return {
    pickup,
    dropoff: params.get("retour") ?? pickup,
    range: from ? { from, to } : d.range,
    pickupTime: params.get("h1") ?? d.pickupTime,
    dropoffTime: params.get("h2") ?? d.dropoffTime,
  }
}

export function rentalDays(range?: DateRange) {
  if (!range?.from || !range?.to) return 0
  return Math.max(1, differenceInCalendarDays(range.to, range.from))
}

export const formatDay = (d?: Date) => (d ? format(d, "EEE d MMM", { locale: fr }) : "—")
export const formatLong = (d?: Date) => (d ? format(d, "EEEE d MMMM yyyy", { locale: fr }) : "—")
