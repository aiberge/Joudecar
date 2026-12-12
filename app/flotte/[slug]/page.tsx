import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { ArrowLeft, Briefcase, DoorOpen, Fuel, Gauge, Package, Snowflake, Users, Zap } from "lucide-react"
import { BookingPanel } from "@/components/fleet/booking-panel"
import { CarCard } from "@/components/fleet/car-card"
import { Reveal } from "@/components/site/reveal"
import { carImage, cars, formatMAD, getCar } from "@/lib/cars"
import { cn } from "@/lib/utils"
import { site } from "@/lib/site"

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return cars.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const car = getCar(params.slug)
  if (!car) return {}
  const title = `Location ${car.name} à Oujda — ${formatMAD(car.price)}/jour`
  const description = `Louez une ${car.name} (${car.transmission.toLowerCase()}, ${car.fuel.toLowerCase()}, ${car.seats} places) chez ${site.name} à Oujda. Assurance tous risques incluse, livraison partout au Maroc.`
  return {
    title,
    description,
    alternates: { canonical: `/flotte/${car.slug}` },
    openGraph: { title, description, images: [{ url: carImage(car) }] },
  }
}

export default function CarPage({ params }: Props) {
  const car = getCar(params.slug)
  if (!car) notFound()

  const specs = [
    { icon: Gauge, label: "Boîte", value: car.transmission },
    { icon: Fuel, label: "Carburant", value: car.fuel },
    { icon: Users, label: "Places", value: `${car.seats}` },
    { icon: DoorOpen, label: "Portes", value: `${car.doors}` },
    { icon: Briefcase, label: "Bagages", value: `${car.luggage}` },
    { icon: Package, label: "Coffre", value: `${car.trunkSize} L` },
    { icon: Zap, label: "Vitesse max.", value: `${car.maxSpeed} km/h` },
    { icon: Snowflake, label: "Climatisation", value: "Oui" },
  ]

  const similar = cars.filter((c) => c.slug !== car.slug && c.category === car.category).slice(0, 3)
  const more = similar.length >= 3 ? similar : [...similar, ...cars.filter((c) => c.slug !== car.slug && !similar.includes(c) && c.featured)].slice(0, 3)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Location ${car.name}`,
    image: `${site.url}${carImage(car)}`,
    brand: { "@type": "Brand", name: car.brand },
    offers: { "@type": "Offer", price: car.price, priceCurrency: "MAD", availability: "https://schema.org/InStock", url: `${site.url}/flotte/${car.slug}` },
  }

  return (
    <>
      <section className="bg-ivory pb-24 pt-28 sm:pt-32">
        <div className="container">
          <Link href="/flotte" className="inline-flex items-center gap-2 text-sm text-ink/55 hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Retour à la flotte
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 xl:col-span-8">
              <Reveal>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink ring-1 ring-ink/10">{car.category}</span>
                  {car.featured && <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-gold-300">Populaire</span>}
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-ink/40">{car.brand}</p>
                <h1 className="heading-lg mt-2 text-ink">{car.name}</h1>
                <p className="mt-3 text-lg text-ink/55">{car.tagline}</p>
              </Reveal>

              <Reveal delay={0.1} className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[32px] bg-gradient-to-b from-white to-ivory-300 ring-1 ring-ink/5">
                {!car.studioImage && <div className="absolute inset-x-[15%] bottom-[12%] h-8 rounded-[100%] bg-ink/20 blur-2xl" />}
                <Image src={carImage(car)} alt={`${car.name} à louer chez Joude Car`} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className={cn(car.studioImage ? "object-cover" : "object-contain p-8 mix-blend-multiply sm:p-14")} />
              </Reveal>

              <Reveal delay={0.15}>
                <h2 className="mt-14 font-display text-2xl text-ink">Caractéristiques</h2>
                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-ink/10 sm:grid-cols-4">
                  {specs.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="bg-white p-5">
                      <Icon className="h-5 w-5 text-gold-600" />
                      <dt className="mt-4 text-xs text-ink/45">{label}</dt>
                      <dd className="mt-0.5 font-semibold text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.2}>
                <h2 className="mt-14 font-display text-2xl text-ink">Inclus dans le prix</h2>
                <ul className="mt-6 grid gap-3 text-ink/70 sm:grid-cols-2">
                  {["Assurance tous risques", "Assistance & remorquage 24/7", "Siège bébé sur demande", "Service client 7j/7, 24h/24", "Livraison possible partout au Maroc"].map((x) => (
                    <li key={x} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-gold-500" />{x}</li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Suspense fallback={<div className="h-[640px] rounded-[28px] bg-white" />}>
                  <BookingPanel car={car} />
                </Suspense>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="border-t border-ink/5 bg-white py-24">
          <div className="container">
            <h2 className="heading-md text-ink">Vous aimerez aussi</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {more.map((c) => <CarCard key={c.slug} car={c} />)}
            </div>
          </div>
        </section>
      )}

      {/* Mobile sticky booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <p className="text-ink">
            <span className="font-display text-xl">{formatMAD(car.price)}</span>
            <span className="text-sm text-ink/45"> / jour</span>
          </p>
          <a href="#reserver" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-sm font-semibold text-ivory">Réserver</a>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
