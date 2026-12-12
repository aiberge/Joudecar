import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeading } from "@/components/site/section-heading"
import { faq } from "@/lib/faq"
import { site } from "@/lib/site"

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Questions fréquentes" title={<>Tout ce qu&apos;il faut <em className="text-gold-600">savoir.</em></>} />
          <p className="mt-6 text-ink/55">
            Une autre question ? Appelez-nous au{" "}
            <a href={`tel:${site.phoneRaw}`} className="font-semibold text-ink underline decoration-gold-500 underline-offset-4">{site.phone}</a>.
          </p>
        </div>
        <Accordion type="single" collapsible className="lg:col-span-8">
          {faq.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  )
}
