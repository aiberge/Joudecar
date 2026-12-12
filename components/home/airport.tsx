import { Check, Plane } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Photo } from "@/components/site/photo"
import { Reveal } from "@/components/site/reveal"
import { WhatsAppIcon } from "@/components/site/icons"
import { images } from "@/lib/images"
import { whatsappLink } from "@/lib/site"

const points = ["Service disponible 24/7", "Véhicules confortables et climatisés", "Suivi de votre vol en temps réel", "Accueil personnalisé à la sortie"]

export function Airport() {
  return (
    <section id="navette" className="relative overflow-hidden bg-ink py-24 text-ivory sm:py-32">
      <div className="pointer-events-none absolute -right-40 top-0 h-[40rem] w-[40rem] rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container relative grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[28px] lg:aspect-[5/6]">
          <Photo image={images.airport} tone="dark" sizes="(min-width: 1024px) 50vw, 100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="glass absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl p-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500 text-ink"><Plane className="h-5 w-5" /></span>
            <div>
              <p className="text-sm font-semibold">Aéroport Oujda-Angads</p>
              <p className="text-xs text-white/60">Transferts et remise de véhicule 24/7</p>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow text-gold-400">Navette aéroport</p>
            <h2 className="heading-lg mt-4">
              Atterrissez. <em className="text-gold-gradient">On vous attend.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
              Joude Car assure vos transferts depuis et vers l&apos;aéroport d&apos;Oujda-Angads, ou vous remet votre voiture de location dès votre arrivée.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {points.map((p, i) => (
              <Reveal key={p} delay={0.05 * i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-400"><Check className="h-4 w-4" /></span>
                {p}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2} className="mt-10">
            <Button asChild variant="gold" size="lg">
              <a href={whatsappLink("Bonjour Joude Car, je souhaite réserver une navette aéroport Oujda-Angads.\nDate et heure du vol : \nNombre de passagers : ")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" /> Réserver une navette
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
