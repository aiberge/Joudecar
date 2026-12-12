import type { Metadata } from "next"
import { Suspense } from "react"
import { PageHeader } from "@/components/site/page-header"
import { FleetExplorer } from "@/components/fleet/fleet-explorer"
import { cars, formatMAD, minPrice } from "@/lib/cars"

export const metadata: Metadata = {
  title: "Notre flotte — location de voitures à Oujda",
  description: `${cars.length} véhicules récents à louer à Oujda : citadines, berlines, crossovers et SUV, à partir de ${formatMAD(minPrice)} par jour. Assurance tous risques incluse.`,
  alternates: { canonical: "/flotte" },
}

export default function FleetPage() {
  return (
    <>
      <PageHeader
        eyebrow="Notre flotte"
        title={<>Trouvez la voiture <em className="text-gold-gradient">qui vous ressemble.</em></>}
        intro={`${cars.length} modèles récents, assurance tous risques incluse. À partir de ${formatMAD(minPrice)} par jour.`}
      />
      <div className="bg-ivory pb-24 sm:pb-32">
        <Suspense fallback={<div className="container h-96" />}>
          <FleetExplorer />
        </Suspense>
      </div>
    </>
  )
}
