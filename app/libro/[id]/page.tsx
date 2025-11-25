"use client"

import Header from "@/components/header"
import Image from "next/image"
import { useState } from "react"
import books from "@/lib/data/books.json"
import tematicas from "@/lib/data/tematicas.json"
import { storageService } from "@/lib/storage"
import Link from "next/link"

export default function BookDetail({ params }: { params: { id: string } }) {
  const book = books.find((b) => b.id === Number.parseInt(params.id))
  const tematica = tematicas.find((t) => t.id === book?.tematicaId)
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  if (!book) {
    return (
      <>
        <Header />
        <div className="bg-background min-h-screen flex items-center justify-center">
          <p className="text-muted text-xl">Libro no encontrado</p>
        </div>
      </>
    )
  }

  const handleComprar = () => {
    storageService.addToCart({
      id: book.id,
      titulo: book.titulo,
      precio: book.precio,
      cantidad,
      imagen: book.imagen,
      isbn: book.isbn,
    })
    setAgregado(true)
    setTimeout(() => setAgregado(false), 2000)
  }

  return (
    <>
      <Header />
      <main className="bg-background min-h-screen py-12">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="text-primary hover:text-foreground transition-colors mb-8 inline-block">
            ← Volver al catálogo
          </Link>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Imagen */}
            <div className="relative">
              <div className="book-card p-4">
                <div className="relative h-96 bg-card">
                  <Image
                    src={book.imagen || "/placeholder.svg"}
                    alt={book.titulo}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Detalles */}
            <div className="space-y-6">
              <div>
                <p className="text-primary text-sm font-bold tracking-widest mb-2">{tematica?.descripcion}</p>
                <h1 className="cinema-title text-4xl mb-2">{book.titulo}</h1>
                <p className="text-muted text-lg">Por {book.autor}</p>
              </div>

              <div className="border-t border-b border-border py-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted">ISBN:</span>
                  <span className="text-foreground font-mono">{book.isbn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Editorial:</span>
                  <span className="text-foreground">{book.editorial}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Año:</span>
                  <span className="text-foreground">{book.anioPublicacion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Idioma:</span>
                  <span className="text-foreground">{book.idioma}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Ubicación:</span>
                  <span className="text-foreground">{book.ubicacionEstante}</span>
                </div>
              </div>

              <div>
                <p className="text-primary text-2xl font-bold mb-4">${book.precio.toFixed(2)}</p>
                <p className="text-muted text-sm">En Stock: {book.stock} unidades</p>
              </div>

              <div className="bg-card border border-border p-4 rounded">
                <p className="text-foreground mb-4 leading-relaxed">{book.descripcion}</p>
              </div>

              {/* Cantidad */}
              <div className="flex items-center gap-4">
                <span className="text-muted">Cantidad:</span>
                <div className="flex items-center border border-border rounded">
                  <button
                    onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                    className="px-3 py-2 text-primary hover:bg-card"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 text-foreground font-bold">{cantidad}</span>
                  <button
                    onClick={() => setCantidad(Math.min(book.stock, cantidad + 1))}
                    className="px-3 py-2 text-primary hover:bg-card"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="space-y-3 pt-6">
                <button onClick={handleComprar} className="cinema-btn w-full text-lg">
                  COMPRAR AHORA
                </button>
                {agregado && (
                  <div className="bg-green-900 bg-opacity-30 border border-green-600 text-green-400 p-3 rounded text-center font-bold">
                    ✓ Agregado al carrito
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
