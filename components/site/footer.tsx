import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { nav, site, whatsappLink } from "@/lib/site"
import { categories } from "@/lib/cars"
import { Logo } from "./logo"
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons"

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-24 text-ivory lg:pb-10">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container relative">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
          <h2 className="heading-lg max-w-2xl text-ivory">
            Prêt à prendre la route ? <span className="text-gold-gradient italic">On s&apos;occupe du reste.</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/flotte"
              className="inline-flex h-14 items-center gap-2 rounded-full bg-gold-500 px-8 text-[15px] font-semibold text-ink transition hover:bg-gold-400"
            >
              Voir la flotte <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink("Bonjour Joude Car, j'aimerais réserver un véhicule.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-2 rounded-full border border-white/20 px-8 text-[15px] font-semibold transition hover:bg-white hover:text-ink"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
              Location de voitures à Oujda depuis notre agence de l&apos;avenue Yacoub Al Mansour. Livraison partout au Maroc et navette aéroport 24/7.
            </p>
            <div className="mt-8 flex gap-3">
              {[
                { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: whatsappLink(), label: "WhatsApp", Icon: WhatsAppIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-500 hover:bg-gold-500 hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Navigation" className="lg:col-span-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ivory">{item.label}</Link>
              </li>
            ))}
            <li><Link href="/conditions" className="hover:text-ivory">Conditions de location</Link></li>
          </FooterCol>

          <FooterCol title="Catégories" className="lg:col-span-2">
            {categories.map((c) => (
              <li key={c}>
                <Link href={`/flotte?categorie=${encodeURIComponent(c)}`} className="hover:text-ivory">{c}</Link>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contact" className="lg:col-span-4">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />{site.address}</li>
            <li><a href={`tel:${site.phoneRaw}`} className="flex gap-3 hover:text-ivory"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex gap-3 hover:text-ivory"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />{site.email}</a></li>
          </FooterCol>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {year} Joude Car. Tous droits réservés.</p>
          <p>Location de voitures · Oujda · Maroc</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-[11px] font-semibold uppercase tracking-eyebrow text-white/40">{title}</h3>
      <ul className="mt-6 space-y-3 text-sm text-white/65">{children}</ul>
    </div>
  )
}
