import Image from "next/image"
import { Dots } from "@/components/decorations/dots"
import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { OutlineLink } from "@/components/ui/outline-link"
import { aboutPreview } from "@/data/about"

export function AboutPreview() {
  return (
    <section
      className="relative my-20 flex items-center gap-12 max-md:flex-col sm:my-28 lg:gap-40"
      aria-labelledby="about-heading"
    >
      <Reveal className="flex w-full flex-1 flex-col items-start gap-8">
        <SectionHeading id="about-heading" title="about-me" />
        <div className="space-y-4 text-base leading-7 text-muted">
          {aboutPreview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <OutlineLink href="/about">Read more -&gt;</OutlineLink>
      </Reveal>
      <Reveal
        delay={0.08}
        className="relative w-full max-w-[340px] shrink-0 md:w-5/12 md:max-w-none"
      >
        <Dots
          rows={5}
          cols={5}
          className="animate-bounce-slow absolute top-[10%] left-0 h-16 w-16 sm:h-20 sm:w-20"
        />
        <Dots
          rows={4}
          cols={6}
          className="animate-bounce-slow absolute top-1/2 right-0 h-12 w-24 sm:h-14 sm:w-28"
        />
        <Image
          src="/images/about1.png"
          alt="Hooded figure with one hand raised, face hidden."
          width={678}
          height={1014}
          className="h-auto w-full border-b border-primary object-contain object-top"
        />
      </Reveal>
      <span
        aria-hidden
        className="animate-bounce-slow absolute top-[37%] -left-1/4 hidden size-40 border border-border md:inline-block"
      />
      <Dots
        rows={5}
        cols={5}
        className="animate-bounce-slow absolute top-[58%] -right-[18%] hidden h-auto w-28 md:block"
      />
    </section>
  )
}
