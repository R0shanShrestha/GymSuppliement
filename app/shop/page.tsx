import type { Metadata } from "next"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ShopContent } from "@/components/shop/shop-content"

export const metadata: Metadata = {
  title: "Shop — Wang Supplements",
  description:
    "Browse all Wang Supplements products. Filter by category, brand, and price to find exactly what fuels your goals.",
}

export default function ShopPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header />
      <ShopContent />
      <Footer />
    </main>
  )
}
