import type { Metadata } from "next"
import { ContactForm } from "@/components/contact/contact-form"
import { Dots } from "@/components/decorations/dots"
import { Container } from "@/components/layout/container"
import { SocialLinks } from "@/components/layout/social-links"
import { SectionHeading } from "@/components/sections/section-heading"
import { personal } from "@/data/personal"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Ayush Prasad about freelance work, internships and software projects.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <main id="content">
      <Container className="relative pb-24">
        <header className="pt-16 pb-4">
          <h1 className="mb-3 text-3xl font-semibold text-white">
            <span className="text-primary">/</span>contacts
          </h1>
          <p className="text-base text-muted">Get in touch</p>
        </header>

        <section className="relative my-12 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="max-w-md text-base leading-7 font-medium text-muted">
              I&apos;m interested in freelance opportunities, internships and
              interesting projects. If you have an idea or opportunity, don&apos;t
              hesitate to contact me.
            </p>
            <div className="mt-8 inline-flex flex-col items-start gap-4 border border-border p-4">
              <h2 className="text-base font-semibold text-white">Message me here</h2>
              <ul className="space-y-2 text-muted">
                <li>
                  <a
                    className="transition-colors duration-200 hover:text-primary"
                    href={`mailto:${personal.email}`}
                  >
                    {personal.email}
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors duration-200 hover:text-primary"
                    href={personal.phoneHref}
                  >
                    {personal.phone}
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors duration-200 hover:text-primary"
                    href={personal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    className="transition-colors duration-200 hover:text-primary"
                    href={personal.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <ContactForm />
          <span
            aria-hidden
            className="animate-bounce-slow absolute top-[35%] -right-1/4 hidden size-40 border border-border md:inline-block"
          />
        </section>

        <section
          className="relative flex flex-col items-start gap-6 pt-8"
          aria-labelledby="all-media"
        >
          <SectionHeading id="all-media" title="all-media" withLine={false} />
          <SocialLinks />
          <Dots
            rows={4}
            cols={6}
            className="animate-bounce-slow absolute top-0 -left-[20%] hidden h-auto w-28 md:block"
          />
        </section>
      </Container>
    </main>
  )
}
