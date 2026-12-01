import Link from "next/link"
import { cn } from "@/lib/utils"

export function SectionHeading({
  id,
  title,
  as = "h2",
  action,
  withLine = true,
  className,
}: {
  id?: string
  title: string
  as?: "h1" | "h2"
  action?: { href: string; label: string }
  withLine?: boolean
  className?: string
}) {
  const Tag = as

  return (
    <div className={cn("flex w-full items-center justify-between gap-4", className)}>
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Tag
          id={id}
          className="shrink-0 text-[28px] leading-none font-medium text-white sm:text-4xl"
        >
          <span className="text-primary">#</span>
          {title}
        </Tag>
        {withLine ? (
          <span
            aria-hidden
            className="h-px flex-1 bg-primary max-w-[160px] sm:max-w-[320px] lg:max-w-[500px]"
          />
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="shrink-0 text-base text-white transition-all duration-200 hover:text-primary"
        >
          {action.label}
        </Link>
      ) : null}
    </div>
  )
}
