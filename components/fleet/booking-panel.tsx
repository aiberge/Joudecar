"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Baby, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "@/components/site/icons"
import { DateRangeField, LocationField, TimeField } from "@/components/booking/fields"
import { formatLong, fromSearchParams, rentalDays, type BookingQuery } from "@/lib/booking"
import { formatMAD, type Car } from "@/lib/cars"
import { site, whatsappLink } from "@/lib/site"

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom"),
  phone: z.string().trim().optional(),
  babySeat: z.boolean(),
})
type Form = z.infer<typeof schema>

export function BookingPanel({ car }: { car: Car }) {
  const params = useSearchParams()
  const [q, setQ] = useState<BookingQuery>(() => fromSearchParams(params))
  const days = rentalDays(q.range)
  const total = days * car.price

  const { register, handleSubmit, formState } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", babySeat: false },
  })

  const onSubmit = (f: Form) => {
    if (!q.range?.from || !q.range?.to) {
      toast.error("Choisissez vos dates de location.")
      return
    }
    const lines = [
      `Bonjour ${site.name}, je souhaite réserver :`,
      ``,
      `🚗 ${car.name} (${car.transmission}, ${car.fuel})`,
      `📍 Départ : ${q.pickup} — ${formatLong(q.range.from)} à ${q.pickupTime}`,
      `📍 Retour : ${q.dropoff} — ${formatLong(q.range.to)} à ${q.dropoffTime}`,
      `🗓️ Durée : ${days} jour${days > 1 ? "s" : ""}`,
      `💰 Total estimé : ${formatMAD(total)} (${formatMAD(car.price)}/jour)`,
      f.babySeat ? `👶 Siège bébé : oui` : null,
      ``,
      `Nom : ${f.name}`,
      f.phone ? `Téléphone : ${f.phone}` : null,
    ].filter((l) => l !== null)
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer")
    toast.success("Votre demande est prête sur WhatsApp", { description: "Envoyez le message : nous confirmons en quelques minutes." })
  }

  return (
    <form id="reserver" onSubmit={handleSubmit(onSubmit)} className="scroll-mt-28 rounded-[28px] bg-white p-3 shadow-[0_40px_100px_-50px_rgba(10,10,11,0.45)] ring-1 ring-ink/5">
      <div className="flex items-end justify-between px-4 pb-4 pt-3">
        <div>
          <p className="text-xs text-ink/45">Tarif journalier</p>
          <p className="font-display text-3xl text-ink">{formatMAD(car.price)}<span className="font-sans text-sm text-ink/45"> / jour</span></p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory-300 px-3 py-1 text-xs font-medium text-ink/70">
          <ShieldCheck className="h-3.5 w-3.5 text-gold-600" /> Tous risques inclus
        </span>
      </div>

      <div className="grid gap-1.5">
        <DateRangeField value={q.range} onChange={(r) => setQ({ ...q, range: r })} />
        <div className="grid grid-cols-2 gap-1.5">
          <TimeField label="Heure départ" value={q.pickupTime} onChange={(v) => setQ({ ...q, pickupTime: v })} />
          <TimeField label="Heure retour" value={q.dropoffTime} onChange={(v) => setQ({ ...q, dropoffTime: v })} />
        </div>
        <LocationField label="Prise en charge" value={q.pickup} onChange={(v) => setQ({ ...q, pickup: v })} />
        <LocationField label="Restitution" value={q.dropoff} onChange={(v) => setQ({ ...q, dropoff: v })} />
      </div>

      <div className="mt-3 grid gap-1.5">
        <label className="block rounded-2xl bg-ivory-200 px-4 py-3 focus-within:ring-2 focus-within:ring-gold-500">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">Votre nom</span>
          <input {...register("name")} autoComplete="name" placeholder="Prénom et nom" className="mt-1 block w-full bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/30" />
        </label>
        {formState.errors.name && <p className="px-4 text-xs text-destructive">{formState.errors.name.message}</p>}
        <label className="block rounded-2xl bg-ivory-200 px-4 py-3 focus-within:ring-2 focus-within:ring-gold-500">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">Téléphone (optionnel)</span>
          <input {...register("phone")} type="tel" autoComplete="tel" placeholder="+212 …" className="mt-1 block w-full bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/30" />
        </label>
        <label className="flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 hover:bg-ivory-200">
          <input type="checkbox" {...register("babySeat")} className="h-4 w-4 accent-ink" />
          <Baby className="h-4 w-4 text-ink/50" />
          <span className="text-sm text-ink">Siège bébé <span className="text-ink/45">(offert)</span></span>
        </label>
      </div>

      <dl className="mx-4 mt-3 space-y-2 border-t border-dashed border-ink/10 pt-4 text-sm">
        <div className="flex justify-between text-ink/55">
          <dt>{formatMAD(car.price)} × {days || 0} jour{days > 1 ? "s" : ""}</dt>
          <dd>{formatMAD(total)}</dd>
        </div>
        <div className="flex justify-between text-ink/55">
          <dt>Assurance tous risques</dt>
          <dd>Incluse</dd>
        </div>
        <div className="flex items-baseline justify-between pt-2 text-ink">
          <dt className="font-semibold">Total estimé</dt>
          <dd className="font-display text-2xl">{formatMAD(total)}</dd>
        </div>
      </dl>

      <Button type="submit" variant="whatsapp" size="lg" className="mt-5 w-full">
        <WhatsAppIcon className="h-5 w-5" /> Réserver sur WhatsApp
      </Button>
      <p className="mt-3 px-4 pb-2 text-center text-xs text-ink/45">
        Sans paiement en ligne. Nous confirmons la disponibilité en quelques minutes.
      </p>
    </form>
  )
}
