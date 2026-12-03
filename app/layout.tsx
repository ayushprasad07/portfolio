import type { Metadata } from "next"
import { Fira_Code } from "next/font/google"
import { SideOrnaments } from "@/components/decorations/side-ornaments"
import { IntroGate } from "@/components/intro/intro-gate"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { CustomCursor } from "@/components/motion/custom-cursor"
import { personal } from "@/data/personal"
import { rootMetadata } from "@/lib/metadata"
import "./globals.css"

const fira = Fira_Code({
  variable: "--font-fira",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = rootMetadata

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  email: personal.email,
  telephone: personal.phone,
  url: personal.siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ghaziabad",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  sameAs: [personal.github, personal.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "KIET Group of Institutions",
  },
  description: personal.description,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fira.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <CustomCursor />
        <IntroGate>
          <SideOrnaments />
          <Header />
          <div className="flex-1 pt-[68px]">{children}</div>
          <Footer />
        </IntroGate>
      </body>
    </html>
  )
}
