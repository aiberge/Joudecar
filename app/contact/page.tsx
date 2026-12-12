import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { ContactForm } from "@/components/site/contact-form"
import { Location } from "@/components/home/location"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Joude Car à Oujda par WhatsApp, téléphone ou e-mail. Disponible 7j/7, 24h/24.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Parlons de <em className="text-gold-gradient">votre prochain trajet.</em></>} intro="Une question, un devis longue durée, une livraison spéciale ? Nous répondons en quelques minutes sur WhatsApp." />
      <section className="bg-ivory pt-16">
        <div className="container max-w-4xl">
          <ContactForm />
        </div>
      </section>
      <Location />
    </>
  )
}
