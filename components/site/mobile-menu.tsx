"use client"

import { X } from "lucide-react"
import { useEffect } from "react"

type Props = {
  open: boolean
  onClose: () => void
}

const links = [
  { label: "Shop", href: "#shop" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
]

export function MobileMenu({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = original
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[55] md:hidden ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <nav
        aria-label="Mobile navigation"
        className={`absolute left-0 top-0 flex h-full w-4/5 max-w-xs flex-col border-r border-border bg-background shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <span className="text-base font-semibold">
            Wang<sup className="text-xs">®</sup>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
        <ul className="flex flex-1 flex-col gap-1 p-4">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={onClose}
                className="block rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="border-t border-border p-4 text-xs text-muted-foreground">
          2026 Wang Supplements
        </div>
      </nav>
    </div>
  )
}
