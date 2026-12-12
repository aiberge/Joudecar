import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Compass, HeartHandshake, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Photo } from "@/components/site/photo"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { images } from "@/lib/images"
import { cars } from "@/lib/cars"

export const metadata: Metadata = {
  title: "À propos",
  description: "Joude Car, agence de location de voitures à Oujda : notre mission, notre vision et nos engagements.",
  alternates: { canonical: "/a-propos" },
}

const values = [
  { icon: HeartHandshake, title: "Notre mission", text: "Vous offrir une expérience de location exceptionnelle, alliant confort, flexibilité et service client de premier ordre, pour découvrir le Maroc à votre rythme." },
  { icon: Compass, title: "Notre vision", text: "Devenir la référence de la location de voitures au Maroc, avec une flotte moderne et un service qui place l'innovation et la satisfaction client au centre." },
  { icon: Leaf, title: "Notre engagement", text: "Des véhicules récents et bien entretenus, des tarifs transparents et une équipe disponible 24/7. Joude Car s'engage à être votre partenaire de confiance." },
]

export default function AboutPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-24 pt-40 text-ivory sm:pb-32 sm:pt-48">
        <div className="absolute inset-0 -z-10 opacity-60">
          <Photo image={images.about} tone="dark" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/40" />
        <div className="container">
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-3 text-gold-400"><span className="h-px w-10 bg-gold-500" />À propos</p>
            <h1 className="heading-xl mt-6 max-w-4xl">Une agence d&apos;Oujda, <em className="text-gold-gradient">un service sans compromis.</em></h1>
          </Reveal>
          <Reveal delay={0.15} className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[
              [String(cars.length), "véhicules"],
              ["24/7", "assistance"],
              ["100%", "assurés tous risques"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-4xl sm:text-5xl">{n}</p>
                <p className="mt-1 text-sm text-white/50">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-24 sm:py-32">
        <div className="container grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08} className="rounded-[28px] bg-white p-10 ring-1 ring-ink/5">
              <Icon className="h-7 w-7 text-gold-600" />
              <h2 className="mt-10 font-display text-2xl text-ink">{title}</h2>
              <p className="mt-4 leading-relaxed text-ink/60">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <Reveal className="relative aspect-[3/4] overflow-hidden rounded-[28px]"><Photo image={images.roadtrip1} sizes="25vw" /></Reveal>
            <Reveal delay={0.1} className="relative mt-16 aspect-[3/4] overflow-hidden rounded-[28px]"><Photo image={images.roadtrip2} sizes="25vw" /></Reveal>
          </div>
          <div>
            <SectionHeading eyebrow="Pourquoi nous choisir" title={<>Tout est prévu, <em className="text-gold-600">vous n&apos;avez qu&apos;à conduire.</em></>} />
            <ul className="mt-10 space-y-4 text-ink/70">
              {[
                "Une flotte diversifiée de véhicules récents et bien entretenus",
                "Des options de location flexibles adaptées à vos besoins",
                "Un service client disponible 24/7",
                "Des tarifs transparents et compétitifs",
                "Siège bébé gratuit pour votre sécurité et votre confort",
                "Service d'assistance et de remorquage",
                "Assurance tous risques incluse",
                "Des conseils personnalisés pour réussir votre voyage",
              ].map((x) => (
                <li key={x} className="flex gap-4 border-b border-ink/5 pb-4"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />{x}</li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-10">
              <Link href="/flotte">Découvrir la flotte <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
