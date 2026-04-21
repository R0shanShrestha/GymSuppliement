"use client"

import Image from "next/image"
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { useEffect } from "react"
import { useCart } from "./cart-context"

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, total, count, clear } = useCart()

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      const original = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => {
        document.body.style.overflow = original
      }
    }
  }, [isOpen])

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen, closeCart])

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-background shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="size-5" aria-hidden="true" />
            <h2 className="text-base font-semibold">Your Cart</h2>
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-muted-foreground">
              {count}
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-accent">
                <ShoppingBag className="size-6 text-muted-foreground" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium">Your cart is empty</p>
              <p className="max-w-xs text-xs text-muted-foreground">
                Add supplements from the shop to see them here.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 rounded-md bg-foreground px-4 py-2 text-xs font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.flavour}-${item.pack}`}
                  className="flex gap-3 rounded-lg border border-border bg-card p-3"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-md bg-white">
                    <Image src={item.image} alt={item.name} fill className="object-contain p-2" sizes="80px" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold leading-tight">{item.name}</h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-0.5 flex flex-wrap gap-x-2 text-[11px] text-muted-foreground">
                      {item.flavour && <span>{item.flavour}</span>}
                      {item.pack && <span>· {item.pack}</span>}
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-md border border-border">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium">{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold">
                        Rs {(item.price * item.qty).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-base font-bold">Rs {total.toLocaleString("en-IN")}</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Taxes and shipping calculated at checkout.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={clear}
                className="rounded-md border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                Clear
              </button>
              <button
                type="button"
                className="flex-1 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
