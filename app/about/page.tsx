import type { Metadata } from "next"
import Image from "next/image"
import { Certifications } from "@/components/about/certifications"
import { Education } from "@/components/about/education"
import { Facts } from "@/components/about/facts"
import { Leadership } from "@/components/about/leadership"
import { Dots } from "@/components/decorations/dots"
import { Container } from "@/components/layout/container"
import { Skills } from "@/components/sections/skills"
import { OutlineLink } from "@/components/ui/outline-link"
import { aboutBio } from "@/data/about"
import { personal } from "@/data/personal"
import { skillGroups, toolGroup } from "@/data/skills"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Ayush Prasad, a Computer Science and Engineering (AI) undergraduate at KIET Group of Institutions.",
  path: "/about",
})

export default function AboutPage() {
  return (
    <main id="content">
      <Container className="relative pb-8">
        <header className="pt-16 pb-4">
          <h1 className="mb-3 text-3xl font-semibold text-white">
            <span className="text-primary">/</span>about-me
          </h1>
          <p className="text-base text-muted">Who am I?</p>
        </header>

        <section className="relative mb-24 flex items-center gap-12 pt-8 max-md:flex-col lg:gap-40">
          <div className="flex-1">
            <div className="space-y-4 text-base leading-7 text-muted">
              {aboutBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-4 text-base leading-7 text-muted">
              Based in {personal.location}. You can reach me at{" "}
              <a
                className="text-white transition-colors duration-200 hover:text-primary"
                href={`mailto:${personal.email}`}
              >
                {personal.email}
              </a>
              .
            </p>
            <OutlineLink
              href={personal.resumePath}
              download={personal.resumeFilename}
              className="mt-8"
            >
              Download resume
            </OutlineLink>
          </div>
          <div className="relative w-full max-w-[340px] shrink-0 md:w-5/12 md:max-w-none">
            <Dots
              rows={5}
              cols={5}
              className="animate-bounce-slow absolute top-[10%] left-0 h-20 w-20"
            />
            <Dots
              rows={4}
              cols={6}
              className="animate-bounce-slow absolute top-1/2 right-0 h-14 w-28"
            />
            <Image
              src="/images/about1.png"
              alt="Hooded figure with one hand raised, face hidden."
              width={678}
              height={1014}
              priority
              className="h-auto w-full border-b border-primary object-contain object-top"
            />
          </div>
          <span
            aria-hidden
            className="animate-bounce-slow absolute top-[20%] -right-1/4 hidden size-40 border border-border md:inline-block"
          />
          <Dots
            rows={4}
            cols={6}
            className="animate-bounce-slow absolute top-[45%] -left-[20%] hidden h-auto w-28 md:block"
          />
        </section>

        <Skills groups={[...skillGroups, toolGroup]} detailed />
        <Education />
        <Certifications />
        <Leadership />
        <Facts />
      </Container>
    </main>
  )
}
