"use client"

import Image from "next/image"
import { ChevronDown } from "lucide-react"
import { Logo } from "./logo"
import { useGsap } from "@/hooks/use-gsap"

export function Hero() {
  const ref = useGsap<HTMLDivElement>(({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
    tl.from("[data-hero-logo]", { y: -20, opacity: 0, duration: 0.6 })
      .from(
        "[data-hero-title]",
        { y: 40, opacity: 0, duration: 0.9 },
        "-=0.2",
      )
      .from("[data-hero-sub]", { y: 20, opacity: 0, duration: 0.7 }, "-=0.5")
      .from("[data-hero-cta]", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
      .from(
        "[data-hero-image]",
        { scale: 0.9, opacity: 0, duration: 1 },
        "-=0.9",
      )
      .from("[data-hero-scroll]", { opacity: 0, duration: 0.5 }, "-=0.2")

    // Gentle floating on hero product image
    gsap.to("[data-hero-image] img", {
      y: 14,
      duration: 3.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    })

    // Scroll indicator bounce
    gsap.to("[data-hero-scroll] svg", {
      y: 4,
      duration: 1,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    })
  })

  return (
    <section ref={ref} className="relative w-full overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pt-6" data-hero-logo>
          <Logo />
        </div>

        <div className="grid grid-cols-1 items-center gap-8 py-8 md:grid-cols-2 md:py-16 lg:py-20">
          <div className="max-w-xl">
            <h1
              data-hero-title
              className="text-pretty text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              Fuel Your Body. Elevate Your Life.
            </h1>
            <p
              data-hero-sub
              className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base"
            >
              Premium wellness supplements for vibrant health and real transformation.
            </p>
            <div className="mt-6 sm:mt-7" data-hero-cta>
              <a
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                Shop Now
              </a>
            </div>
          </div>

          <div
            data-hero-image
            className="relative order-first aspect-[4/3] w-full md:order-none"
          >
            <Image
              src="/hero-supplements.png"
              alt="Premium Wang supplements collection with protein, creatine, and omega-3 products"
              fill
              priority
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        <div className="flex justify-center pb-6" data-hero-scroll>
          <a
            href="#features"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Scroll down"
          >
            Scroll now
            <ChevronDown className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
