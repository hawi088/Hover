"use client"

import { ShoppingBag, Menu, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl md:text-3xl tracking-tight text-foreground">
            HOVER
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              Shop
            </Link>
            <Link href="#" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              Collection
            </Link>
            <Link href="#" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-secondary rounded-full transition-colors">
              <ShoppingBag className="w-5 h-5 text-foreground" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-medium flex items-center justify-center rounded-full">
                0
              </span>
            </button>
            <button
              className="md:hidden p-2 hover:bg-secondary rounded-full transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link href="#" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
                Shop
              </Link>
              <Link href="#" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
                Collection
              </Link>
              <Link href="#" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
                About
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
