import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { education } from "@/data/about"

export function Education() {
  return (
    <section
      className="my-16 flex flex-col items-start gap-8 sm:my-20"
      aria-labelledby="education-heading"
    >
      <SectionHeading id="education-heading" title="education" withLine={false} />
      <div className="grid w-full gap-4 md:grid-cols-2">
        {education.map((item, index) => (
          <Reveal key={item.school} delay={index * 0.05}>
            <article className="h-full border border-border p-4 transition-all duration-200 hover:border-primary active:scale-[0.99] active:border-primary">
              <h3 className="text-lg font-medium text-white">{item.school}</h3>
              <p className="mt-2 text-muted">{item.credential}</p>
              <p className="mt-3 text-sm text-muted">{item.place}</p>
              <p className="text-sm text-muted">{item.period}</p>
              <p className="mt-2 text-sm text-primary">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
