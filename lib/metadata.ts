import type { Metadata } from "next"
import { personal } from "@/data/personal"

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Ayush Prasad`,
      description,
      url: path,
    },
  }
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(personal.siteUrl),
  title: {
    default: "Ayush Prasad | Software Engineer & AI Developer",
    template: "%s | Ayush Prasad",
  },
  description: personal.description,
  applicationName: "Ayush Prasad",
  authors: [{ name: personal.name, url: personal.github }],
  creator: personal.name,
  keywords: [
    "Ayush Prasad",
    "software engineer",
    "AI developer",
    "full-stack",
    "portfolio",
    "KIET",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: personal.name,
    title: "Ayush Prasad | Software Engineer & AI Developer",
    description: personal.description,
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Ayush Prasad | Software Engineer & AI Developer",
    description: personal.description,
  },
  robots: { index: true, follow: true },
}
