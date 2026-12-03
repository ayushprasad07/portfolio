"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useState } from "react"
import { Dots } from "@/components/decorations/dots"
import { LogoOutline } from "@/components/decorations/logo-outline"
import { SectionHeading } from "@/components/sections/section-heading"
import { facts } from "@/data/about"
import { cn } from "@/lib/utils"

export function Facts() {
  const [selected, setSelected] = useState<string[]>([])
  const reduce = useReducedMotion()

  const toggleFact = (fact: string) => {
    setSelected((prev) =>
      prev.includes(fact) ? prev.filter((item) => item !== fact) : [...prev, fact],
    )
  }

  return (
    <section
      className="relative my-20 flex flex-col items-start gap-10 sm:my-24 sm:gap-12"
      aria-labelledby="facts-heading"
    >
      <SectionHeading id="facts-heading" title="my-fun-facts" withLine={false} />
      <div className="flex w-full items-center justify-between gap-10 max-md:flex-col lg:gap-24">
        <div className="flex flex-1 flex-wrap items-center gap-3 sm:gap-4">
          {facts.map((fact, index) => {
            const active = selected.includes(fact)
            return (
              <motion.button
                key={fact}
                type="button"
                onClick={() => toggleFact(fact)}
                aria-pressed={active}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                whileHover={reduce ? undefined : { y: -3, borderColor: "#c778dd" }}
                whileTap={reduce ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                className={cn(
                  "border p-2 text-left text-sm transition-colors duration-200 sm:text-base",
                  active
                    ? "border-primary bg-[#c778dd22] text-white"
                    : "border-border text-muted hover:text-white",
                )}
              >
                {fact}
              </motion.button>
            )
          })}
        </div>
        <div
          className="flex w-full items-center justify-between gap-6 lg:grid lg:min-h-48 lg:w-1/3 lg:grid-cols-2"
          aria-hidden
        >
          <Dots rows={5} cols={5} className="animate-bounce-slow size-14 sm:size-16" />
          <LogoOutline className="animate-bounce-slow h-auto w-20 sm:w-28 lg:col-start-2 lg:row-start-2 lg:self-end lg:justify-self-end" />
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
