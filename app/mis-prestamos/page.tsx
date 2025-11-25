"use client"

import Header from "@/components/header"
import { storageService } from "@/lib/storage"
import { useState, useEffect } from "react"
import Link from "next/link"

export default function MisPrestamos() {
  const [prestamos, setPrestamos] = useState<any[]>([])

  useEffect(() => {
    const orders = storageService.getOrders()
    const losPrestamos = orders.flatMap((order) =>
      order.items
        .filter((item) => item.tipo === "prestamo")
        .map((item) => ({ ...item, transactionId: order.numeroTransaccion, fecha: order.fecha })),
    )
    setPrestamos(losPrestamos)
  }, [])

  return (
    <>
      <Header />
      <main className="bg-[#0a0a0a] min-h-screen py-12">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="text-[#d4af37] hover:text-white transition-colors mb-8 inline-block">
            ← Volver al catálogo
          </Link>

          <h1 className="cinema-title text-4xl mb-12">MIS PRÉSTAMOS</h1>

          {prestamos.length === 0 ? (
            <div className="cinema-card p-12 text-center">
              <p className="text-[#b0b0b0] text-lg mb-6">No tienes préstamos registrados</p>
              <Link href="/" className="cinema-button-gold inline-block">
                Ir al catálogo
              </Link>
            </div>
          ) : (
            <div className="grid gap-6">
              {prestamos.map((prestamo, idx) => (
                <div key={idx} className="cinema-card p-6">
                  <div className="flex gap-4">
                    <div className="w-24 h-32 bg-[#2a2a2a] rounded flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={prestamo.imagen || "/placeholder.svg"}
                        alt={prestamo.titulo}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-white mb-2">{prestamo.titulo}</h3>
                      <p className="text-[#b0b0b0] text-sm mb-3">ISBN: {prestamo.isbn}</p>
                      <p className="text-[#b0b0b0] text-sm">
                        Cantidad: <span className="text-white font-bold">{prestamo.cantidad}</span>
                      </p>
                      <p className="text-[#b0b0b0] text-sm">
                        Fecha: <span className="text-white font-bold">{prestamo.fecha}</span>
                      </p>
                      <div className="mt-4 inline-block px-3 py-1 bg-[#c41e3a] bg-opacity-20 text-[#c41e3a] rounded text-sm font-bold">
                        PRÉSTAMO ACTIVO
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
