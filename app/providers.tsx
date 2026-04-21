"use client"

import type { ReactNode } from "react"
import { Toaster } from "sonner"
import { CartProvider } from "@/components/site/cart-context"
import { CartDrawer } from "@/components/site/cart-drawer"
import { ScrollRefresh } from "@/components/site/scroll-refresh"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <ScrollRefresh />
      {children}
      <CartDrawer />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          classNames: {
            toast:
              "group toast group-[.toaster]:bg-card group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-xl",
            description: "group-[.toast]:text-muted-foreground",
            actionButton: "group-[.toast]:bg-foreground group-[.toast]:text-background",
          },
        }}
      />
    </CartProvider>
  )
}
