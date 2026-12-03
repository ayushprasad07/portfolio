import { Dots } from "@/components/decorations/dots"
import { GithubContributions } from "@/components/projects/github-contributions"
import { ProjectGrid } from "@/components/projects/project-grid"
import { SectionHeading } from "@/components/sections/section-heading"
import { featuredProjects } from "@/data/projects"

export function FeaturedProjects() {
  return (
    <section
      className="relative my-16 flex flex-col items-center gap-10 sm:my-20 sm:gap-12"
      aria-labelledby="projects-heading"
    >
      <SectionHeading
        id="projects-heading"
        title="projects"
        action={{ href: "/projects", label: "View all ~~>" }}
      />
      <ProjectGrid projects={featuredProjects} />
      <GithubContributions />
      <Dots
        rows={4}
        cols={4}
        className="animate-bounce-slow absolute -top-6 right-0 size-10 opacity-70 md:hidden"
      />
      <span
        aria-hidden
        className="animate-bounce-slow absolute top-1/2 -right-1/4 hidden size-40 border border-border md:inline-block"
      />
    </section>
  )
}
