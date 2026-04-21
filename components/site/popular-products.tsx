"use client"

import Image from "next/image"
import { Plus } from "lucide-react"
import { useGsap } from "@/hooks/use-gsap"
import { useCart } from "./cart-context"
import { toast } from "sonner"

const products = [
  { id: "p1", name: "Wellcore Creatine 307g", tagline: "Supports focus and sustained energy", price: 1900, oldPrice: 2300 },
  { id: "p2", name: "NitroTech Protein", tagline: "Premium whey for lean muscle", price: 3200, oldPrice: 3900 },
  { id: "p3", name: "Omega-3 Fish Oil", tagline: "Heart and joint wellness daily", price: 1200, oldPrice: 1500 },
  { id: "p4", name: "Pre-Workout Boost", tagline: "Clean energy & focus for training", price: 2500, oldPrice: 2900 },
  { id: "p5", name: "Daily Multivitamin", tagline: "Complete nutrition support", price: 900, oldPrice: 1200 },
]

export function PopularProducts() {
  const { addItem, openCart } = useCart()

  const ref = useGsap<HTMLElement>(({ gsap, container }) => {
    gsap.from(container.querySelector("[data-pop-heading]"), {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: container, start: "top 80%" },
    })
    gsap.from(container.querySelectorAll("[data-pop-card]"), {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.querySelector("[data-pop-grid]"),
        start: "top 85%",
      },
    })
  })

  const handleAdd = (p: (typeof products)[number]) => {
    addItem({
      id: p.id,
      name: p.name,
      price: p.price,
      image: "/product-bottle.jpg",
      qty: 1,
    })
    toast.success(`${p.name} added`, {
      action: { label: "View cart", onClick: openCart },
    })
  }

  return (
    <section id="categories" ref={ref} className="w-full scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:px-8">
        <div className="mb-8" data-pop-heading>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Popular
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            Built for Performance
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Crafted with high-quality ingredients to support energy, recovery, and overall wellness.
          </p>
        </div>

        <div
          data-pop-grid
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5"
        >
          {products.map((p) => (
            <article
              key={p.id}
              data-pop-card
              className="group relative overflow-hidden rounded-xl bg-white text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="absolute left-3 top-3 z-10 rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-black">
                Sale
              </span>
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src="/product-bottle.jpg"
                  alt={p.name}
                  fill
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-110 sm:p-6"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <button
                  type="button"
                  onClick={() => handleAdd(p)}
                  aria-label={`Add ${p.name} to cart`}
                  className="absolute bottom-3 right-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-black text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:scale-110"
                >
                  <Plus className="size-4" aria-hidden="true" />
                </button>
              </div>
              <div className="border-t border-neutral-200 p-3 sm:p-4">
                <h3 className="line-clamp-1 text-xs font-semibold sm:text-sm">{p.name}</h3>
                <p className="mt-1 line-clamp-1 text-[11px] text-neutral-500 sm:text-xs">
                  {p.tagline}
                </p>
                <div className="mt-2 flex items-baseline gap-2 sm:mt-3">
                  <span className="text-xs font-bold sm:text-sm">
                    Rs {p.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] text-neutral-400 line-through sm:text-xs">
                    Rs {p.oldPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
