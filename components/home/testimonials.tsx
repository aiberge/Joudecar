"use client"

import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ArrowLeft, ArrowRight, Star } from "lucide-react"
import { SectionHeading } from "@/components/site/section-heading"
import { reviews } from "@/lib/reviews"

/** Renders nothing until real reviews are added in lib/reviews.ts */
export function Testimonials() {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" }, [Autoplay({ delay: 6000, stopOnInteraction: true })])
  if (reviews.length === 0) return null
  return (
    <section className="overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="container">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="Ils nous font confiance" title={<>Ce que disent <em className="text-gold-600">nos clients.</em></>} />
          <div className="hidden gap-2 sm:flex">
            <button type="button" aria-label="Avis précédent" onClick={() => api?.scrollPrev()} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 hover:bg-ink hover:text-ivory"><ArrowLeft className="h-4 w-4" /></button>
            <button type="button" aria-label="Avis suivant" onClick={() => api?.scrollNext()} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 hover:bg-ink hover:text-ivory"><ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
        <div ref={ref} className="mt-14">
          <div className="-ml-6 flex">
            {reviews.map((r) => (
              <figure key={r.name + r.text} className="min-w-0 shrink-0 grow-0 basis-full pl-6 md:basis-1/2 xl:basis-1/3">
                <div className="flex h-full flex-col rounded-[28px] bg-white p-8 ring-1 ring-ink/5">
                  <div className="flex gap-0.5 text-gold-500">
                    {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <blockquote className="mt-6 flex-1 font-display text-xl leading-snug text-ink">“{r.text}”</blockquote>
                  <figcaption className="mt-8 text-sm">
                    <span className="font-semibold text-ink">{r.name}</span>
                    <span className="text-ink/45"> · {r.city}</span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
