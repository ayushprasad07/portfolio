import Link from "next/link"
import { cn } from "@/lib/utils"

const variants = {
  primary:
    "border-primary text-white hover:bg-[#c778dd33] active:bg-[#c778dd33]",
  muted:
    "border-border text-muted hover:bg-[#abb2bf33] hover:text-white active:bg-[#abb2bf33] active:text-white",
}

type OutlineLinkProps = {
  href: string
  children: React.ReactNode
  variant?: keyof typeof variants
  className?: string
  external?: boolean
  download?: string
}

export function OutlineLink({
  href,
  children,
  variant = "primary",
  className,
  external,
  download,
}: OutlineLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center border px-4 py-2 text-base font-medium whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] active:scale-95",
    variants[variant],
    className,
  )

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    )
  }

  if (download) {
    return (
      <a href={href} className={classes} download={download}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
