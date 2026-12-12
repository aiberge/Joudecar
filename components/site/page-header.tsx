import { Reveal } from "./reveal"

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-40 text-ivory sm:pb-28 sm:pt-48">
      <div className="pointer-events-none absolute -top-40 right-0 h-[30rem] w-[50rem] rounded-full bg-gold-500/15 blur-3xl" />
      <div className="container relative">
        <Reveal>
          <p className="eyebrow inline-flex items-center gap-3 text-gold-400"><span className="h-px w-10 bg-gold-500" />{eyebrow}</p>
          <h1 className="heading-xl mt-6 max-w-4xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
