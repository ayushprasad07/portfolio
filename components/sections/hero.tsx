import Image from "next/image"
import { Dots } from "@/components/decorations/dots"
import { LogoOutline } from "@/components/decorations/logo-outline"
import { OutlineLink } from "@/components/ui/outline-link"
import { personal } from "@/data/personal"

export function Hero() {
  return (
    <section className="flex items-center gap-8 py-12 max-md:flex-col md:py-24">
      <div className="flex flex-1 flex-col items-start gap-6">
        <h1 className="mb-2 text-3xl leading-[1.35] font-semibold text-white">
          Hello, I&apos;m Ayush.{" "}
          <span className="text-primary">Software Engineer</span> and{" "}
          <span className="text-primary">AI / Full-Stack Developer</span>
        </h1>
        <p className="max-w-xl text-base leading-7 text-muted">
          Computer Science undergraduate specializing in AI, passionate about
          building intelligent applications, scalable backend systems and
          intuitive web experiences.
        </p>
        <OutlineLink href="/contact">Contact me!!</OutlineLink>
      </div>
      <div className="flex w-full flex-col items-center justify-center md:w-[45%]">
        <div className="relative w-full max-w-[340px] sm:max-w-[440px]">
          <LogoOutline className="animate-show-ltr absolute top-[20%] left-0 -z-10 h-auto w-[35%]" />
          <Image
            src="/images/hero1.png"
            alt="Hooded figure in a cap, face hidden, used as the portfolio visual mark."
            width={308}
            height={261}
            priority
            className="h-auto w-full object-contain"
          />
          <Dots
            className="animate-show-rtl absolute top-[65%] right-0 h-auto w-[17.8%]"
            rows={5}
            cols={5}
          />
        </div>
        <p className="flex w-full max-w-[340px] items-center border border-border p-2 text-sm font-medium text-muted sm:max-w-[440px] sm:text-base">
          <span
            aria-hidden
            className="mr-2 inline-block size-3.5 shrink-0 animate-pulse bg-primary sm:size-4"
          />
          <span>{personal.availability}</span>
        </p>
      </div>
    </section>
  )
}
