import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"

const steps = [
  { n: "01", title: "Choisissez", text: "Sélectionnez vos dates, votre lieu de prise en charge et le véhicule qui vous convient." },
  { n: "02", title: "Confirmez", text: "Envoyez votre demande sur WhatsApp en un clic. Nous confirmons la disponibilité en quelques minutes." },
  { n: "03", title: "Roulez", text: "Récupérez votre voiture à l'agence, à l'aéroport ou faites-vous livrer. Bonne route !" },
]

export function HowItWorks() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container">
        <SectionHeading align="center" eyebrow="Comment ça marche" title={<>Réserver prend <em className="text-gold-600">deux minutes.</em></>} />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-ink/15 to-transparent md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12} className="relative text-center">
              <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-ink/10 bg-ivory font-display text-xl text-ink">
                {s.n}
              </span>
              <h3 className="mt-8 font-display text-2xl text-ink">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-ink/55">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
