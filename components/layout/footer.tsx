import { Suspense } from "react"
import { Logo } from "@/components/decorations/logo"
import { Container } from "@/components/layout/container"
import { CopyrightYear } from "@/components/layout/copyright-year"
import { SocialLinks } from "@/components/layout/social-links"
import { personal } from "@/data/personal"

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border py-8">
      <Container className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div className="flex flex-col items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <Logo />
            <a
              href={`mailto:${personal.email}`}
              className="text-base text-muted transition-colors duration-200 hover:text-primary"
            >
              {personal.email}
            </a>
          </div>
          <p className="text-base text-white">
            Software engineer and AI / full-stack developer
          </p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <p className="text-2xl font-medium text-white">Media</p>
          <SocialLinks className="gap-2" showLabels={false} />
        </div>
      </Container>
      <Container className="mt-12 text-center">
        <p className="text-base text-muted">
          © Copyright{" "}
          <Suspense fallback="2026">
            <CopyrightYear />
          </Suspense>
          . Made by Ayush Prasad
        </p>
        <p className="mt-2 text-xs text-muted">
          Visual design adapted from Elias&apos;s Portfolio, CC BY 4.0.
        </p>
      </Container>
    </footer>
  )
}
