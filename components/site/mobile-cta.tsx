"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Car } from "lucide-react"
import { whatsappLink } from "@/lib/site"
import { WhatsAppIcon } from "./icons"

/** Sticky bottom bar on phones: the two actions that matter. */
export function MobileCta() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // The car page has its own sticky booking bar.
  if (pathname.startsWith("/flotte/")) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", damping: 26, stiffness: 260 }}
          className="fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <div className="grid grid-cols-[1fr_auto] gap-2 rounded-full border border-white/10 bg-ink/90 p-1.5 shadow-2xl backdrop-blur-xl">
            <Link href="/flotte" className="flex h-12 items-center justify-center gap-2 rounded-full bg-gold-500 text-sm font-semibold text-ink">
              <Car className="h-4 w-4" /> Réserver un véhicule
            </Link>
            <a
              href={whatsappLink("Bonjour Joude Car, j'aimerais réserver un véhicule.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-12 w-12 place-items-center rounded-full bg-[#1FAF54] text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
