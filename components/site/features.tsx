"use client"

import { Zap, Heart, Leaf, FlaskConical } from "lucide-react"
import { useGsap } from "@/hooks/use-gsap"

const features = [
  { icon: Zap, title: "Energy & Focus" },
  { icon: Heart, title: "Community Support" },
  { icon: Leaf, title: "Daily Wellness" },
  { icon: FlaskConical, title: "Natural Ingredients" },
]

export function Features() {
  const ref = useGsap<HTMLElement>(({ gsap, container }) => {
    gsap.from(container.querySelectorAll("[data-feature]"), {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
      },
    })
  })

  return (
    <section
      id="features"
      ref={ref}
      className="w-full border-y border-border/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 py-8 sm:gap-8 md:grid-cols-4 md:py-14">
          {features.map(({ icon: Icon, title }) => (
            <div
              key={title}
              data-feature
              className="flex flex-col items-center text-center"
            >
              <Icon className="size-5 text-foreground sm:size-6" aria-hidden="true" />
              <span className="mt-3 text-xs font-medium text-muted-foreground sm:text-sm">
                {title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
