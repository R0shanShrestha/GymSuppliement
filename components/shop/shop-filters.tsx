"use client"

import { FilterCheckboxList } from "./filter-checkbox-list"
import { PriceRangeFilter } from "./price-range-filter"
import { BRANDS, CATEGORIES, PRICE_MAX, PRICE_MIN } from "@/lib/products"

export type ShopFiltersState = {
  categories: string[]
  brands: string[]
  price: [number, number]
  inStockOnly: boolean
}

type Props = {
  state: ShopFiltersState
  setState: (next: ShopFiltersState) => void
  counts: {
    category: Record<string, number>
    brand: Record<string, number>
  }
  onReset: () => void
}

export function ShopFilters({ state, setState, counts, onReset }: Props) {
  const toggle = (key: "categories" | "brands", value: string) => {
    const current = state[key]
    setState({
      ...state,
      [key]: current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value],
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Reset all
        </button>
      </div>

      <FilterCheckboxList
        label="Category"
        options={CATEGORIES}
        selected={state.categories}
        onToggle={(v) => toggle("categories", v)}
        counts={counts.category}
        searchPlaceholder="Search categories"
      />

      <div className="h-px bg-border" />

      <FilterCheckboxList
        label="Brand"
        options={BRANDS}
        selected={state.brands}
        onToggle={(v) => toggle("brands", v)}
        counts={counts.brand}
        searchPlaceholder="Search brands"
      />

      <div className="h-px bg-border" />

      <PriceRangeFilter
        min={PRICE_MIN}
        max={PRICE_MAX}
        value={state.price}
        onChange={(price) => setState({ ...state, price })}
      />

      <div className="h-px bg-border" />

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={state.inStockOnly}
          onChange={(e) => setState({ ...state, inStockOnly: e.target.checked })}
          className="size-4 rounded border-border bg-background accent-foreground"
        />
        <span>In stock only</span>
      </label>
    </div>
  )
}
