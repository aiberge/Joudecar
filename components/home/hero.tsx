"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ShieldCheck, Clock3, Truck } from "lucide-react"
import { Photo } from "@/components/site/photo"
import { SearchBar } from "@/components/booking/search-bar"
import { images } from "@/lib/images"
import { formatMAD, minPrice } from "@/lib/cars"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15])

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-ivory">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 hidden sm:block">
          <Photo image={images.hero} priority tone="dark" />
        </div>
        <div className="absolute inset-0 sm:hidden">
          <Photo image={images.heroMobile} priority tone="dark" />
        </div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/20 to-ink" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />

      <div className="container flex flex-1 flex-col justify-end pb-10 pt-36 sm:pb-14">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="eyebrow inline-flex items-center gap-3 text-gold-400"
          >
            <span className="h-px w-10 bg-gold-500" /> Location de voitures · Oujda
          </motion.p>
          <h1 className="heading-xl mt-6">
            {["Le Maroc,", "à votre rythme."].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span
                  className={i === 1 ? "block italic text-gold-gradient" : "block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Une flotte récente, l&apos;assurance tous risques incluse et une livraison où vous voulez. À partir de{" "}
            <span className="font-semibold text-white">{formatMAD(minPrice)}</span> par jour.
          </motion.p>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }} className="mt-10 sm:mt-14">
          <SearchBar />
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/60"
        >
          <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-400" /> Assurance tous risques</li>
          <li className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-gold-400" /> Assistance 24/7</li>
          <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-gold-400" /> Livraison partout au Maroc</li>
        </motion.ul>
      </div>
    </section>
  )
}
