import { Reveal } from "@/components/motion/reveal"
import { quote } from "@/data/personal"

function QuoteMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 26 20"
      className={className}
      fill="currentColor"
    >
      <path d="M10.4 0v9.6H4.8L9.2 20H3.6L0 10.2V0h10.4Zm15.6 0v9.6h-5.6L24.8 20h-5.6l-3.6-9.8V0H26Z" />
    </svg>
  )
}

export function Quote() {
  return (
    <Reveal className="relative mx-auto my-8 flex w-fit flex-col items-end sm:my-12">
      <figure className="flex flex-col items-end">
        <blockquote className="relative inline-block w-fit border border-border p-6 text-center text-xl font-medium text-white sm:p-8 xl:text-2xl">
          <QuoteMark className="absolute -top-3.5 left-2 h-6 w-8 bg-background px-1.5 text-muted" />
          {quote.text}
          <QuoteMark className="absolute right-2 -bottom-3.5 h-6 w-8 rotate-180 bg-background px-1.5 text-muted" />
        </blockquote>
        <figcaption className="inline-block w-fit border border-t-0 border-border p-4 text-xl text-white xl:text-2xl">
          - {quote.attribution}
        </figcaption>
      </figure>
      <span
        aria-hidden
        className="animate-bounce-slow absolute -top-5 right-2 size-10 border border-border md:top-0 md:-right-[45%] md:size-24 xl:-right-[64%]"
      />
    </Reveal>
  )
}
