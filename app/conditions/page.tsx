import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { faq } from "@/lib/faq"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Conditions de location",
  description: "Conditions de location de voitures chez Joude Car à Oujda : documents, assurance, caution, livraison.",
  alternates: { canonical: "/conditions" },
}

// TODO(Imad): replace with your official rental conditions.
export default function ConditionsPage() {
  return (
    <>
      <PageHeader eyebrow="Conditions" title={<>Conditions <em className="text-gold-gradient">de location.</em></>} intro="L'essentiel à savoir avant de prendre la route." />
      <section className="bg-ivory py-20">
        <div className="container max-w-3xl space-y-12">
          {faq.map((f) => (
            <div key={f.q}>
              <h2 className="font-display text-2xl text-ink">{f.q}</h2>
              <p className="mt-3 leading-relaxed text-ink/65">{f.a}</p>
            </div>
          ))}
          <p className="border-t border-ink/10 pt-8 text-sm text-ink/50">
            Pour toute précision, contactez-nous au {site.phone} ou à {site.email}.
          </p>
        </div>
      </section>
    </>
  )
}
