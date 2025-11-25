"use client"

import Header from "@/components/header"
import { storageService } from "@/lib/storage"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function Historial() {
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    const allOrders = storageService.getOrders()
    setOrders(allOrders)
  }, [])

  return (
    <>
      <Header />
      <main className="bg-[#0a0a0a] min-h-screen py-12">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="text-[#d4af37] hover:text-white transition-colors mb-8 inline-block">
            ← Volver al catálogo
          </Link>

          <h1 className="cinema-title text-4xl mb-12">HISTORIAL DE TRANSACCIONES</h1>

          {orders.length === 0 ? (
            <div className="cinema-card p-12 text-center">
              <p className="text-[#b0b0b0] text-lg mb-6">No tienes transacciones registradas</p>
              <Link href="/" className="cinema-button-gold inline-block">
                Ir al catálogo
              </Link>
            </div>
          ) : (
            <div className="grid gap-6">
              {orders.map((order) => (
                <div key={order.numeroTransaccion} className="cinema-card p-6">
                  <div className="flex justify-between items-start mb-4 pb-4 border-b border-[#3a3a3a]">
                    <div>
                      <p className="text-[#d4af37] font-bold text-lg">{order.numeroTransaccion}</p>
                      <p className="text-[#b0b0b0] text-sm">Cliente: {order.cliente}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">${order.total.toFixed(2)}</p>
                      <p className="text-[#b0b0b0] text-sm">{order.fecha}</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {order.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-[#b0b0b0]">
                          {item.titulo} ({item.tipo === "compra" ? "Compra" : "Préstamo"})
                        </span>
                        <span className="text-white font-bold">x{item.cantidad}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/factura/${order.numeroTransaccion}`}
                    className="cinema-button-outline inline-block text-sm"
                  >
                    Ver Factura
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
