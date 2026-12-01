import { NextResponse } from "next/server"
import { personal } from "@/data/personal"

export type ContributionDay = {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export type ContributionResponse = {
  username: string
  total: number
  contributions: ContributionDay[]
}

function getGithubUsername(): string {
  const parts = personal.github.replace(/\/+$/, "").split("/")
  return parts[parts.length - 1] || "ayushprasad07"
}

function clampLevel(value: number): 0 | 1 | 2 | 3 | 4 {
  if (value <= 0) return 0
  if (value === 1) return 1
  if (value === 2) return 2
  if (value === 3) return 3
  return 4
}

function parseGithubContributionsHtml(html: string): {
  total: number
  contributions: ContributionDay[]
} | null {
  const tooltipCounts = new Map<string, number>()
  const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g
  for (const match of html.matchAll(tooltipRegex)) {
    const id = match[1]
    const text = match[2].trim()
    const numMatch = /^(\d+)\s+contribution/i.exec(text)
    tooltipCounts.set(id, numMatch ? Number(numMatch[1]) : 0)
  }

  const contributions: ContributionDay[] = []
  const tdRegex = /<td\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g
  for (const match of html.matchAll(tdRegex)) {
    const tag = match[0]
    const date = match[1]
    const levelMatch = /data-level="([0-4])"/.exec(tag)
    const idMatch = /\bid="([^"]+)"/.exec(tag)
    const level = clampLevel(levelMatch ? Number(levelMatch[1]) : 0)
    const count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? level) : level
    contributions.push({ date, count, level })
  }

  if (contributions.length === 0) return null

  contributions.sort((a, b) => a.date.localeCompare(b.date))

  const headingMatch = /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i.exec(
    html,
  )
  const total = headingMatch
    ? Number(headingMatch[1].replaceAll(",", ""))
    : contributions.reduce((sum, day) => sum + day.count, 0)

  return { total, contributions }
}

export async function GET() {
  const username = getGithubUsername()

  try {
    const response = await fetch(
      `https://github.com/users/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          "User-Agent": "portfolio-contributions-fetcher",
          Accept: "text/html",
        },
        next: { revalidate: 3600 },
      },
    )

    if (response.ok) {
      const html = await response.text()
      const parsed = parseGithubContributionsHtml(html)
      if (parsed) {
        return NextResponse.json<ContributionResponse>(
          { username, ...parsed },
          {
            headers: {
              "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
            },
          },
        )
      }
    }
  } catch {
    // Fall through to secondary provider.
  }

  try {
    const fallback = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { next: { revalidate: 3600 } },
    )

    if (fallback.ok) {
      const data = (await fallback.json()) as {
        total?: { lastYear?: number }
        contributions?: Array<{ date: string; count: number; level: number }>
      }
      if (Array.isArray(data.contributions) && data.contributions.length > 0) {
        const contributions: ContributionDay[] = data.contributions.map((day) => ({
          date: day.date,
          count: day.count,
          level: clampLevel(day.level),
        }))
        const total =
          data.total?.lastYear ??
          contributions.reduce((sum, day) => sum + day.count, 0)

        return NextResponse.json<ContributionResponse>(
          { username, total, contributions },
          {
            headers: {
              "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
            },
          },
        )
      }
    }
  } catch {
    // Return graceful empty response below.
  }

  return NextResponse.json<ContributionResponse>(
    { username, total: 0, contributions: [] },
    { status: 200 },
  )
}

