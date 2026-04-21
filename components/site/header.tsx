"use client"

import { ShoppingCart, User, Menu } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useCart } from "./cart-context"
import { MobileMenu } from "./mobile-menu"

export function Header() {
  const { count, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-border/60 bg-background/80 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-8">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="-ml-1 flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent md:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
            <Link
              href="/"
              aria-label="Wang Supplements home"
              className="flex items-center gap-2"
            >
              <span className="text-base font-semibold sm:text-lg">
                Wang<sup className="text-xs">®</sup>
              </span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
              <Link href="#shop" className="transition-colors hover:text-foreground">
                Shop
              </Link>
              <Link href="#categories" className="transition-colors hover:text-foreground">
                Categories
              </Link>
              <Link href="#about" className="transition-colors hover:text-foreground">
                About
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent sm:px-4"
            >
              <ShoppingCart className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && (
                <span
                  aria-label={`${count} items in cart`}
                  className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
                >
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Account"
              className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <User className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
