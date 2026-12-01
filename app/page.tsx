import { Container } from "@/components/layout/container"
import { AboutPreview } from "@/components/sections/about-preview"
import { ContactPreview } from "@/components/sections/contact-preview"
import { FeaturedProjects } from "@/components/sections/featured-projects"
import { Hero } from "@/components/sections/hero"
import { Quote } from "@/components/sections/quote"
import { Skills } from "@/components/sections/skills"

export default function HomePage() {
  return (
    <main id="content">
      <Container>
        <Hero />
        <Quote />
        <FeaturedProjects />
        <Skills />
        <AboutPreview />
        <ContactPreview />
      </Container>
    </main>
  )
}
