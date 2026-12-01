import { Dots } from "@/components/decorations/dots"
import { LogoOutline } from "@/components/decorations/logo-outline"
import { SectionHeading } from "@/components/sections/section-heading"
import { facts } from "@/data/about"

export function Facts() {
  return (
    <section
      className="relative my-24 flex flex-col items-start gap-12"
      aria-labelledby="facts-heading"
    >
      <SectionHeading id="facts-heading" title="my-fun-facts" withLine={false} />
      <div className="flex w-full items-center justify-between gap-12 max-md:flex-col lg:gap-24">
        <div className="flex flex-1 flex-wrap items-center gap-4">
          {facts.map((fact) => (
            <p
              key={fact}
              className="border border-border p-2 text-base text-muted transition-colors duration-200 hover:border-primary hover:text-white"
            >
              {fact}
            </p>
          ))}
        </div>
        <div className="hidden min-h-48 w-1/3 grid-cols-2 lg:grid" aria-hidden>
          <Dots rows={5} cols={5} className="animate-bounce-slow size-16" />
          <LogoOutline className="animate-bounce-slow col-start-2 row-start-2 h-auto w-28 self-end justify-self-end" />
        </div>
      </div>
      <span
        aria-hidden
        className="animate-bounce-slow absolute top-[35%] -left-1/4 hidden size-40 border border-border md:inline-block"
      />
      <Dots
        rows={5}
        cols={5}
        className="animate-bounce-slow absolute top-0 -right-[18%] hidden h-auto w-28 md:block"
      />
    </section>
  )
}
