import type { Metadata, Viewport } from "next"
import { Fraunces, Inter } from "next/font/google"
import { Toaster } from "sonner"
import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { MobileCta } from "@/components/site/mobile-cta"
import { SmoothScroll } from "@/components/site/smooth-scroll"
import { site } from "@/lib/site"
import "react-day-picker/style.css"
import "./globals.css"

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Location de voitures à Oujda`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: ["location voiture Oujda", "location voiture Maroc", "navette aéroport Oujda Angads", "Joude Car", "car rental Oujda"],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Location de voitures à Oujda`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico", apple: "/favicon.ico" },
}

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  name: site.name,
  url: site.url,
  telephone: site.phoneRaw,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Yacoub Al Mansour",
    addressLocality: "Oujda",
    addressCountry: "MA",
  },
  geo: { "@type": "GeoCoordinates", latitude: 34.66644, longitude: -1.89981 },
  openingHours: "Mo-Su 00:00-23:59",
  sameAs: [site.social.facebook, site.social.instagram],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
          Aller au contenu
        </a>
        <SmoothScroll />
        <Navbar />
        <main id="contenu">{children}</main>
        <Footer />
        <MobileCta />
        <Toaster position="bottom-center" richColors closeButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
