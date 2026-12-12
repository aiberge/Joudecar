"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "./icons"
import { site, whatsappLink } from "@/lib/site"

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom"),
  email: z.string().trim().email("E-mail invalide").or(z.literal("")),
  message: z.string().trim().min(10, "Votre message est trop court"),
})
type Form = z.infer<typeof schema>

/**
 * No backend yet: the message is handed to WhatsApp or the mail app.
 * To receive it directly by e-mail, wire a server action (e.g. Resend).
 */
export function ContactForm() {
  const { register, handleSubmit, formState } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: { name: "", email: "", message: "" } })

  const compose = (f: Form) => `Bonjour ${site.name},\n\n${f.message}\n\n— ${f.name}${f.email ? ` (${f.email})` : ""}`

  const viaWhatsApp = handleSubmit((f) => {
    window.open(whatsappLink(compose(f)), "_blank", "noopener,noreferrer")
    toast.success("Message prêt sur WhatsApp")
  })
  const viaEmail = handleSubmit((f) => {
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Demande d'information")}&body=${encodeURIComponent(compose(f))}`
  })

  const field = "mt-1 block w-full bg-transparent text-[15px] font-medium text-ink outline-none placeholder:text-ink/30"
  const box = "block rounded-2xl bg-ivory-200 px-5 py-4 focus-within:ring-2 focus-within:ring-gold-500"
  const lbl = "text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45"
  const err = (m?: string) => m && <p className="px-5 pt-1 text-xs text-destructive">{m}</p>

  return (
    <form onSubmit={viaWhatsApp} className="grid gap-3 rounded-[28px] bg-white p-3 ring-1 ring-ink/5 sm:p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={box}><span className={lbl}>Nom</span><input {...register("name")} autoComplete="name" placeholder="Votre nom" className={field} /></label>
          {err(formState.errors.name?.message)}
        </div>
        <div>
          <label className={box}><span className={lbl}>E-mail (optionnel)</span><input {...register("email")} type="email" autoComplete="email" placeholder="vous@exemple.com" className={field} /></label>
          {err(formState.errors.email?.message)}
        </div>
      </div>
      <div>
        <label className={box}><span className={lbl}>Message</span><textarea {...register("message")} rows={5} placeholder="Dates, véhicule souhaité, questions…" className={`${field} resize-none`} /></label>
        {err(formState.errors.message?.message)}
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Button type="submit" variant="whatsapp" size="lg"><WhatsAppIcon className="h-5 w-5" /> Envoyer sur WhatsApp</Button>
        <Button type="button" variant="outline" size="lg" onClick={viaEmail}><Mail className="h-4 w-4" /> Envoyer par e-mail</Button>
      </div>
    </form>
  )
}
