import type { ProjectArt as ProjectArtType } from "@/data/projects"
import { cn } from "@/lib/utils"

export function ProjectArt({
  art,
  className,
}: {
  art: ProjectArtType
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative h-[180px] overflow-hidden border-b border-border bg-[#1e2228] sm:h-[200px]",
        className,
      )}
    >
      {art === "ai-tute" ? <AiTute /> : null}
      {art === "gitread" ? <GitRead /> : null}
      {art === "communityhub" ? <CommunityHub /> : null}
      {art === "novaprompt" ? <NovaPrompt /> : null}
    </div>
  )
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 360 200" className="h-full w-full" role="img">
      {children}
    </svg>
  )
}

function AiTute() {
  return (
    <Frame>
      <title>Designed preview for AI-Tute</title>
      <rect x="28" y="28" width="140" height="148" fill="none" stroke="#ABB2BF" />
      <path d="M44 52h108M44 70h92M44 88h100M44 106h70" stroke="#ABB2BF" strokeWidth="2" />
      <rect x="188" y="36" width="144" height="44" fill="none" stroke="#C778DD" />
      <path d="M202 58h100" stroke="#C778DD" />
      <rect x="188" y="96" width="144" height="72" fill="none" stroke="#ABB2BF" />
      <path d="M202 118h112M202 136h80" stroke="#ABB2BF" />
      <text x="36" y="24" fill="#C778DD" fontSize="11" fontFamily="ui-monospace, monospace">
        AI-TUTE
      </text>
    </Frame>
  )
}

function GitRead() {
  return (
    <Frame>
      <title>Designed preview for GitRead</title>
      <rect x="32" y="28" width="296" height="148" fill="none" stroke="#ABB2BF" />
      <path d="M32 52h296" stroke="#ABB2BF" />
      <circle cx="50" cy="40" r="3" fill="#C778DD" />
      <circle cx="64" cy="40" r="3" fill="#ABB2BF" />
      <text
        x="48"
        y="80"
        fill="#C778DD"
        fontSize="13"
        fontFamily="ui-monospace, monospace"
      >
        $ generate readme
      </text>
      <text x="48" y="108" fill="#FFFFFF" fontSize="13" fontFamily="ui-monospace, monospace">
        # Project
      </text>
      <text x="48" y="132" fill="#ABB2BF" fontSize="12" fontFamily="ui-monospace, monospace">
        ## Overview
      </text>
      <text x="48" y="154" fill="#ABB2BF" fontSize="12" fontFamily="ui-monospace, monospace">
        metadata · structure · hooks
      </text>
    </Frame>
  )
}

function CommunityHub() {
  return (
    <Frame>
      <title>Designed preview for CommunityHub</title>
      <rect x="28" y="32" width="92" height="136" fill="none" stroke="#ABB2BF" />
      <rect x="134" y="32" width="92" height="136" fill="none" stroke="#C778DD" />
      <rect x="240" y="32" width="92" height="136" fill="none" stroke="#ABB2BF" />
      <path d="M42 56h64M148 56h64M254 56h64" stroke="#ABB2BF" />
      <path d="M42 78h48M148 78h48M254 78h48" stroke="#ABB2BF" />
      <text x="28" y="22" fill="#C778DD" fontSize="11" fontFamily="ui-monospace, monospace">
        NOTICES
      </text>
    </Frame>
  )
}

function NovaPrompt() {
  return (
    <Frame>
      <title>Designed preview for NovaPrompt</title>
      {Array.from({ length: 6 }).map((_, index) => {
        const col = index % 3
        const row = Math.floor(index / 3)
        return (
          <rect
            key={index}
            x={32 + col * 104}
            y={36 + row * 74}
            width="92"
            height="60"
            fill="none"
            stroke={index === 1 ? "#C778DD" : "#ABB2BF"}
          />
        )
      })}
      <text x="32" y="24" fill="#C778DD" fontSize="11" fontFamily="ui-monospace, monospace">
        PROMPTS · FREELANCE
      </text>
    </Frame>
  )
}
