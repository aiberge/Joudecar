import { Baby, Headset, ShieldCheck, Sparkles, Truck, Wrench } from "lucide-react"
import { Photo } from "@/components/site/photo"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { images } from "@/lib/images"

const perks = [
  { icon: ShieldCheck, title: "Assurance tous risques", text: "Incluse dans chaque location, pour rouler l'esprit tranquille." },
  { icon: Truck, title: "Livraison partout au Maroc", text: "À votre hôtel, à la gare ou à votre porte, à l'heure convenue." },
  { icon: Headset, title: "Assistance 24/7", text: "Une vraie personne au bout du fil, de jour comme de nuit." },
  { icon: Baby, title: "Siège bébé offert", text: "Sur simple demande, sans supplément." },
  { icon: Wrench, title: "Dépannage & remorquage", text: "Un véhicule de remplacement si besoin." },
  { icon: Sparkles, title: "Tarifs transparents", text: "Le prix affiché est le prix payé. Aucune surprise." },
]

export function WhyUs() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Pourquoi Joude Car"
            title={<>Le service d&apos;une grande enseigne, <em className="text-gold-600">l&apos;attention d&apos;une agence locale.</em></>}
          />
          <Reveal delay={0.1} className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[28px]">
            <Photo image={images.delivery} sizes="(min-width: 1024px) 40vw, 100vw" />
          </Reveal>
        </div>
        <div className="grid gap-px self-end overflow-hidden rounded-[28px] bg-ink/10 sm:grid-cols-2 lg:col-span-7">
          {perks.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.05} className="group bg-white p-8 transition-colors duration-500 hover:bg-ink">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ivory-300 text-ink transition-colors duration-500 group-hover:bg-gold-500">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-8 font-display text-xl text-ink transition-colors duration-500 group-hover:text-ivory">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/55 transition-colors duration-500 group-hover:text-white/55">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
