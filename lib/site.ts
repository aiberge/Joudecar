export const site = {
  name: "Joude Car",
  url: "https://www.joudecar.net",
  tagline: "Location de voitures premium à Oujda",
  description:
    "Joude Car — location de voitures à Oujda et partout au Maroc. Flotte récente, assurance tous risques, livraison, navette aéroport Oujda-Angads 24/7.",
  phone: "+212 625-831083",
  phoneRaw: "+212625831083",
  whatsapp: "212625831083",
  email: "joudecar@gmail.com",
  address: "Av. Yacoub Al Mansour, Oujda, Maroc",
  city: "Oujda",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3281.535075263833!2d-1.8998052880310843!3d34.66644267281907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd787d450f13d7a3%3A0x8c9f27075bc0ed37!2sJoude%20car!5e0!3m2!1sfr!2sma!4v1730114747553!5m2!1sfr!2sma",
  mapsLink: "https://maps.google.com/?q=Joude+car+Oujda",
  social: {
    facebook: "https://www.facebook.com/JoudeCar/",
    instagram: "https://www.instagram.com/joude.car/",
  },
} as const

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/flotte", label: "Notre flotte" },
  { href: "/#navette", label: "Navette aéroport" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const

/** Pick-up / drop-off places offered in the booking forms. */
export const locations = [
  "Agence Joude Car — Oujda",
  "Aéroport Oujda-Angads",
  "Gare d'Oujda",
  "Saïdia",
  "Nador",
  "Berkane",
  "Livraison à une autre adresse",
] as const

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
