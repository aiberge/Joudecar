"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { nav, site, whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"
import { Logo } from "./logo"

/** Pages whose top is a dark hero: the bar starts transparent with light text. */
const darkHeroRoutes = ["/", "/a-propos"]

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : ""
  }, [open])

  const overDark = darkHeroRoutes.includes(pathname) && !scrolled
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace("/#", "/")) && !href.includes("#"))

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <div className="container">
          <div
            className={cn(
              "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6",
              scrolled
                ? "border border-ink/5 bg-ivory/80 shadow-[0_10px_40px_-20px_rgba(10,10,11,0.4)] backdrop-blur-xl"
                : "border border-transparent",
            )}
          >
            <Logo variant={overDark ? "light" : "dark"} />

            <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    overDark ? "text-white/75 hover:text-white" : "text-ink/60 hover:text-ink",
                    isActive(item.href) && (overDark ? "text-white" : "text-ink"),
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <motion.span layoutId="nav-dot" className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-gold-500" />
                  )}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${site.phoneRaw}`}
                className={cn(
                  "hidden items-center gap-2 text-sm font-medium xl:flex",
                  overDark ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-ink",
                )}
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
              <Button asChild variant={overDark ? "light" : "default"} size="sm" className="ml-3 hidden sm:inline-flex">
                <Link href="/flotte">Réserver</Link>
              </Button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Ouvrir le menu"
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-full lg:hidden",
                  overDark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/5",
                )}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-ivory lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container flex items-center justify-between py-7">
              <Logo variant="light" />
              <button type="button" onClick={() => setOpen(false)} aria-label="Fermer le menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="container mt-8 flex flex-col">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-white/10 py-5 font-display text-3xl"
                  >
                    {item.label}
                    <span className="text-xs text-white/30">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="container mt-auto grid gap-3 pb-10">
              <Button asChild variant="gold" size="lg">
                <Link href="/flotte" onClick={() => setOpen(false)}>Réserver un véhicule</Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <a href={whatsappLink("Bonjour Joude Car, j'aimerais avoir des informations.")} target="_blank" rel="noopener noreferrer">
                  WhatsApp · {site.phone}
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
