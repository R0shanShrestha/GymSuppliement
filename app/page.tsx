import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Features } from "@/components/site/features"
import { ProductDetail } from "@/components/site/product-detail"
import { PopularProducts } from "@/components/site/popular-products"
import { Gallery } from "@/components/site/gallery"
import { Testimonials } from "@/components/site/testimonials"
import { Footer } from "@/components/site/footer"
import { CartProvider } from "@/components/site/cart-context"
import { CartDrawer } from "@/components/site/cart-drawer"
import { ScrollRefresh } from "@/components/site/scroll-refresh"
import { Toaster } from "sonner"

export default function Page() {
  return (
    <CartProvider>
      <ScrollRefresh />
      <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
        <Header />
        <Hero />
        <Features />
        <ProductDetail />
        <PopularProducts />
        <Gallery />
        <Testimonials />
        <Footer />
      </main>
      <CartDrawer />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          classNames: {
            toast:
              "group toast group-[.toaster]:bg-card group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-xl",
            description: "group-[.toast]:text-muted-foreground",
            actionButton:
              "group-[.toast]:bg-foreground group-[.toast]:text-background",
          },
        }}
      />
    </CartProvider>
  )
}
