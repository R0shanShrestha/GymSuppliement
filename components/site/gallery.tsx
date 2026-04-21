"use client"

import Image from "next/image"
import { Dumbbell } from "lucide-react"
import { useGsap } from "@/hooks/use-gsap"

export function Gallery() {
  const ref = useGsap<HTMLElement>(({ gsap, container }) => {
    const heading = container.querySelector("[data-gal-heading]")
    const items = container.querySelectorAll("[data-gal-item]")

    if (heading) {
      gsap.fromTo(
        heading,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        },
      )
    }

    if (items.length) {
      gsap.fromTo(
        items,
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container.querySelector("[data-gal-grid]"),
            start: "top 90%",
            toggleActions: "play none none none",
          },
        },
      )
    }

    // Subtle parallax on gallery images
    container.querySelectorAll<HTMLElement>("[data-gal-parallax]").forEach((el) => {
      const img = el.querySelector("img")
      if (!img) return
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      )
    })
  })

  return (
    <section id="gallery" ref={ref} className="w-full scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:px-8">
        <div className="mb-8" data-gal-heading>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Gallery
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Real Results. Real Lifestyle.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            See how Wang fits into everyday performance, wellness, and routine.
          </p>
        </div>

        <div
          data-gal-grid
          className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:gap-4"
        >
          <div
            data-gal-item
            data-gal-parallax
            className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-lg md:row-span-2 md:aspect-auto"
          >
            <Image
              src="/gallery-gym.jpg"
              alt="Athlete resting between sets at the gym"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div
            data-gal-item
            data-gal-parallax
            className="relative col-span-2 aspect-square overflow-hidden rounded-lg"
          >
            <Image
              src="/gallery-shake.jpg"
              alt="Creatine supplement tub with shaker bottle and red accents"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div
            data-gal-item
            data-gal-parallax
            className="relative aspect-square overflow-hidden rounded-lg"
          >
            <Image
              src="/gallery-back.jpg"
              alt="Muscular back performing a pull-up"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
          <div
            data-gal-item
            className="relative aspect-square overflow-hidden rounded-lg bg-background"
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
              <div className="flex size-12 items-center justify-center rounded-full bg-foreground text-background sm:size-14">
                <Dumbbell className="size-5 sm:size-6" aria-hidden="true" />
              </div>
              <div className="text-base font-bold tracking-wide sm:text-lg">WANG</div>
              <div className="text-[9px] font-medium uppercase tracking-[0.25em] text-muted-foreground sm:text-[10px]">
                Supplements
              </div>
            </div>
          </div>
          <div
            data-gal-item
            data-gal-parallax
            className="relative aspect-square overflow-hidden rounded-lg"
          >
            <Image
              src="/gallery-drinking.jpg"
              alt="Fit man drinking a recovery shake post-workout"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
          <div
            data-gal-item
            data-gal-parallax
            className="relative col-span-2 aspect-[2/1] overflow-hidden rounded-lg"
          >
            <Image
              src="/gallery-neon.jpg"
              alt="Athlete relaxing at a bar with neon lights"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
