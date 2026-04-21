import { Dumbbell } from "lucide-react"

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <div className="flex size-9 items-center justify-center rounded-md bg-foreground text-background">
        <Dumbbell className="size-5" aria-hidden="true" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-wide">WANG</span>
        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Supplements
        </span>
      </div>
    </div>
  )
}
