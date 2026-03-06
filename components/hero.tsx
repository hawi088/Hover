import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground tracking-tight text-balance">
          Elevated comfort
          <br />
          meets timeless style
        </h1>
        <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-xl mx-auto text-pretty">
          Discover our curated collection of premium hoodies crafted for those who value
          quality, comfort, and understated elegance.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#collection"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium text-sm hover:bg-primary/90 transition-colors"
          >
            Shop Collection
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground rounded-full font-medium text-sm hover:bg-secondary transition-colors"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  )
}
