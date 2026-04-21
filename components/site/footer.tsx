"use client"

import { Logo } from "./logo"
import { useGsap } from "@/hooks/use-gsap"

export function Footer() {
  const ref = useGsap<HTMLElement>(({ gsap, container }) => {
    const cols = container.querySelectorAll("[data-foot-col]")
    if (!cols.length) return
    gsap.fromTo(
      cols,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      },
    )
  })

  return (
    <footer
      id="about"
      ref={ref}
      className="w-full border-t border-border/60 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3">
          <div data-foot-col>
            <Logo />
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
              Wang Supplements is for those serious about health and fitness. We deliver
              genuine, high-quality supplements for performance, recovery, and long-term
              wellness — simple, reliable, and results-driven.
            </p>
          </div>

          <div data-foot-col>
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#shop" className="transition-colors hover:text-foreground">
                  Shop
                </a>
              </li>
              <li>
                <a href="#categories" className="transition-colors hover:text-foreground">
                  Category
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-foreground">
                  About
                </a>
              </li>
              <li>
                <a href="#login" className="transition-colors hover:text-foreground">
                  Login
                </a>
              </li>
              <li>
                <a href="#register" className="transition-colors hover:text-foreground">
                  Register
                </a>
              </li>
            </ul>
          </div>

          <div data-foot-col>
            <h3 className="text-sm font-semibold">Policy</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#privacy" className="transition-colors hover:text-foreground">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="transition-colors hover:text-foreground">
                  Terms and Conditions
                </a>
              </li>
              <li>
                <a href="#refund" className="transition-colors hover:text-foreground">
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground sm:mt-10">
          2026 Wang Supplements. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
