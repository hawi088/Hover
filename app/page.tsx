import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductCard } from "@/components/product-card"
import { Footer } from "@/components/footer"

const products = [
  {
    id: 1,
    name: "Essential Black Hoodie",
    price: 89,
    image: "/images/hoodie-black.jpg",
    colors: ["#1a1a1a", "#3d3d3d"],
  },
  {
    id: 2,
    name: "Classic Cream Hoodie",
    price: 95,
    image: "/images/hoodie-cream.jpg",
    colors: ["#f5f0e6", "#e8dcc8"],
  },
  {
    id: 3,
    name: "Navy Comfort Hoodie",
    price: 89,
    image: "/images/hoodie-navy.jpg",
    colors: ["#1e3a5f", "#2d4a6f"],
  },
  {
    id: 4,
    name: "Forest Green Hoodie",
    price: 95,
    image: "/images/hoodie-green.jpg",
    colors: ["#2d4a3e", "#3d5a4e"],
  },
  {
    id: 5,
    name: "Burgundy Premium Hoodie",
    price: 99,
    image: "/images/hoodie-burgundy.jpg",
    colors: ["#722f37", "#8b3a43"],
  },
  {
    id: 6,
    name: "Heather Gray Hoodie",
    price: 85,
    image: "/images/hoodie-gray.jpg",
    colors: ["#9ca3af", "#6b7280"],
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />

        {/* Products Section */}
        <section id="collection" className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                  Our Collection
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  6 premium hoodies
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  colors={product.colors}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-2xl md:text-4xl text-foreground text-balance">
              Join the HOVER community
            </h2>
            <p className="mt-4 text-muted-foreground max-w-md mx-auto text-pretty">
              Be the first to know about new drops, exclusive offers, and style inspiration.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 px-4 py-3 rounded-full border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
