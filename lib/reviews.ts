export type Review = { name: string; city: string; rating: number; text: string }

/**
 * Real customer reviews only (e.g. copied from Google with permission).
 * The testimonials section stays hidden while this list is empty.
 */
export const reviews: Review[] = []
