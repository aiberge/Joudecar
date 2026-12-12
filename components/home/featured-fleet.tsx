import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CarCard } from "@/components/fleet/car-card"
import { SectionHeading } from "@/components/site/section-heading"
import { cars } from "@/lib/cars"

export function FeaturedFleet() {
  const featured = cars.filter((c) => c.featured).slice(0, 6)
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Notre flotte"
            title={<>Des voitures récentes, <em className="text-gold-600">prêtes à partir.</em></>}
            intro={`${cars.length} modèles, de la citadine économique au SUV premium. Entretenus avec soin et livrés prêts à partir.`}
          />
          <Button asChild variant="outline" size="lg" className="shrink-0">
            <Link href="/flotte">Toute la flotte <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      </div>
    </section>
  )
}
