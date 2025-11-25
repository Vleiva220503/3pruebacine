"use client"

import Header from "@/components/header"
import BookGrid from "@/components/book-grid"

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-background min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-card to-background border-b border-border py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="cinema-title text-6xl md:text-7xl mb-6">
              <span className="text-primary">BIENVENIDO</span>
              <br />
              <span className="text-foreground">A CINÉLIB</span>
            </h1>
            <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto tracking-wide">
              Descubre, toma prestado y compra libros en nuestra plataforma con estética de cine clásico.
            </p>
          </div>
        </section>

        {/* Catalog Section */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="cinema-subtitle text-4xl mb-12 text-center text-primary">NUESTRO CATÁLOGO</h2>
          <BookGrid />
        </section>
      </main>
    </>
  )
}
