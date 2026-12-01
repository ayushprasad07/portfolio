"use client"

import { useEffect, useState } from "react"

export function CustomCursor() {
  const [point, setPoint] = useState({ x: -40, y: -40 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)")
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")

    const enable = () => {
      const on = media.matches && !motion.matches
      setVisible(on)
      document.documentElement.classList.toggle("has-custom-cursor", on)
    }

    enable()
    media.addEventListener("change", enable)
    motion.addEventListener("change", enable)

    const move = (event: MouseEvent) => {
      setPoint({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener("mousemove", move)
    return () => {
      media.removeEventListener("change", enable)
      motion.removeEventListener("change", enable)
      window.removeEventListener("mousemove", move)
      document.documentElement.classList.remove("has-custom-cursor")
    }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[90]"
      style={{ transform: `translate(${point.x}px, ${point.y}px)` }}
    >
      <span className="absolute size-2 -translate-x-1/2 -translate-y-1/2 bg-primary" />
      <span className="absolute size-6 -translate-x-1/2 -translate-y-1/2 border border-primary/80" />
    </div>
  )
}
