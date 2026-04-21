"use client"

import Image from "next/image"
import { Plus, Star, ShoppingCart } from "lucide-react"
import { toast } from "sonner"
import { useCart } from "@/components/site/cart-context"
import type { Product } from "@/lib/products"

type Props = {
  product: Product
  view: "grid" | "list"
}

export function ProductCard({ product, view }: Props) {
  const { addItem, openCart } = useCart()

  const handleAdd = () => {
    if (!product.inStock) return
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1,
    })
    toast.success(`${product.name} added`, {
      action: { label: "View cart", onClick: openCart },
    })
  }

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  )

  if (view === "list") {
    return (
      <article
        data-shop-card
        className="group flex flex-col overflow-hidden rounded-xl bg-white text-black shadow-sm transition-all duration-300 hover:shadow-xl sm:flex-row"
      >
        <div className="relative aspect-square w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-48 md:w-56">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, 224px"
          />
          {product.isNew && (
            <span className="absolute left-3 top-3 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
              New
            </span>
          )}
          {discount > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-black">
              -{discount}%
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col justify-between gap-3 border-t border-neutral-200 p-4 sm:border-l sm:border-t-0 sm:p-5">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-neutral-500">
              <span>{product.brand}</span>
              <span aria-hidden="true">•</span>
              <span>{product.category}</span>
            </div>
            <h3 className="mt-1 text-base font-semibold sm:text-lg">{product.name}</h3>
            <p className="mt-1 text-sm text-neutral-600">{product.tagline}</p>
            <div className="mt-2 flex items-center gap-2 text-xs text-neutral-600">
              <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 font-semibold">
                <Star className="size-3 fill-current text-yellow-500" aria-hidden="true" />
                {product.rating.toFixed(1)}
              </span>
              <span className="text-neutral-500">({product.reviews})</span>
            </div>
          </div>
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold">
                  Rs {product.price.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-neutral-400 line-through">
                  Rs {product.oldPrice.toLocaleString("en-IN")}
                </span>
              </div>
              {!product.inStock && (
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-red-500">
                  Out of stock
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShoppingCart className="size-3.5" aria-hidden="true" />
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      data-shop-card
      className="group relative flex flex-col overflow-hidden rounded-xl bg-white text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {product.isNew && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
          New
        </span>
      )}
      {discount > 0 && (
        <span className="absolute right-3 top-3 z-10 rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-black">
          -{discount}%
        </span>
      )}
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-110 sm:p-6"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3 right-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-black text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:group-hover:opacity-50"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-1 flex-col border-t border-neutral-200 p-3 sm:p-4">
        <p className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">
          {product.brand}
        </p>
        <h3 className="mt-0.5 line-clamp-1 text-xs font-semibold sm:text-sm">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-1 text-[11px] text-neutral-500 sm:text-xs">
          {product.tagline}
        </p>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-neutral-600">
          <Star className="size-3 fill-yellow-500 text-yellow-500" aria-hidden="true" />
          <span className="font-semibold">{product.rating.toFixed(1)}</span>
          <span className="text-neutral-400">({product.reviews})</span>
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-2 sm:pt-3">
          <span className="text-xs font-bold sm:text-sm">
            Rs {product.price.toLocaleString("en-IN")}
          </span>
          <span className="text-[10px] text-neutral-400 line-through sm:text-xs">
            Rs {product.oldPrice.toLocaleString("en-IN")}
          </span>
        </div>
        {!product.inStock && (
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-red-500">
            Out of stock
          </p>
        )}
      </div>
    </article>
  )
}
