import type { MetadataRoute } from "next"
import { personal } from "@/data/personal"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/about", "/contact"].map((path) => ({
    url: `${personal.siteUrl}${path}`,
  }))
}
