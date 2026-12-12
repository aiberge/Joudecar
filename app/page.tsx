import { Hero } from "@/components/home/hero"
import { Brands } from "@/components/home/brands"
import { FeaturedFleet } from "@/components/home/featured-fleet"
import { WhyUs } from "@/components/home/why-us"
import { HowItWorks } from "@/components/home/how-it-works"
import { Airport } from "@/components/home/airport"
import { Testimonials } from "@/components/home/testimonials"
import { FaqSection } from "@/components/home/faq-section"
import { Location } from "@/components/home/location"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
      <FeaturedFleet />
      <WhyUs />
      <HowItWorks />
      <Airport />
      <Testimonials />
      <FaqSection />
      <Location />
    </>
  )
}
