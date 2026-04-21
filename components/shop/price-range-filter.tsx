"use client"

type Props = {
  min: number
  max: number
  value: [number, number]
  onChange: (value: [number, number]) => void
}

export function PriceRangeFilter({ min, max, value, onChange }: Props) {
  const [low, high] = value

  const pct = (v: number) => ((v - min) / (max - min)) * 100

  const handleLow = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.min(Number(e.target.value), high - 100)
    onChange([Math.max(min, next), high])
  }
  const handleHigh = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.max(Number(e.target.value), low + 100)
    onChange([low, Math.min(max, next)])
  }

  const handleLowInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value) || min
    onChange([Math.min(Math.max(min, n), high - 100), high])
  }
  const handleHighInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value) || max
    onChange([low, Math.max(Math.min(max, n), low + 100)])
  }

  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
        Price range
      </h3>

      <div className="relative mb-4 h-8">
        <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground"
          style={{ left: `${pct(low)}%`, right: `${100 - pct(high)}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={100}
          value={low}
          onChange={handleLow}
          aria-label="Minimum price"
          className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-110 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-foreground [&::-moz-range-thumb]:bg-background"
          style={{ zIndex: low > max - 500 ? 5 : 3 }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={100}
          value={high}
          onChange={handleHigh}
          aria-label="Maximum price"
          className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-110 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-foreground [&::-moz-range-thumb]:bg-background"
          style={{ zIndex: 4 }}
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="flex-1">
          <span className="sr-only">Minimum price</span>
          <div className="flex items-center rounded-md border border-border bg-background px-2 py-1.5 text-xs focus-within:border-foreground">
            <span className="mr-1 text-muted-foreground">Rs</span>
            <input
              type="number"
              value={low}
              min={min}
              max={max}
              step={100}
              onChange={handleLowInput}
              className="w-full bg-transparent text-foreground outline-none"
            />
          </div>
        </label>
        <span aria-hidden="true" className="text-muted-foreground">
          —
        </span>
        <label className="flex-1">
          <span className="sr-only">Maximum price</span>
          <div className="flex items-center rounded-md border border-border bg-background px-2 py-1.5 text-xs focus-within:border-foreground">
            <span className="mr-1 text-muted-foreground">Rs</span>
            <input
              type="number"
              value={high}
              min={min}
              max={max}
              step={100}
              onChange={handleHighInput}
              className="w-full bg-transparent text-foreground outline-none"
            />
          </div>
        </label>
      </div>
    </div>
  )
}
