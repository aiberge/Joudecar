"use client"

import { useState } from "react"
import { DayPicker, type DateRange } from "react-day-picker"
import { fr } from "react-day-picker/locale"
import { CalendarDays, ChevronDown, Clock, MapPin } from "lucide-react"
import { startOfDay } from "date-fns"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { formatDay, rentalDays, times } from "@/lib/booking"
import { locations } from "@/lib/site"
import { cn } from "@/lib/utils"

type Tone = "glass" | "light"

const fieldBase = (tone: Tone) =>
  cn(
    "group relative flex w-full flex-col items-start rounded-2xl px-4 py-3 text-left transition-colors",
    tone === "glass" ? "hover:bg-white/10" : "bg-ivory-200 hover:bg-ivory-300",
  )

const labelCls = (tone: Tone) =>
  cn("flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]", tone === "glass" ? "text-white/55" : "text-ink/45")

const valueCls = (tone: Tone) => cn("mt-1 w-full truncate text-[15px] font-medium", tone === "glass" ? "text-white" : "text-ink")

export function LocationField({ label, value, onChange, tone = "light" }: { label: string; value: string; onChange: (v: string) => void; tone?: Tone }) {
  return (
    <label className={fieldBase(tone)}>
      <span className={labelCls(tone)}><MapPin className="h-3 w-3" />{label}</span>
      <span className={cn(valueCls(tone), "flex items-center justify-between gap-2")}>
        <span className="truncate">{value}</span>
        <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 cursor-pointer opacity-0"
        aria-label={label}
      >
        {locations.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>
    </label>
  )
}

export function TimeField({ label, value, onChange, tone = "light" }: { label: string; value: string; onChange: (v: string) => void; tone?: Tone }) {
  return (
    <label className={fieldBase(tone)}>
      <span className={labelCls(tone)}><Clock className="h-3 w-3" />{label}</span>
      <span className={valueCls(tone)}>{value}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label={label}>
        {times.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
    </label>
  )
}

export function DateRangeField({
  value,
  onChange,
  tone = "light",
  className,
}: {
  value: DateRange | undefined
  onChange: (r: DateRange | undefined) => void
  tone?: Tone
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const days = rentalDays(value)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" className={cn(fieldBase(tone), "grid grid-cols-2 gap-x-4", className)}>
          <span>
            <span className={labelCls(tone)}><CalendarDays className="h-3 w-3" />Départ</span>
            <span className={cn(valueCls(tone), "block capitalize")}>{formatDay(value?.from)}</span>
          </span>
          <span>
            <span className={labelCls(tone)}>
              Retour {days > 0 && <span className="rounded-full bg-gold-500 px-1.5 py-px text-[9px] tracking-normal text-ink">{days} j</span>}
            </span>
            <span className={cn(valueCls(tone), "block capitalize")}>{formatDay(value?.to)}</span>
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-3" data-lenis-prevent>
        <DayPicker
          mode="range"
          locale={fr}
          numberOfMonths={typeof window !== "undefined" && window.innerWidth >= 768 ? 2 : 1}
          selected={value}
          onSelect={(r) => {
            onChange(r)
            if (r?.from && r?.to && r.from.getTime() !== r.to.getTime()) setOpen(false)
          }}
          disabled={{ before: startOfDay(new Date()) }}
          defaultMonth={value?.from}
          min={1}
        />
      </PopoverContent>
    </Popover>
  )
}
