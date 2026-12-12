const brands = ["Renault", "Peugeot", "Citroën", "Hyundai", "Kia", "Dacia", "Opel", "Volkswagen", "Cupra"]

/** Typographic brand marquee — crisper than mixed-quality logo files. */
export function Brands() {
  return (
    <section aria-label="Marques de notre flotte" className="border-b border-ink/5 bg-ivory py-10">
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-16 pr-16">
          {[...brands, ...brands].map((b, i) => (
            <span key={i} className="font-display text-3xl italic text-ink/25 sm:text-4xl" aria-hidden={i >= brands.length}>
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
