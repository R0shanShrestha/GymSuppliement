"use client"

import { Search, Check } from "lucide-react"
import { useMemo, useState } from "react"

type Props = {
  label: string
  options: readonly string[]
  selected: string[]
  onToggle: (value: string) => void
  counts?: Record<string, number>
  searchPlaceholder?: string
}

export function FilterCheckboxList({
  label,
  options,
  selected,
  onToggle,
  counts,
  searchPlaceholder = "Search...",
}: Props) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return options
    return options.filter((opt) => opt.toLowerCase().includes(q))
  }, [options, query])

  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </h3>
      <div className="relative mb-3">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={`Search ${label}`}
          className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
        />
      </div>
      <ul className="max-h-56 space-y-1 overflow-y-auto pr-1 text-sm">
        {filtered.length === 0 && (
          <li className="py-2 text-xs text-muted-foreground">No matches</li>
        )}
        {filtered.map((opt) => {
          const checked = selected.includes(opt)
          const count = counts?.[opt]
          return (
            <li key={opt}>
              <button
                type="button"
                onClick={() => onToggle(opt)}
                className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent"
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`flex size-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? "border-foreground bg-foreground text-background"
                        : "border-border"
                    }`}
                    aria-hidden="true"
                  >
                    {checked && <Check className="size-3" strokeWidth={3} />}
                  </span>
                  <span className={checked ? "font-medium" : "text-muted-foreground"}>
                    {opt}
                  </span>
                </span>
                {typeof count === "number" && (
                  <span className="text-[11px] text-muted-foreground">{count}</span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
