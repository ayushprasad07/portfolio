"use client"

import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Dots } from "@/components/decorations/dots"
import { Logo } from "@/components/decorations/logo"
import { LogoOutline } from "@/components/decorations/logo-outline"
import { Container } from "@/components/layout/container"
import { personal } from "@/data/personal"

const HIGHLIGHTS = ["AI / ML", "Full-Stack", "RAG & LLMs", "Cloud & DevOps"]

export function IntroGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [entered, setEntered] = useState(() => pathname !== "/")
  const reduce = useReducedMotion()

  const showIntro = !entered && pathname === "/"

  useEffect(() => {
    if (!showIntro) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [showIntro])

  const handleEnter = () => {
    setEntered(true)
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  return (
    <>
      <AnimatePresence>
        {showIntro ? (
          <motion.section
            key="intro-hi-page"
            aria-label="Welcome"
            initial={{ opacity: 1, y: 0 }}
            exit={
              reduce
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: -36,
                    transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
                  }
            }
            className="fixed inset-0 z-[70] flex min-h-dvh flex-col justify-between overflow-y-auto bg-background py-6 sm:py-8"
          >
            {/* Top subtle brand bar */}
            <Container className="relative z-10 flex items-center justify-between">
              <Logo />
              <span className="border border-border/70 px-2.5 py-1 text-xs text-muted">
                <span className="mr-1.5 inline-block size-2 animate-pulse bg-primary align-middle" />
                portfolio // ready
              </span>
            </Container>

            {/* Main split Hi! stage */}
            <Container className="relative z-10 my-auto py-10 sm:py-16">
              <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-12 lg:gap-20">
                {/* Decorative theme geometry */}
                <LogoOutline className="animate-show-ltr pointer-events-none absolute -top-10 -left-6 -z-10 h-auto w-28 opacity-45 sm:-top-14 sm:-left-10 sm:w-40" />
                <Dots
                  rows={5}
                  cols={5}
                  className="animate-bounce-slow pointer-events-none absolute -right-2 -bottom-10 -z-10 size-16 opacity-70 sm:right-4 sm:-bottom-14 sm:size-24"
                />
                <span
                  aria-hidden
                  className="animate-bounce-slow pointer-events-none absolute top-1/2 -right-28 hidden size-28 border border-border/70 xl:block"
                />

                {/* Left side: Hi! */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="flex flex-col items-start gap-4"
                >
                  <span className="inline-flex items-center gap-2 border border-border px-3 py-1 text-xs text-muted sm:text-sm">
                    <span className="text-primary">&gt;_</span>
                    <span>~/ayush-prasad</span>
                  </span>

                  <h1 className="text-6xl leading-none font-semibold tracking-tight text-white sm:text-8xl lg:text-[7.5rem]">
                    Hi<span className="text-primary">!</span>
                    <span
                      aria-hidden
                      className="animate-blink ml-1 inline-block h-[0.78em] w-[0.14em] translate-y-[0.06em] bg-primary align-baseline"
                    />
                  </h1>

                  <p className="text-lg font-medium text-white sm:text-xl">
                    I&apos;m <span className="text-primary">{personal.name}</span>.
                  </p>
                </motion.div>

                {/* Right side: Description, catchy line & enter button */}
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
                  className="flex flex-col items-start gap-6 border border-border bg-[#1e2228]/70 p-5 transition-colors duration-200 hover:border-primary sm:p-8"
                >
                  <div className="flex w-full items-center justify-between border-b border-border pb-3 text-xs text-muted sm:text-sm">
                    <span>
                      <span className="text-primary">#</span>welcome
                    </span>
                    <span>CSE (AI) · Full-Stack</span>
                  </div>

                  <div className="space-y-4">
                    <p className="text-lg leading-snug font-medium text-white sm:text-2xl">
                      Code that thinks. Systems that scale.{" "}
                      <span className="text-primary">Ideas shipped live.</span>
                    </p>
                    <p className="text-sm leading-6 text-muted sm:text-base sm:leading-7">
                      Welcome to my corner of the web — where intelligent AI
                      pipelines, resilient backend architecture, and sharp
                      interfaces come together. Peek into my projects, drag
                      around my skills, or drop a message.
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {HIGHLIGHTS.map((tag) => (
                      <li
                        key={tag}
                        className="border border-border/50 bg-background px-2.5 py-1 text-xs text-muted"
                      >
                        <span className="text-primary">#</span>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex w-full flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleEnter}
                      autoFocus
                      className="inline-flex items-center gap-3 border border-primary bg-transparent px-5 py-3 text-base font-medium text-white transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#c778dd33] active:scale-95"
                    >
                      <span>Enter the portfolio</span>
                      <span className="text-primary">~~&gt;</span>
                    </button>
                    <span className="text-xs text-muted">
                      {personal.location}
                    </span>
                  </div>
                </motion.div>
              </div>
            </Container>

            {/* Bottom minimal terminal hint */}
            <Container className="relative z-10 flex items-center justify-between text-xs text-muted">
              <span>Built with Next.js &amp; Fira Code</span>
              <span className="hidden sm:inline">
                Click &quot;Enter the portfolio&quot; to explore
              </span>
            </Container>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <div
        aria-hidden={showIntro}
        inert={showIntro}
        className="flex flex-1 flex-col"
      >
        {children}
      </div>
    </>
  )
}
