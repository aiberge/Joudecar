export type Category = "Citadine" | "Berline" | "Crossover" | "SUV"
export type Transmission = "Manuelle" | "Automatique"
export type Fuel = "Essence" | "Diesel"

export type Car = {
  slug: string
  name: string
  brand: string
  category: Category
  /** Price per day, in MAD */
  price: number
  /** Current photo (kept until the studio photo is ready) */
  image: string
  /** Uniform studio photo — see redesign-plan.md prompts 9–23 */
  studioImage: string | null
  featured: boolean
  transmission: Transmission
  seats: number
  doors: number
  luggage: number
  fuel: Fuel
  maxSpeed: number
  trunkSize: number
  tagline: string
}

export const cars: Car[] = [
  { slug: "kia-picanto", name: "Kia Picanto", brand: "Kia", category: "Citadine", price: 249, image: "/kia.jpg", studioImage: "/images/cars/kia-picanto.webp", featured: false, transmission: "Manuelle", seats: 4, doors: 5, luggage: 2, fuel: "Essence", maxSpeed: 160, trunkSize: 255, tagline: "Agile et économique, idéale en ville." },
  { slug: "renault-clio-4", name: "Renault Clio 4", brand: "Renault", category: "Citadine", price: 249, image: "/clio4.jpeg", studioImage: "/images/cars/renault-clio-4.webp", featured: false, transmission: "Manuelle", seats: 5, doors: 5, luggage: 2, fuel: "Diesel", maxSpeed: 180, trunkSize: 300, tagline: "La valeur sûre, sobre et confortable." },
  { slug: "citroen-c-elysee", name: "Citroën C-Elysée", brand: "Citroën", category: "Berline", price: 269, image: "/Celyse.jpg", studioImage: "/images/cars/citroen-c-elysee.webp", featured: false, transmission: "Manuelle", seats: 5, doors: 4, luggage: 3, fuel: "Diesel", maxSpeed: 180, trunkSize: 506, tagline: "Grand coffre, parfaite pour les longs trajets." },
  { slug: "citroen-c3", name: "Citroën C3", brand: "Citroën", category: "Citadine", price: 269, image: "/c3.jpg", studioImage: "/images/cars/citroen-c3.webp", featured: false, transmission: "Manuelle", seats: 5, doors: 5, luggage: 2, fuel: "Diesel", maxSpeed: 170, trunkSize: 300, tagline: "Design moderne et suspension douce." },
  { slug: "dacia-logan", name: "Dacia Logan", brand: "Dacia", category: "Berline", price: 300, image: "/dacia.jpg", studioImage: "/images/cars/dacia-logan.webp", featured: false, transmission: "Manuelle", seats: 5, doors: 4, luggage: 3, fuel: "Diesel", maxSpeed: 170, trunkSize: 510, tagline: "Spacieuse et robuste pour toute la famille." },
  { slug: "dacia-sandero-stepway", name: "Dacia Stepway", brand: "Dacia", category: "Crossover", price: 300, image: "/dacia-Stepway.webp", studioImage: "/images/cars/dacia-sandero-stepway.webp", featured: false, transmission: "Manuelle", seats: 5, doors: 5, luggage: 3, fuel: "Diesel", maxSpeed: 170, trunkSize: 478, tagline: "Position haute, prête pour toutes les routes." },
  { slug: "renault-clio-5", name: "Renault Clio 5", brand: "Renault", category: "Citadine", price: 299, image: "/clio24.jpg", studioImage: "/images/cars/renault-clio-5.webp", featured: true, transmission: "Manuelle", seats: 5, doors: 5, luggage: 2, fuel: "Diesel", maxSpeed: 180, trunkSize: 391, tagline: "La citadine la plus demandée de notre flotte." },
  { slug: "opel-corsa", name: "Opel Corsa", brand: "Opel", category: "Citadine", price: 299, image: "/corsa.png", studioImage: "/images/cars/opel-corsa.webp", featured: false, transmission: "Manuelle", seats: 5, doors: 5, luggage: 2, fuel: "Diesel", maxSpeed: 185, trunkSize: 309, tagline: "Dynamique, connectée et très sobre." },
  { slug: "hyundai-i20", name: "Hyundai i20", brand: "Hyundai", category: "Citadine", price: 299, image: "/i20.jpg", studioImage: "/images/cars/hyundai-i20.webp", featured: false, transmission: "Manuelle", seats: 5, doors: 5, luggage: 2, fuel: "Diesel", maxSpeed: 170, trunkSize: 352, tagline: "Bien équipée et agréable à conduire." },
  { slug: "hyundai-i10-automatique", name: "Hyundai i10", brand: "Hyundai", category: "Citadine", price: 299, image: "/bva.webp", studioImage: "/images/cars/hyundai-i10-automatique.webp", featured: false, transmission: "Automatique", seats: 4, doors: 5, luggage: 2, fuel: "Essence", maxSpeed: 160, trunkSize: 252, tagline: "Boîte automatique, la ville sans effort." },
  { slug: "peugeot-208", name: "Peugeot 208", brand: "Peugeot", category: "Citadine", price: 339, image: "/208.jpeg", studioImage: null, featured: true, transmission: "Manuelle", seats: 5, doors: 5, luggage: 2, fuel: "Diesel", maxSpeed: 185, trunkSize: 311, tagline: "Style affirmé et i-Cockpit premium." },
  { slug: "hyundai-accent", name: "Hyundai Accent", brand: "Hyundai", category: "Berline", price: 349, image: "/acc.avif", studioImage: "/images/cars/hyundai-accent.webp", featured: false, transmission: "Automatique", seats: 5, doors: 4, luggage: 3, fuel: "Diesel", maxSpeed: 190, trunkSize: 480, tagline: "Berline automatique, confort de route." },
  { slug: "cupra-leon", name: "Cupra Leon", brand: "Cupra", category: "Berline", price: 599, image: "/cupra.png", studioImage: "/images/cars/cupra-leon.webp", featured: true, transmission: "Automatique", seats: 5, doors: 5, luggage: 4, fuel: "Diesel", maxSpeed: 205, trunkSize: 445, tagline: "Sportive et raffinée, pour se faire plaisir." },
  { slug: "hyundai-tucson", name: "Hyundai Tucson", brand: "Hyundai", category: "SUV", price: 699, image: "/tucson.webp", studioImage: "/images/cars/hyundai-tucson.webp", featured: true, transmission: "Automatique", seats: 5, doors: 5, luggage: 4, fuel: "Diesel", maxSpeed: 200, trunkSize: 620, tagline: "SUV premium, espace et sérénité." },
  { slug: "volkswagen-t-roc", name: "Volkswagen T-Roc", brand: "Volkswagen", category: "SUV", price: 699, image: "/Trok.jpg", studioImage: "/images/cars/volkswagen-t-roc.webp", featured: true, transmission: "Automatique", seats: 5, doors: 5, luggage: 4, fuel: "Diesel", maxSpeed: 205, trunkSize: 445, tagline: "Le SUV compact au caractère affirmé." },
]

export const categories: Category[] = ["Citadine", "Berline", "Crossover", "SUV"]

export const carImage = (car: Car) => car.studioImage ?? car.image

export const getCar = (slug: string) => cars.find((c) => c.slug === slug)

export const minPrice = Math.min(...cars.map((c) => c.price))

export function formatMAD(value: number) {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value) + " MAD"
}

/** Studio photos fill their frame; legacy photos are contained with padding. */
export const carImageFit = (car: Car) => (car.studioImage ? "object-cover" : "object-contain p-6 mix-blend-multiply")
