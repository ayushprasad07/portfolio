import { SectionHeading } from "@/components/sections/section-heading"
import { awsVerificationPortal, certifications } from "@/data/about"

export function Certifications() {
  return (
    <section
      className="my-20 flex flex-col items-start gap-8"
      aria-labelledby="certifications-heading"
    >
      <SectionHeading
        id="certifications-heading"
        title="certifications"
        withLine={false}
      />
      <div className="grid w-full gap-4 lg:grid-cols-2">
        {certifications.map((item) => (
          <article
            key={item.validationId}
            className="border border-border p-4 transition-colors duration-200 hover:border-primary"
          >
            <h3 className="text-base leading-6 font-medium text-white">{item.name}</h3>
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
        ))}
      </div>
    </section>
  )
}
