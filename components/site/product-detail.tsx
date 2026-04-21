"use client"

import Image from "next/image"
import { useState } from "react"
import { Star, Info, Minus, Plus, ShoppingCart, Check } from "lucide-react"
import { useGsap } from "@/hooks/use-gsap"
import { useCart } from "./cart-context"
import { toast } from "sonner"

const flavours = ["Kiwi", "Fruit Fusion", "Banana"]
const packs = ["Pack of 1", "Pack of 2", "Pack of 3"] as const
const packMultiplier: Record<(typeof packs)[number], number> = {
  "Pack of 1": 1,
  "Pack of 2": 2,
  "Pack of 3": 3,
}

const basePrice = 2300

export function ProductDetail() {
  const [flavour, setFlavour] = useState("Fruit Fusion")
  const [pack, setPack] = useState<(typeof packs)[number]>("Pack of 2")
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(2)
  const [added, setAdded] = useState(false)
  const { addItem, openCart } = useCart()

  const unitPrice = basePrice * packMultiplier[pack]

  const ref = useGsap<HTMLElement>(({ gsap, container }) => {
    const gallery = container.querySelector("[data-product-gallery]")
    const info = container.querySelector("[data-product-info]")
    const trigger = {
      trigger: container,
      start: "top 85%",
      toggleActions: "play none none none",
    } as const

    if (gallery) {
      gsap.fromTo(
        gallery,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: trigger,
        },
      )
    }
    if (info) {
      gsap.fromTo(
        info,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: trigger,
        },
      )
    }
  })

  const handleAddToCart = () => {
    addItem({
      id: "wellcore-creatine-307g",
      name: "Wellcore Creatine 307g",
      flavour,
      pack,
      price: unitPrice,
      image: "/product-bottle.jpg",
      qty,
    })
    setAdded(true)
    toast.success("Added to cart", {
      description: `${qty} × Wellcore Creatine (${flavour}, ${pack})`,
      action: { label: "View", onClick: openCart },
    })
    setTimeout(() => setAdded(false), 1500)
  }

  const thumbs = [0, 1, 2, 3]

  return (
    <section id="shop" ref={ref} className="w-full scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* Image gallery */}
          <div data-product-gallery>
            <div className="overflow-hidden rounded-xl bg-white">
              <div className="relative aspect-square w-full">
                <Image
                  src="/product-bottle.jpg"
                  alt="Wellcore Creatine 307g bottle"
                  fill
                  className="object-contain p-6 transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  key={activeImage}
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
              {thumbs.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-pressed={activeImage === i}
                  className={`relative aspect-square overflow-hidden rounded-md border transition-all ${
                    activeImage === i
                      ? "border-foreground bg-white"
                      : "border-border bg-card hover:border-muted-foreground/60"
                  }`}
                >
                  <Image
                    src="/product-bottle.jpg"
                    alt=""
                    fill
                    className={`object-contain p-2 transition-opacity ${
                      activeImage === i ? "" : "opacity-40 grayscale"
                    }`}
                    sizes="120px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div data-product-info>
            <h2 className="text-2xl font-semibold sm:text-3xl">Wellcore Creatine 307g</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Supports focus and sustained energy
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5">
                <Star
                  className="size-3.5 fill-yellow-400 text-yellow-400"
                  aria-hidden="true"
                />
                <span className="font-medium">1.5</span>
              </span>
              <span className="text-muted-foreground">(1) Reviews</span>
              <span className="ml-auto rounded-md bg-primary px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                Sale
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-bold sm:text-3xl">
                Rs {unitPrice.toLocaleString("en-IN")}.00
              </span>
              <span className="text-sm text-muted-foreground line-through sm:text-base">
                Rs {(unitPrice + 400).toLocaleString("en-IN")}.00
              </span>
            </div>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[color:var(--success)]/15 px-3 py-1 text-xs font-medium text-[color:var(--success)]">
              <span
                className="size-1.5 rounded-full bg-[color:var(--success)]"
                aria-hidden="true"
              />
              85 Product available
            </div>

            {/* Flavour */}
            <div className="mt-6">
              <div className="mb-2 text-sm text-muted-foreground">Flavour :</div>
              <div className="flex flex-wrap gap-2">
                {flavours.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFlavour(f)}
                    aria-pressed={flavour === f}
                    className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                      flavour === f
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-foreground hover:bg-accent"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Packs */}
            <div className="mt-5">
              <div className="mb-2 text-sm text-muted-foreground">Packs :</div>
              <div className="flex flex-wrap gap-2">
                {packs.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPack(p)}
                    aria-pressed={pack === p}
                    className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                      pack === p
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-foreground hover:bg-accent"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-md border border-border">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex min-w-[10rem] flex-1 items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-sm font-medium transition-all ${
                  added
                    ? "border-[color:var(--success)] bg-[color:var(--success)]/15 text-[color:var(--success)]"
                    : "border-border bg-card text-foreground hover:bg-accent"
                }`}
              >
                {added ? (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    Added
                  </>
                ) : (
                  <>
                    <ShoppingCart className="size-4" aria-hidden="true" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Info className="size-4" aria-hidden="true" />
                Product Description
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Wellcore Creatine (307g) Pure strength. Proven performance. Creatine is
                one of the most researched supplements for improving strength, power,
                and muscle recovery. It helps your muscles produce energy during
                high-intensity workouts, so you can train harder and recover faster.
                Perfect for athletes, gym-goers, and anyone looking to improve
                performance and build lean muscle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
