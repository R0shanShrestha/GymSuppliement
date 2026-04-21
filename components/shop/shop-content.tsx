"use client"

import { useMemo, useState } from "react"
import { PackageSearch, X } from "lucide-react"
import { ProductCard } from "./product-card"
import { ShopFilters, type ShopFiltersState } from "./shop-filters"
import { ShopToolbar, type SortKey } from "./shop-toolbar"
import { MobileFiltersDrawer } from "./mobile-filters-drawer"
import { useGsap } from "@/hooks/use-gsap"
import {
  BRANDS,
  CATEGORIES,
  PRICE_MAX,
  PRICE_MIN,
  PRODUCTS,
  type Product,
} from "@/lib/products"

const INITIAL_FILTERS: ShopFiltersState = {
  categories: [],
  brands: [],
  price: [PRICE_MIN, PRICE_MAX],
  inStockOnly: false,
}

function sortProducts(list: Product[], sort: SortKey): Product[] {
  const copy = [...list]
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price)
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price)
    case "rating-desc":
      return copy.sort((a, b) => b.rating - a.rating)
    case "newest":
      return copy.sort((a, b) => b.createdAt - a.createdAt)
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    default:
      return copy
  }
}

export function ShopContent() {
  const [filters, setFilters] = useState<ShopFiltersState>(INITIAL_FILTERS)
  const [sort, setSort] = useState<SortKey>("featured")
  const [view, setView] = useState<"grid" | "list">("grid")
  const [query, setQuery] = useState("")
  const [mobileOpen, setMobileOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const result = PRODUCTS.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false
      if (filters.brands.length && !filters.brands.includes(p.brand)) return false
      if (p.price < filters.price[0] || p.price > filters.price[1]) return false
      if (filters.inStockOnly && !p.inStock) return false
      if (q) {
        const hay = `${p.name} ${p.tagline} ${p.brand} ${p.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
    return sortProducts(result, sort)
  }, [filters, sort, query])

  const counts = useMemo(() => {
    const category: Record<string, number> = {}
    const brand: Record<string, number> = {}
    for (const c of CATEGORIES) category[c] = 0
    for (const b of BRANDS) brand[b] = 0
    for (const p of PRODUCTS) {
      category[p.category] = (category[p.category] ?? 0) + 1
      brand[p.brand] = (brand[p.brand] ?? 0) + 1
    }
    return { category, brand }
  }, [])

  const reset = () => setFilters(INITIAL_FILTERS)

  const removeChip = (type: "category" | "brand" | "price" | "stock", value?: string) => {
    if (type === "category" && value) {
      setFilters({ ...filters, categories: filters.categories.filter((v) => v !== value) })
    } else if (type === "brand" && value) {
      setFilters({ ...filters, brands: filters.brands.filter((v) => v !== value) })
    } else if (type === "price") {
      setFilters({ ...filters, price: [PRICE_MIN, PRICE_MAX] })
    } else if (type === "stock") {
      setFilters({ ...filters, inStockOnly: false })
    }
  }

  const hasChips =
    filters.categories.length ||
    filters.brands.length ||
    filters.inStockOnly ||
    filters.price[0] !== PRICE_MIN ||
    filters.price[1] !== PRICE_MAX

  const gridRef = useGsap<HTMLDivElement>(
    ({ gsap, container }) => {
      const cards = container.querySelectorAll("[data-shop-card]")
      if (!cards.length) return
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform",
        },
      )
    },
    [filtered.length, view, sort],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Shop
        </p>
        <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          All Products
        </h1>
        <p className="mt-2 max-w-xl text-pretty text-sm text-muted-foreground sm:text-base">
          Browse our full lineup of premium supplements. Filter by category, brand, and price
          to find exactly what fuels your goals.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ShopFilters
              state={filters}
              setState={setFilters}
              counts={counts}
              onReset={reset}
            />
          </div>
        </aside>

        <div>
          <ShopToolbar
            view={view}
            setView={setView}
            sort={sort}
            setSort={setSort}
            count={filtered.length}
            total={PRODUCTS.length}
            query={query}
            setQuery={setQuery}
            onOpenMobileFilters={() => setMobileOpen(true)}
          />

          {hasChips && (
            <div className="mb-5 flex flex-wrap items-center gap-2">
              {filters.categories.map((c) => (
                <Chip key={`c-${c}`} label={c} onRemove={() => removeChip("category", c)} />
              ))}
              {filters.brands.map((b) => (
                <Chip key={`b-${b}`} label={b} onRemove={() => removeChip("brand", b)} />
              ))}
              {(filters.price[0] !== PRICE_MIN || filters.price[1] !== PRICE_MAX) && (
                <Chip
                  label={`Rs ${filters.price[0].toLocaleString("en-IN")} – Rs ${filters.price[1].toLocaleString("en-IN")}`}
                  onRemove={() => removeChip("price")}
                />
              )}
              {filters.inStockOnly && (
                <Chip label="In stock only" onRemove={() => removeChip("stock")} />
              )}
              <button
                type="button"
                onClick={reset}
                className="ml-1 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
              <PackageSearch
                className="mb-4 size-10 text-muted-foreground"
                aria-hidden="true"
              />
              <h3 className="text-base font-semibold sm:text-lg">No products match</h3>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Try clearing some filters or adjusting your search to find more items.
              </p>
              <button
                type="button"
                onClick={() => {
                  reset()
                  setQuery("")
                }}
                className="mt-5 rounded-full bg-foreground px-5 py-2 text-sm font-semibold text-background transition-opacity hover:opacity-90"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              className={
                view === "grid"
                  ? "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
                  : "flex flex-col gap-4"
              }
            >
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} view={view} />
              ))}
            </div>
          )}
        </div>
      </div>

      <MobileFiltersDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        state={filters}
        setState={setFilters}
        counts={counts}
        onReset={reset}
        resultCount={filtered.length}
      />
    </div>
  )
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs">
      {label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="flex size-4 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        <X className="size-3" aria-hidden="true" />
      </button>
    </span>
  )
}
