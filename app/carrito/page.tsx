"use client"

import Header from "@/components/header"
import { storageService, type CartItem } from "@/lib/storage"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function Carrito() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cliente, setCliente] = useState("")

  useEffect(() => {
    setCart(storageService.getCart())
  }, [])

  const total = cart.reduce((sum, item) => sum + item.precio * item.cantidad, 0)

  const handleRemove = (id: number) => {
    storageService.removeFromCart(id)
    setCart(storageService.getCart())
  }

  const handleCheckout = () => {
    if (!cliente.trim()) {
      alert("Por favor, ingresa tu nombre")
      return
    }
    if (cart.length === 0) {
      alert("El carrito está vacío")
      return
    }

    const numeroTransaccion = `TRX-${Date.now()}`
    const order = {
      numeroTransaccion,
      fecha: new Date().toLocaleDateString("es-ES"),
      items: cart,
      total,
      cliente,
    }

    storageService.addOrder(order)
    storageService.clearCart()
    setCart([])

    window.location.href = `/factura/${numeroTransaccion}`
  }

  return (
    <>
      <Header />
      <main className="bg-background min-h-screen py-12">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="text-primary hover:text-foreground transition-colors mb-8 inline-block">
            ← Continuar comprando
          </Link>

          <h1 className="cinema-title text-4xl mb-12">MI CARRITO</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Lista de items */}
            <div className="lg:col-span-2">
              {cart.length === 0 ? (
                <div
                  style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                  className="p-12 text-center rounded-lg"
                >
                  <p className="text-muted text-lg mb-6">Tu carrito está vacío</p>
                  <Link href="/" className="cinema-btn inline-block">
                    Ir al catálogo
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
                      className="p-4 flex gap-4 items-start justify-between rounded-lg"
                    >
                      <div className="flex gap-4 flex-1">
                        <div className="w-20 h-28 bg-background rounded overflow-hidden flex-shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.imagen || "/placeholder.svg"}
                            alt={item.titulo}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3
                            style={{ fontFamily: '"Playfair Display", serif', fontWeight: "bold" }}
                            className="text-foreground mb-1"
                          >
                            {item.titulo}
                          </h3>
                          <p className="text-primary font-bold">
                            ${item.precio.toFixed(2)} x {item.cantidad}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-red-400 hover:text-red-300 transition-colors p-2"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Resumen y checkout */}
            <div
              style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
              className="p-6 h-fit sticky top-20 rounded-lg"
            >
              <h2
                style={{
                  fontFamily: '"Playfair Display", serif',
                  fontSize: "1.25rem",
                  fontWeight: "bold",
                  color: "var(--primary)",
                }}
                className="mb-6"
              >
                RESUMEN
              </h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-muted">
                  <span>Subtotal:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Envío:</span>
                  <span>GRATIS</span>
                </div>
                <div className="flex justify-between text-primary font-bold text-lg">
                  <span>TOTAL:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {cart.length > 0 && (
                <>
                  <div className="space-y-4 mb-6">
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      value={cliente}
                      onChange={(e) => setCliente(e.target.value)}
                      style={{
                        backgroundColor: "var(--input)",
                        borderColor: "var(--border)",
                        color: "var(--foreground)",
                      }}
                      className="w-full border rounded px-4 py-2 placeholder-muted focus:outline-none focus:border-primary"
                    />
                  </div>

                  <button onClick={handleCheckout} className="cinema-btn w-full">
                    PROCESAR COMPRA
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
