import { cn } from "@/lib/utils"

/**
 * Geometric interlocking squares outline mark matching the Elias portfolio motif.
 */
export function LogoOutline({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 156 156"
      fill="none"
      className={cn("text-primary", className)}
    >
      <path
        d="M39 78V117H0V39H78V0H156V78H117V156H39V117"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="39" y="39" width="39" height="39" stroke="currentColor" strokeWidth="2" />
      <rect x="78" y="78" width="39" height="39" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

