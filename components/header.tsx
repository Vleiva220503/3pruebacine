"use client"

import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="section-content">
        <div className="py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="text-3xl font-black tracking-widest">
              <span className="text-primary">CINÉ</span>
              <span className="text-foreground">LIB</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12">
            <Link href="/" className="text-muted hover:text-primary transition-colors duration-300 font-medium">
              Catálogo
            </Link>
            <Link
              href="/historial"
              className="text-muted hover:text-primary transition-colors duration-300 font-medium"
            >
              Historial
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-primary">
            ☰
          </button>

          {/* Cart Button */}
          <Link href="/carrito">
            <button className="btn-gold text-sm">🛒 Carrito</button>
          </Link>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/" className="text-muted hover:text-primary transition-colors">
              Catálogo
            </Link>
            <Link href="/historial" className="text-muted hover:text-primary transition-colors">
              Historial
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
