import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react"
import { Reveal } from "@/components/site/reveal"
import { SectionHeading } from "@/components/site/section-heading"
import { site } from "@/lib/site"

export function Location() {
  const items = [
    { icon: MapPin, label: "Adresse", value: site.address, href: site.mapsLink },
    { icon: Phone, label: "Téléphone & WhatsApp", value: site.phone, href: `tel:${site.phoneRaw}` },
    { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock3, label: "Disponibilité", value: "7j/7 · 24h/24" },
  ]
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Notre agence" title={<>Passez nous voir <em className="text-gold-600">à Oujda.</em></>} intro="Venez découvrir la flotte et repartir au volant, ou laissez-nous vous livrer où vous voulez." />
          <ul className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {items.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/5"><Icon className="h-4 w-4" /></span>
                  <span className="flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/40">{label}</span>
                    <span className="mt-0.5 block font-medium text-ink">{value}</span>
                  </span>
                  {href && <ArrowUpRight className="h-4 w-4 text-ink/30 transition group-hover:text-ink" />}
                </>
              )
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 py-4">{content}</a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{content}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
        <Reveal className="relative min-h-[420px] overflow-hidden rounded-[28px] ring-1 ring-ink/5 lg:col-span-7">
          <iframe
            src={site.mapsEmbed}
            title="Joude Car sur Google Maps"
            className="absolute inset-0 h-full w-full grayscale-[0.6] contrast-[1.05]"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  )
}
