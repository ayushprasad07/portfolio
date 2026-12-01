import { ProjectCard } from "@/components/projects/project-card"
import type { Project } from "@/data/projects"

export function ProjectGrid({
  projects,
  detailed = false,
}: {
  projects: Project[]
  detailed?: boolean
}) {
  if (detailed) {
    return (
      <div className="flex w-full flex-col gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} detailed />
        ))}
      </div>
    )
  }

  return (
    <div className="grid w-full grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}
