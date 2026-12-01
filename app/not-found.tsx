import { Container } from "@/components/layout/container"
import { OutlineLink } from "@/components/ui/outline-link"

export default function NotFound() {
  return (
    <main id="content">
      <Container className="py-24">
        <h1 className="text-[28px] font-medium text-white sm:text-[32px]">
          <span className="text-primary">#</span>not-found
        </h1>
        <p className="mt-4 max-w-md text-muted">This page does not exist.</p>
        <OutlineLink href="/" className="mt-8">
          Back home
        </OutlineLink>
      </Container>
    </main>
  )
}
