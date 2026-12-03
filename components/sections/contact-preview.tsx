import { Dots } from "@/components/decorations/dots"
import { SocialLinks } from "@/components/layout/social-links"
import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { personal } from "@/data/personal"

export function ContactPreview() {
  return (
    <section
      className="relative my-24 flex flex-col items-start gap-10 sm:my-32 sm:gap-12"
      aria-labelledby="contacts-heading"
    >
      <SectionHeading id="contacts-heading" title="contacts" />
      <div className="flex w-full items-center justify-between gap-8 max-md:flex-col">
        <Reveal className="self-start">
          <p className="max-w-xl text-base leading-7 font-medium text-muted">
            Interested in working together, discussing an opportunity or building
            something interesting? Feel free to get in touch.
          </p>
        </Reveal>
        <Reveal delay={0.06} className="self-end max-md:w-full">
          <div className="flex flex-col items-start gap-4 border border-border p-4 transition-colors duration-200 hover:border-primary">
            <h3 className="text-base font-semibold text-white">Message me here</h3>
            <div className="flex flex-col items-start gap-2">
              <SocialLinks className="flex-col items-start gap-2" />
              <a
                href={personal.phoneHref}
                className="inline-flex items-center text-base text-muted transition-colors duration-200 hover:text-primary"
              >
                {personal.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
      <Dots
        rows={4}
        cols={4}
        className="animate-bounce-slow absolute -top-6 right-0 size-10 opacity-70 md:hidden"
      />
      <Dots
        rows={5}
        cols={5}
        className="animate-bounce-slow absolute top-[45%] -left-[21%] hidden h-auto w-28 md:block"
      />
    </section>
  )
}
