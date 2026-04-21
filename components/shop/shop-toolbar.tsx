"use client"

import { LayoutGrid, List, SlidersHorizontal, Search } from "lucide-react"

export type SortKey =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "newest"
  | "name-asc"

type Props = {
  view: "grid" | "list"
  setView: (v: "grid" | "list") => void
  sort: SortKey
  setSort: (s: SortKey) => void
  count: number
  total: number
  query: string
  setQuery: (q: string) => void
  onOpenMobileFilters: () => void
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Top Rated" },
  { value: "newest", label: "Newest" },
  { value: "name-asc", label: "Name (A–Z)" },
]

export function ShopToolbar({
  view,
  setView,
  sort,
  setSort,
  count,
  total,
  query,
  setQuery,
  onOpenMobileFilters,
}: Props) {
  return (
    <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-border bg-background/90 px-4 py-3 backdrop-blur-md sm:top-20 sm:-mx-6 sm:px-6 lg:static lg:z-auto lg:mx-0 lg:border-none lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs font-medium transition-colors hover:bg-accent lg:hidden"
          >
            <SlidersHorizontal className="size-3.5" aria-hidden="true" />
            Filters
          </button>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Showing <span className="font-semibold text-foreground">{count}</span> of{" "}
            <span className="font-semibold text-foreground">{total}</span> products
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              aria-label="Search products"
              className="h-9 w-full rounded-full border border-border bg-background py-2 pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none sm:text-sm"
            />
          </div>

          <label className="sr-only" htmlFor="sort-select">
            Sort
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-9 rounded-full border border-border bg-background px-3 text-xs text-foreground focus:border-foreground focus:outline-none sm:text-sm"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <div
            role="group"
            aria-label="View mode"
            className="hidden h-9 items-center gap-1 rounded-full border border-border p-1 sm:flex"
          >
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              aria-label="Grid view"
              className={`flex size-7 items-center justify-center rounded-full transition-colors ${
                view === "grid"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-pressed={view === "list"}
              aria-label="List view"
              className={`flex size-7 items-center justify-center rounded-full transition-colors ${
                view === "list"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
