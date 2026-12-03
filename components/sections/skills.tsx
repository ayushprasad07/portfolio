"use client"

import { motion, useReducedMotion } from "framer-motion"
import { GripHorizontal, RotateCcw } from "lucide-react"
import { useRef, useState } from "react"
import { Dots } from "@/components/decorations/dots"
import { LogoOutline } from "@/components/decorations/logo-outline"
import { SectionHeading } from "@/components/sections/section-heading"
import { skillGroups, type SkillGroup } from "@/data/skills"
import { cn } from "@/lib/utils"

function DraggableSkillCard({
  group,
  compact = false,
  arenaRef,
  zIndex,
  onActivate,
  onMove,
}: {
  group: SkillGroup
  compact?: boolean
  arenaRef: React.RefObject<HTMLDivElement | null>
  zIndex: number
  onActivate: () => void
  onMove: () => void
}) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      drag
      dragConstraints={arenaRef}
      dragElastic={0}
      dragMomentum={false}
      onPointerDown={onActivate}
      onDragStart={() => {
        onActivate()
        onMove()
      }}
      whileHover={
        reduce
          ? { borderColor: "#c778dd" }
          : { rotate: compact ? 3 : 8, borderColor: "#c778dd" }
      }
      whileTap={reduce ? undefined : { scale: 1.02 }}
      whileDrag={
        reduce
          ? { borderColor: "#c778dd" }
          : {
              scale: 1.04,
              rotate: 2,
              borderColor: "#c778dd",
              boxShadow: "0 10px 28px rgba(199, 120, 221, 0.22)",
            }
      }
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      style={{ zIndex, touchAction: "none" }}
      className={cn(
        "relative h-fit cursor-grab select-none border border-border bg-background active:cursor-grabbing",
        compact
          ? "w-[calc(50%-0.375rem)] sm:w-[205px] lg:w-[215px]"
          : "w-full",
      )}
    >
      <h3
        className={cn(
          "flex items-center justify-between gap-1.5 border-b border-border font-semibold text-white",
          compact
            ? "px-2 py-1.5 text-xs sm:px-2.5 sm:py-2 sm:text-sm"
            : "p-2 text-base",
        )}
      >
        <span className="truncate">{group.title}</span>
        <GripHorizontal
          aria-hidden
          className="size-3.5 shrink-0 text-muted/70"
        />
      </h3>
      <ul
        className={cn(
          "flex flex-wrap items-start text-muted",
          compact
            ? "gap-1 p-2 text-[11px] leading-snug sm:gap-1.5 sm:p-2.5 sm:text-xs"
            : "gap-2 p-2 text-sm sm:text-base",
        )}
      >
        {group.items.map((item) => (
          <li
            key={item}
            className={
              compact
                ? "border border-border/35 bg-[#1e2228] px-1.5 py-0.5 break-words"
                : undefined
            }
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}

export function Skills({
  groups = skillGroups,
  detailed = false,
}: {
  groups?: SkillGroup[]
  detailed?: boolean
}) {
  const arenaRef = useRef<HTMLDivElement>(null)
  const mobileArenaRef = useRef<HTMLDivElement>(null)
  const [zOrder, setZOrder] = useState<string[]>([])
  const [moved, setMoved] = useState(false)
  const [resetKey, setResetKey] = useState(0)

  const bringToFront = (title: string) => {
    setZOrder((prev) => [...prev.filter((item) => item !== title), title])
  }

  const getZIndex = (title: string) => {
    const idx = zOrder.indexOf(title)
    return idx === -1 ? 1 : idx + 2
  }

  const handleReset = () => {
    setResetKey((prev) => prev + 1)
    setZOrder([])
    setMoved(false)
  }

  if (detailed) {
    return (
      <section
        className="relative my-20 flex flex-col items-start gap-6 sm:my-24 sm:gap-8"
        aria-labelledby="skills-heading"
      >
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <SectionHeading
            id="skills-heading"
            title="skills"
            withLine={false}
            className="w-auto"
          />
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted">
              Drag cards inside the box
            </span>
            {moved ? (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 border border-primary px-2.5 py-1 text-xs text-white transition-colors duration-200 hover:bg-[#c778dd33] active:scale-95"
              >
                <RotateCcw className="size-3" />
                Reset
              </button>
            ) : null}
          </div>
        </div>

        <div
          ref={arenaRef}
          className="relative min-h-[540px] w-full overflow-hidden border border-border/60 bg-[#1e2228]/35 p-3 pb-24 sm:min-h-[430px] sm:p-5 sm:pb-24"
        >
          <Dots
            rows={4}
            cols={4}
            className="animate-bounce-slow pointer-events-none absolute right-3 bottom-3 size-12 opacity-40"
          />
          <div
            aria-hidden
            className="animate-bounce-slow pointer-events-none absolute bottom-4 left-4 size-10 border border-border/40"
          />
          <div
            key={resetKey}
            className="relative flex flex-wrap items-start gap-3 sm:gap-4"
          >
            {groups.map((group) => (
              <DraggableSkillCard
                key={group.title}
                group={group}
                compact
                arenaRef={arenaRef}
                zIndex={getZIndex(group.title)}
                onActivate={() => bringToFront(group.title)}
                onMove={() => setMoved(true)}
              />
            ))}
          </div>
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
    <section
      className="my-20 flex flex-col items-center sm:my-28"
      aria-labelledby="skills-heading"
    >
      <div className="flex w-full items-center justify-between gap-4">
        <SectionHeading id="skills-heading" title="skills" />
        {moved ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex shrink-0 items-center gap-1.5 border border-primary px-2.5 py-1 text-xs text-white transition-colors duration-200 hover:bg-[#c778dd33] active:scale-95"
          >
            <RotateCcw className="size-3" />
            Reset
          </button>
        ) : null}
      </div>

      {/* Mobile compact animated ornament row + bounded small draggable skill cards */}
      <div className="mt-6 w-full md:hidden">
        <div
          className="mb-4 flex items-center justify-between px-1"
          aria-hidden
        >
          <div className="flex items-center gap-4">
            <Dots rows={4} cols={4} className="animate-bounce-slow size-11" />
            <div className="animate-bounce-slow size-9 border border-border" />
            <LogoOutline className="animate-bounce-slow h-auto w-10" />
          </div>
          <span className="text-xs text-muted">Drag cards inside</span>
        </div>

        <div
          ref={mobileArenaRef}
          className="relative min-h-[470px] w-full overflow-hidden border border-border/60 bg-[#1e2228]/35 p-3 pb-20"
        >
          <div
            key={`mobile-${resetKey}`}
            className="relative flex flex-wrap items-start gap-3"
          >
            {groups.map((group) => (
              <DraggableSkillCard
                key={group.title}
                group={group}
                compact
                arenaRef={mobileArenaRef}
                zIndex={getZIndex(group.title)}
                onActivate={() => bringToFront(group.title)}
                onMove={() => setMoved(true)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop / tablet Elias 3-column staggered layout with draggable cards */}
      <div className="hidden w-full gap-6 md:flex">
        <div
          className="relative m-8 hidden min-h-[280px] w-2/5 lg:block"
          aria-hidden
        >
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
        <div
          ref={arenaRef}
          className="relative mt-12 w-full overflow-hidden p-2 lg:w-3/5"
        >
          <div key={resetKey} className="flex w-full gap-4">
            <div className="flex w-1/3 flex-col items-start gap-4">
              {col1.map((group) => (
                <DraggableSkillCard
                  key={group.title}
                  group={group}
                  arenaRef={arenaRef}
                  zIndex={getZIndex(group.title)}
                  onActivate={() => bringToFront(group.title)}
                  onMove={() => setMoved(true)}
                />
              ))}
            </div>
            <div className="flex w-1/3 flex-col items-start gap-4">
              {col2.map((group) => (
                <DraggableSkillCard
                  key={group.title}
                  group={group}
                  arenaRef={arenaRef}
                  zIndex={getZIndex(group.title)}
                  onActivate={() => bringToFront(group.title)}
                  onMove={() => setMoved(true)}
                />
              ))}
            </div>
            <div className="flex w-1/3 flex-col items-start gap-4">
              {col3.map((group) => (
                <DraggableSkillCard
                  key={group.title}
                  group={group}
                  arenaRef={arenaRef}
                  zIndex={getZIndex(group.title)}
                  onActivate={() => bringToFront(group.title)}
                  onMove={() => setMoved(true)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
