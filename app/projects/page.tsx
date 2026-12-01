import type { Metadata } from "next"
import { Dots } from "@/components/decorations/dots"
import { Container } from "@/components/layout/container"
import { GithubContributions } from "@/components/projects/github-contributions"
import { ProjectGrid } from "@/components/projects/project-grid"
import { SectionHeading } from "@/components/sections/section-heading"
import { projects, smallProjects } from "@/data/projects"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Ayush Prasad, including AI-Tute, GitRead, CommunityHub and freelance work on NovaPrompt.",
  path: "/projects",
})

export default function ProjectsPage() {
  return (
    <main id="content">
      <Container className="relative pb-12">
        <header className="pt-12 pb-2">
          <h1 className="mb-3 text-3xl font-semibold text-white">
            <span className="text-primary">/</span>projects
          </h1>
          <p className="text-base text-muted">List of my projects</p>
        </header>

        <section
          className="relative my-10 flex flex-col items-start gap-8"
          aria-labelledby="complete-apps"
        >
          <SectionHeading id="complete-apps" title="complete-apps" withLine={false} />
          <ProjectGrid projects={projects} detailed />
          <Dots
            rows={4}
            cols={6}
            className="animate-bounce-slow absolute top-[20%] -left-[20%] hidden h-auto w-28 md:block"
          />
          <span
            aria-hidden
            className="animate-bounce-slow absolute top-[10%] -right-1/4 hidden size-40 border border-border md:inline-block"
          />
        </section>

        <section
          className="relative my-14 flex flex-col items-start gap-8"
          aria-labelledby="github-activity"
        >
          <SectionHeading id="github-activity" title="github-activity" withLine={false} />
          <GithubContributions />
        </section>

        <section
          className="relative my-14 flex flex-col items-start gap-8"
          aria-labelledby="small-projects"
        >
          <SectionHeading id="small-projects" title="small-projects" withLine={false} />
          {smallProjects.length > 0 ? (
            <ProjectGrid projects={smallProjects} />
          ) : (
            <p className="max-w-xl border border-border p-4 text-muted">
              No smaller projects are listed yet. This section stays empty until
              real project details are added.
            </p>
          )}
          <span
            aria-hidden
            className="animate-bounce-slow absolute top-0 -left-1/4 hidden size-40 border border-border md:inline-block"
          />
          <Dots
            rows={5}
            cols={5}
            className="animate-bounce-slow absolute top-[20%] -right-[18%] hidden h-auto w-28 md:block"
          />
        </section>
      </Container>
    </main>
  )
}
