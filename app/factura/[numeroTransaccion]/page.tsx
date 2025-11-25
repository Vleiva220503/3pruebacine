"use client"

import Header from "@/components/header"
import { storageService, type Order } from "@/lib/storage"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function Factura({ params }: { params: { numeroTransaccion: string } }) {
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const orders = storageService.getOrders()
    const found = orders.find((o) => o.numeroTransaccion === params.numeroTransaccion)
    setOrder(found || null)
  }, [params.numeroTransaccion])

  const handlePrint = () => {
    window.print()
  }

  if (!order) {
    return (
      <>
        <Header />
        <div className="bg-background min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted text-xl mb-6">Factura no encontrada</p>
            <Link href="/" className="cinema-btn inline-block">
              Volver al inicio
            </Link>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="bg-background min-h-screen py-12 print:bg-white">
        <div className="max-w-4xl mx-auto px-4">
          {/* Controles */}
          <div className="flex gap-4 mb-8 print:hidden">
            <button onClick={handlePrint} className="cinema-btn flex items-center gap-2">
              🖨️ IMPRIMIR FACTURA
            </button>
            <Link href="/" className="cinema-btn-secondary ml-auto">
              VOLVER
            </Link>
          </div>

          {/* Contenido de factura - Simplified */}
          <div
            id="factura-content"
            style={{ backgroundColor: "var(--card)", border: "1px solid var(--border)" }}
            className="p-12 print:border-0 print:shadow-none print:bg-white print:text-black rounded"
          >
            {/* Encabezado */}
            <div className="text-center mb-12 print:border-b print:pb-8">
              <h1 className="cinema-title text-5xl mb-2">CINÉLIB</h1>
              <p className="text-muted print:text-gray-600">Librería Virtual</p>
              <p className="text-muted print:text-gray-600 text-xs mt-1">FACTURA DE COMPRA</p>
            </div>

            {/* Info simple */}
            <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-border print:border-gray-300">
              <div>
                <p className="text-muted text-sm print:text-gray-600">Número de Transacción</p>
                <p className="text-foreground font-bold text-lg print:text-black">{order.numeroTransaccion}</p>
              </div>
              <div className="text-right">
                <p className="text-muted text-sm print:text-gray-600">Fecha</p>
                <p className="text-foreground font-bold text-lg print:text-black">{order.fecha}</p>
              </div>
            </div>

            {/* Cliente */}
            <div className="mb-8 pb-8 border-b border-border print:border-gray-300">
              <p className="text-muted text-sm print:text-gray-600">Cliente</p>
              <p className="text-foreground font-bold text-lg print:text-black">{order.cliente}</p>
            </div>

            {/* Items - Simplified list */}
            <div className="mb-8">
              <h3 className="text-primary font-bold mb-4 print:text-black">LIBROS ADQUIRIDOS</h3>
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between pb-3 border-b border-border print:border-gray-200">
                    <div>
                      <p className="text-foreground font-bold print:text-black">{item.titulo}</p>
                      <p className="text-muted text-xs print:text-gray-600">x{item.cantidad}</p>
                    </div>
                    <p className="text-primary font-bold print:text-black">
                      ${(item.precio * item.cantidad).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Total - Prominente */}
            <div className="flex justify-end mb-12">
              <div className="w-72 border-t-2 border-primary print:border-black pt-6">
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-primary print:text-black">TOTAL A PAGAR:</span>
                  <span className="text-primary print:text-black text-2xl">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Pie de página */}
            <div className="text-center border-t border-border print:border-gray-300 pt-8">
              <p className="text-muted print:text-gray-600 text-sm">✓ Gracias por tu compra en CINÉLIB</p>
              <p className="text-muted print:text-gray-600 text-xs mt-2">Factura generada automáticamente</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
