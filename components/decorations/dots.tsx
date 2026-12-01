import { cn } from "@/lib/utils"

export function Dots({
  rows = 5,
  cols = 5,
  className,
}: {
  rows?: number
  cols?: number
  className?: string
}) {
  const gap = 12
  const radius = 2
  const width = cols * gap
  const height = rows * gap
  const circles = []

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      circles.push(
        <circle
          key={`${col}-${row}`}
          cx={radius + col * gap}
          cy={radius + row * gap}
          r={radius}
          fill="currentColor"
        />,
      )
    }
  }

  return (
    <svg
      aria-hidden
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("text-border", className)}
    >
      {circles}
    </svg>
  )
}
