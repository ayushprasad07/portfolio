import { Dots } from "@/components/decorations/dots"
import { LogoOutline } from "@/components/decorations/logo-outline"
import { SectionHeading } from "@/components/sections/section-heading"
import { skillGroups, type SkillGroup } from "@/data/skills"

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <article className="h-fit w-full border border-border bg-background transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:rotate-12 hover:border-primary">
      <h3 className="border-b border-border p-2 text-base font-semibold text-white">
        {group.title}
      </h3>
      <ul className="flex flex-wrap items-start gap-2 p-2 text-base text-muted">
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  )
}

export function Skills({
  groups = skillGroups,
  detailed = false,
}: {
  groups?: SkillGroup[]
  detailed?: boolean
}) {
  if (detailed) {
    return (
      <section className="relative my-24 flex flex-col items-start gap-12" aria-labelledby="skills-heading">
        <SectionHeading id="skills-heading" title="skills" withLine={false} />
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {groups.map((group) => (
            <SkillCard key={group.title} group={group} />
          ))}
        </div>
        <Dots
          rows={5}
          cols={5}
          className="animate-bounce-slow absolute -top-[10%] -right-[21.3%] hidden h-auto w-28 md:block"
        />
      </section>
    )
  }

  const col1 = groups.slice(0, 1)
  const col2 = [groups[1], groups[4]].filter(Boolean)
  const col3 = [groups[2], groups[3], ...groups.slice(5)].filter(Boolean)

  return (
    <section className="my-28 flex flex-col items-center" aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" title="skills" />
      <div className="flex w-full gap-6">
        <div className="relative m-8 hidden min-h-[280px] w-2/5 lg:block" aria-hidden>
          <Dots
            rows={5}
            cols={5}
            className="animate-bounce-slow absolute top-8 left-0 size-16"
          />
          <div className="animate-bounce-slow absolute top-0 right-8 size-20 border border-border" />
          <LogoOutline className="animate-bounce-slow absolute bottom-0 left-4 h-auto w-28" />
          <Dots
            rows={5}
            cols={5}
            className="animate-bounce-slow absolute bottom-1/4 left-1/2 size-16"
          />
          <div className="animate-bounce-slow absolute right-0 bottom-12 size-14 border border-border" />
        </div>
        <div className="mt-12 flex w-full gap-4 max-md:flex-col-reverse lg:w-3/5">
          <div className="flex w-full flex-col items-start gap-4 md:w-1/3">
            {col1.map((group) => (
              <SkillCard key={group.title} group={group} />
            ))}
          </div>
          <div className="flex w-full flex-col items-start gap-4 sm:flex-row md:w-1/3 md:flex-col">
            {col2.map((group) => (
              <SkillCard key={group.title} group={group} />
            ))}
          </div>
          <div className="flex w-full flex-col items-start gap-4 sm:flex-row md:w-1/3 md:flex-col">
            {col3.map((group) => (
              <SkillCard key={group.title} group={group} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
