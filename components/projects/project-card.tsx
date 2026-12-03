"use client"

import { motion, useReducedMotion } from "framer-motion"
import { OutlineLink } from "@/components/ui/outline-link"
import { ProjectArt } from "@/components/projects/project-art"
import type { Project } from "@/data/projects"
import { cn } from "@/lib/utils"

export function ProjectCard({
  project,
  detailed = false,
}: {
  project: Project
  detailed?: boolean
}) {
  const reduce = useReducedMotion()

  if (detailed) {
    return (
      <motion.article
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        whileHover={reduce ? undefined : { scale: 1.02 }}
        whileTap={reduce ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="flex w-full flex-col border border-border bg-background transition-colors duration-300 hover:border-primary md:flex-row"
      >
        <div className="flex flex-col border-b border-border md:w-[300px] md:shrink-0 md:border-r md:border-b-0 lg:w-[320px]">
          <ProjectArt art={project.art} className="h-[160px] sm:h-[175px]" />
          <ul className="flex flex-wrap items-start gap-x-3 gap-y-1 p-3 text-sm text-muted">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-medium text-white sm:text-2xl">
                {project.name}
              </h3>
              {project.kind === "professional" ? (
                <span className="border border-primary px-2 py-0.5 text-xs text-primary">
                  Professional experience
                </span>
              ) : null}
            </div>
            <p className="text-sm leading-6 text-muted sm:text-base">
              {project.summary}
            </p>
            {project.highlights ? (
              <ul className="space-y-1 text-sm leading-6 text-muted">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="text-primary">
                      -
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div
            className={cn(
              "flex flex-wrap items-start gap-3 pt-1",
              !project.liveUrl && !project.githubUrl && "hidden",
            )}
          >
            {project.liveUrl ? (
              <OutlineLink href={project.liveUrl} external>
                Live &lt;~&gt;
              </OutlineLink>
            ) : null}
            {project.githubUrl ? (
              <OutlineLink href={project.githubUrl} external variant="muted">
                GitHub &gt;=
              </OutlineLink>
            ) : null}
          </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={reduce ? undefined : { scale: 1.05 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="h-fit w-full border border-border bg-background transition-colors duration-300 hover:border-primary"
    >
      <ProjectArt art={project.art} />
      <ul className="flex flex-wrap items-start gap-2 border-t border-b border-border p-2 text-base text-muted">
        {project.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
      <div className="flex flex-col items-start gap-4 p-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-2xl font-medium text-white">{project.name}</h3>
            {project.kind === "professional" ? (
              <span className="border border-primary px-2 py-0.5 text-xs text-primary">
                Professional experience
              </span>
            ) : null}
          </div>
          <p className="text-base leading-6 text-muted">{project.summary}</p>
        </div>
        <div
          className={cn(
            "flex flex-wrap items-start gap-4",
            !project.liveUrl && !project.githubUrl && "hidden",
          )}
        >
          {project.liveUrl ? (
            <OutlineLink href={project.liveUrl} external>
              Live &lt;~&gt;
            </OutlineLink>
          ) : null}
          {project.githubUrl ? (
            <OutlineLink href={project.githubUrl} external variant="muted">
              GitHub &gt;=
            </OutlineLink>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}
