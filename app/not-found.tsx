import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-ink px-6 text-center text-ivory">
      <div>
        <p className="font-display text-[8rem] leading-none text-gold-gradient">404</p>
        <h1 className="heading-md mt-4">Cette route ne mène nulle part.</h1>
        <p className="mt-3 text-white/55">La page demandée n&apos;existe pas ou a été déplacée.</p>
        <Button asChild variant="gold" size="lg" className="mt-10"><Link href="/">Retour à l&apos;accueil</Link></Button>
      </div>
    </section>
  )
}
