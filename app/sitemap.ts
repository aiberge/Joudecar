import type { MetadataRoute } from "next"
import { cars } from "@/lib/cars"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/flotte", "/a-propos", "/contact", "/conditions"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }))
  const carPages = cars.map((c) => ({ url: `${site.url}/flotte/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.7 }))
  return [...pages, ...carPages]
}
