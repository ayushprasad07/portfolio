"use client"

import { useEffect, useMemo, useState } from "react"
import type {
  ContributionDay,
  ContributionResponse,
} from "@/app/api/github-contributions/route"
import { GithubIcon } from "@/components/icons/brands"
import { personal } from "@/data/personal"
import { cn } from "@/lib/utils"

const LEVEL_COLORS: Record<ContributionDay["level"], string> = {
  0: "#1e2228",
  1: "#4b3556",
  2: "#7a4c8d",
  3: "#a663ba",
  4: "#c778dd",
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

function buildCalendarWeeks(days: ContributionDay[]): {
  weeks: Array<Array<ContributionDay | null>>
  monthLabels: Array<{ index: number; label: string }>
} {
  if (days.length === 0) {
    return { weeks: [], monthLabels: [] }
  }

  const firstDate = new Date(`${days[0].date}T00:00:00Z`)
  const leadingEmpty = firstDate.getUTCDay()
  const padded: Array<ContributionDay | null> = [
    ...Array.from({ length: leadingEmpty }, () => null),
    ...days,
  ]

  const weeks: Array<Array<ContributionDay | null>> = []
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7)
    while (slice.length < 7) slice.push(null)
    weeks.push(slice)
  }

  const monthLabels: Array<{ index: number; label: string }> = []
  let lastMonth = -1
  weeks.forEach((week, index) => {
    const firstDay = week.find((d) => d !== null)
    if (!firstDay) return
    const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth()
    if (month !== lastMonth) {
      if (monthLabels.length === 0 || index - monthLabels[monthLabels.length - 1].index >= 3) {
        monthLabels.push({ index, label: MONTHS[month] })
      }
      lastMonth = month
    }
  })

  return { weeks, monthLabels }
}

function formatDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function GithubContributions({ className }: { className?: string }) {
  const [data, setData] = useState<ContributionResponse | null>(null)
  const [hovered, setHovered] = useState<ContributionDay | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetch("/api/github-contributions")
      .then((res) => res.json() as Promise<ContributionResponse>)
      .then((payload) => {
        if (!active) return
        setData(payload)
      })
      .catch(() => {
        if (!active) return
        setData({ username: "ayushprasad07", total: 0, contributions: [] })
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const { weeks, monthLabels } = useMemo(
    () => buildCalendarWeeks(data?.contributions ?? []),
    [data],
  )

  const placeholderWeeks = useMemo(
    () => Array.from({ length: 53 }, (_, w) => w),
    [],
  )

  return (
    <div
      className={cn(
        "w-full border border-border bg-background p-4 transition-colors duration-200 hover:border-primary sm:p-5",
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex items-center gap-2.5">
          <GithubIcon className="size-4 text-primary" />
          <span className="text-base font-medium text-white">
            <span className="text-primary">#</span>github-contributions
          </span>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors duration-200 hover:text-primary"
          >
            @{data?.username ?? "ayushprasad07"}
          </a>
        </div>
        <p className="text-sm text-muted">
          {hovered ? (
            <>
              <span className="font-semibold text-white">
                {hovered.count} contribution{hovered.count === 1 ? "" : "s"}
              </span>{" "}
              on {formatDate(hovered.date)}
            </>
          ) : loading ? (
            "Loading contribution activity..."
          ) : data && data.contributions.length > 0 ? (
            <>
              <span className="font-semibold text-white">{data.total}</span>{" "}
              contributions in the last year
            </>
          ) : (
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              View activity on GitHub ~~&gt;
            </a>
          )}
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        {loading || weeks.length === 0 ? (
          <div className="inline-flex min-w-full flex-col gap-1.5">
            <div className="flex gap-[3px] pl-8">
              {placeholderWeeks.map((week) => (
                <div key={week} className="grid grid-rows-7 gap-[3px]">
                  {Array.from({ length: 7 }, (_, day) => (
                    <span
                      key={day}
                      className={cn(
                        "size-3 border border-border/20 bg-[#1e2228]",
                        loading && "animate-pulse",
                      )}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="inline-flex min-w-full flex-col gap-1.5">
            <div className="relative h-4 pl-8 text-[11px] text-muted">
              {monthLabels.map((m) => (
                <span
                  key={`${m.label}-${m.index}`}
                  className="absolute top-0"
                  style={{ left: `calc(2rem + ${m.index * 15}px)` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            <div className="flex items-start gap-2">
              <div className="grid w-6 shrink-0 grid-rows-7 gap-[3px] text-[10px] leading-[12px] text-muted">
                <span aria-hidden />
                <span>Mon</span>
                <span aria-hidden />
                <span>Wed</span>
                <span aria-hidden />
                <span>Fri</span>
                <span aria-hidden />
              </div>

              <div
                className="flex gap-[3px]"
                role="grid"
                aria-label="GitHub contribution graph"
                onMouseLeave={() => setHovered(null)}
              >
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="grid grid-rows-7 gap-[3px]" role="row">
                    {week.map((day, dayIndex) =>
                      day ? (
                        <span
                          key={day.date}
                          role="gridcell"
                          tabIndex={0}
                          aria-label={`${day.count} contributions on ${formatDate(day.date)}`}
                          title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                          onMouseEnter={() => setHovered(day)}
                          onFocus={() => setHovered(day)}
                          className="size-3 border border-border/20 transition-transform duration-150 hover:scale-125 hover:border-white focus:border-white focus:outline-none"
                          style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                        />
                      ) : (
                        <span
                          key={`empty-${weekIndex}-${dayIndex}`}
                          aria-hidden
                          className="size-3"
                        />
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>
          Source:{" "}
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-colors duration-200 hover:text-primary"
          >
            github.com/{data?.username ?? "ayushprasad07"}
          </a>
        </span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              aria-hidden
              className="size-3 border border-border/25"
              style={{ backgroundColor: LEVEL_COLORS[level] }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
