import { SocialLinks } from "@/components/layout/social-links"
import { SectionHeading } from "@/components/sections/section-heading"
import { Dots } from "@/components/decorations/dots"
import { personal } from "@/data/personal"

export function ContactPreview() {
  return (
    <section
      className="relative my-32 flex flex-col items-start gap-12"
      aria-labelledby="contacts-heading"
    >
      <SectionHeading id="contacts-heading" title="contacts" />
      <div className="flex w-full items-center justify-between gap-8 max-md:flex-col">
        <p className="max-w-xl self-start text-base leading-7 font-medium text-muted">
          Interested in working together, discussing an opportunity or building
          something interesting? Feel free to get in touch.
        </p>
        <div className="flex flex-col items-start gap-4 self-end border border-border p-4 max-md:w-full">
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
      </div>
      <Dots
        rows={5}
        cols={5}
        className="animate-bounce-slow absolute top-[45%] -left-[21%] hidden h-auto w-28 md:block"
      />
    </section>
  )
}
