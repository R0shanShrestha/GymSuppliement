"use client"

import Image from "next/image"
import { useGsap } from "@/hooks/use-gsap"

const testimonials = [
  {
    name: "Roshan Shrestha",
    quote:
      "I've been using this daily for a few weeks and the difference is noticeable. My workouts feel stronger, and I recover faster without feeling exhausted the next day.",
  },
  {
    name: "Aarav Khadka",
    quote:
      "Clean formula, no weird aftertaste. I've tried other brands but Wang's consistency and focus in training is on another level.",
  },
  {
    name: "Siddhant Rai",
    quote:
      "I use the creatine before every session. Strength and endurance went up within three weeks. Genuine results, genuine product.",
  },
  {
    name: "Bikash Thapa",
    quote:
      "Delivery was fast, packaging was solid, and the product actually works. Became my daily stack essential.",
  },
]

export function Testimonials() {
  const ref = useGsap<HTMLElement>(({ gsap, container }) => {
    const heading = container.querySelector("[data-rev-heading]")
    const cards = container.querySelectorAll("[data-rev-card]")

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

    if (cards.length) {
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container.querySelector("[data-rev-grid]"),
            start: "top 90%",
            toggleActions: "play none none none",
          },
        },
      )
    }
  })

  return (
    <section id="reviews" ref={ref} className="w-full scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:px-8">
        <div className="mb-8 text-center sm:mb-10" data-rev-heading>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            What Customers Say
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Trusted by individuals focused on performance and wellness
          </p>
        </div>

        <div
          data-rev-grid
          className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2"
        >
          {testimonials.map((t, i) => (
            <article
              key={i}
              data-rev-card
              className="relative overflow-hidden rounded-xl border border-border bg-card p-5 sm:p-6"
            >
              <div className="absolute inset-0">
                <Image
                  src="/testimonial-man.jpg"
                  alt=""
                  fill
                  className="object-cover opacity-20"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-card via-card/70 to-transparent" />
              </div>
              <div className="relative">
                <p className="max-w-md text-pretty text-sm leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-5 text-xs font-medium text-muted-foreground sm:mt-6">
                  — {t.name}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
