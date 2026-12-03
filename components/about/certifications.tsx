import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/sections/section-heading"
import { awsVerificationPortal, certifications } from "@/data/about"

export function Certifications() {
  return (
    <section
      className="my-16 flex flex-col items-start gap-8 sm:my-20"
      aria-labelledby="certifications-heading"
    >
      <SectionHeading
        id="certifications-heading"
        title="certifications"
        withLine={false}
      />
      <div className="grid w-full gap-4 lg:grid-cols-2">
        {certifications.map((item, index) => (
          <Reveal key={item.validationId} delay={index * 0.05}>
            <article className="h-full border border-border p-4 transition-all duration-200 hover:border-primary active:scale-[0.99] active:border-primary">
              <h3 className="text-base leading-6 font-medium text-white">
                {item.name}
              </h3>
              <p className="mt-2 text-muted">{item.issuer}</p>
              <p className="mt-1 text-sm text-muted">{item.period}</p>
              <p className="mt-3 text-xs break-all text-muted">
                Validation ID {item.validationId}
              </p>
              <a
                href={awsVerificationPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-10 items-center text-sm text-primary hover:underline"
              >
                Verify on the AWS portal
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
