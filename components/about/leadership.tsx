import { SectionHeading } from "@/components/sections/section-heading"
import { leadership } from "@/data/about"

export function Leadership() {
  return (
    <section
      className="my-20 flex flex-col items-start gap-8"
      aria-labelledby="leadership-heading"
    >
      <SectionHeading id="leadership-heading" title="leadership" withLine={false} />
      <article className="w-full border border-border p-4 transition-colors duration-200 hover:border-primary sm:p-6">
        <h3 className="text-lg font-medium text-white">
          {leadership.role} — {leadership.org}
        </h3>
        <ul className="mt-4 space-y-2 text-muted">
          {leadership.points.map((point) => (
            <li key={point} className="flex gap-2">
              <span aria-hidden className="text-primary">
                -
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </article>
    </section>
  )
}
