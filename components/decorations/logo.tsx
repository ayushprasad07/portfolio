import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 text-base font-bold text-white",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="size-4 shrink-0 text-white"
        fill="currentColor"
      >
        <path d="M8 0v4H4v4H0v8h8v-4h4V8h4V0H8Zm0 8H4V4h4v4Zm4 4H8V8h4v4Z" />
      </svg>
      <span>ayush</span>
    </Link>
  )
}
