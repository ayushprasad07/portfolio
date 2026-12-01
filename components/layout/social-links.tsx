import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons/brands"
import { socialLinks } from "@/data/personal"
import { cn } from "@/lib/utils"

const icons = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: Mail,
}

export function SocialLinks({
  className,
  showLabels = true,
}: {
  className?: string
  showLabels?: boolean
}) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-4", className)}>
      {socialLinks.map((link) => {
        const Icon = icons[link.label]
        return (
          <li key={link.label}>
            <a
              href={link.href}
              className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-primary"
              {...(link.label === "Email"
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon className="size-5" />
              {showLabels ? <span>{link.label}</span> : <span className="sr-only">{link.label}</span>}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
