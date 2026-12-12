/**
 * Central list of the site's photos.
 *
 * `src: null` means the image is still being produced: an elegant
 * placeholder is shown instead. When a file is ready, drop it in
 * /public/images and set its path here — nothing else to change.
 */
export type SiteImage = { src: string | null; alt: string; prompt: number }

export const images = {
  hero: { src: "/images/hero.webp", alt: "SUV premium sur une route côtière du Maroc au coucher du soleil", prompt: 1 },
  heroMobile: { src: "/images/hero-mobile.webp", alt: "SUV premium sur une route du Maroc", prompt: 2 },
  airport: { src: "/images/airport.webp", alt: "Aéroport Oujda-Angads", prompt: 3 },
  delivery: { src: "/images/delivery.webp", alt: "Remise des clés à un client devant la voiture", prompt: 4 },
  about: { src: "/images/about.webp", alt: "Agence Joude Car", prompt: 5 },
  roadtrip1: { src: "/images/roadtrip-1.webp", alt: "Route de montagne dans l'Oriental", prompt: 6 },
  roadtrip2: { src: "/images/roadtrip-2.webp", alt: "Route côtière de Saïdia", prompt: 7 },
} satisfies Record<string, SiteImage>
