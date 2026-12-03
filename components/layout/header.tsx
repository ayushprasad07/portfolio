"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useRef, useState } from "react"
import { Logo } from "@/components/decorations/logo"
import { Container } from "@/components/layout/container"
import { LanguageSelect } from "@/components/layout/language-select"
import { SocialLinks } from "@/components/layout/social-links"
import { isActivePath, navigation } from "@/data/navigation"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const open = menuPath === pathname
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLUListElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const panel = panelRef.current
    const items = panel
      ? Array.from(panel.querySelectorAll<HTMLElement>("a, button, select"))
      : []
    items[0]?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuPath(null)
        buttonRef.current?.focus()
        return
      }
      if (event.key !== "Tab" || items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header className="fixed top-0 left-0 z-50 w-full before:absolute before:inset-0 before:-z-10 before:backdrop-blur-md">
      <Container className="flex items-center justify-between pt-6 pb-2 sm:pt-8">
        <div>
          <Logo />
        </div>
        <div className="flex items-center">
          <button
            ref={buttonRef}
            type="button"
            className="relative z-50 mx-2 flex w-10 flex-col items-end justify-between gap-2 border-none bg-transparent py-2 outline-none active:scale-95 lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setMenuPath(open ? null : pathname)}
          >
            <span
              className={cn(
                "inline-block h-1 w-full bg-[#d9d9d9] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                open && "translate-x-[3px] translate-y-[3px] rotate-45",
              )}
            />
            <span
              className={cn(
                "inline-block h-1 bg-[#d9d9d9] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
                open
                  ? "w-full translate-x-[3px] -translate-y-[9px] -rotate-45"
                  : "w-[62.5%]",
              )}
            />
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>

          <nav aria-label="Primary">
            <ul
              id={menuId}
              ref={panelRef}
              className={cn(
                "flex items-center gap-8 max-lg:fixed max-lg:top-0 max-lg:left-full max-lg:z-40 max-lg:h-screen max-lg:w-full max-lg:flex-col max-lg:items-start max-lg:bg-background/95 max-lg:pt-24 max-lg:pl-[10%] max-lg:backdrop-blur-xl max-lg:transition-all max-lg:duration-300 max-lg:ease-[cubic-bezier(0.4,0,0.2,1)]",
                open && "max-lg:left-0",
              )}
            >
              {navigation.map((item, index) => {
                const active = isActivePath(pathname, item.href)
                return (
                  <li
                    key={item.href}
                    style={{
                      transitionDelay: open ? `${index * 60}ms` : "0ms",
                    }}
                    className={cn(
                      "max-lg:transition-all max-lg:duration-300",
                      open
                        ? "max-lg:translate-x-0 max-lg:opacity-100"
                        : "max-lg:translate-x-6 max-lg:opacity-0",
                    )}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuPath(null)}
                      className={cn(
                        "whitespace-nowrap text-base leading-7 transition-colors duration-200 max-lg:text-3xl max-lg:leading-9",
                        active
                          ? "font-medium text-white"
                          : "font-normal text-muted hover:text-white",
                      )}
                    >
                      <span className="text-primary">#</span>
                      {item.label}
                    </Link>
                  </li>
                )
              })}
              <li
                style={{
                  transitionDelay: open ? `${navigation.length * 60}ms` : "0ms",
                }}
                className={cn(
                  "max-lg:transition-all max-lg:duration-300",
                  open
                    ? "max-lg:translate-x-0 max-lg:opacity-100"
                    : "max-lg:translate-x-6 max-lg:opacity-0",
                )}
              >
                <LanguageSelect />
              </li>
              <li
                style={{
                  transitionDelay: open ? `${(navigation.length + 1) * 60}ms` : "0ms",
                }}
                className={cn(
                  "mt-12 w-full max-lg:transition-all max-lg:duration-300 lg:hidden",
                  open
                    ? "max-lg:translate-y-0 max-lg:opacity-100"
                    : "max-lg:translate-y-4 max-lg:opacity-0",
                )}
              >
                <SocialLinks className="justify-start gap-6" showLabels={false} />
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  )
}
