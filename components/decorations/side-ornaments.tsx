import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons/brands"
import { socialLinks } from "@/data/personal"

const icons = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: Mail,
}

export function SideOrnaments() {
  return (
    <aside
      aria-label="Social links"
      className="fixed top-0 left-[2%] z-40 hidden flex-col items-center text-center md:flex md:animate-bounce-slower"
    >
      <span aria-hidden className="inline-block h-48 w-px bg-border" />
      <div className="mt-2 flex flex-col items-center gap-2">
        {socialLinks.map((link) => {
          const Icon = icons[link.label]
          return (
            <a
              key={link.label}
              href={link.href}
              aria-label={link.label}
              className="inline-flex size-8 items-center justify-center text-muted transition-colors duration-200 hover:text-primary"
              {...(link.label === "Email"
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              <Icon className="size-5" />
            </a>
          )
        })}
      </div>
    </aside>
  )
}
