import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Features } from "@/components/site/features"
import { ProductDetail } from "@/components/site/product-detail"
import { PopularProducts } from "@/components/site/popular-products"
import { Gallery } from "@/components/site/gallery"
import { Testimonials } from "@/components/site/testimonials"
import { Footer } from "@/components/site/footer"

export default function Page() {
  return (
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
  )
}
