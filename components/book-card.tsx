"use client"

import Image from "next/image"
import Link from "next/link"

interface BookCardProps {
  id: number
  titulo: string
  autor: string
  precio: number
  imagen: string
  genero: string
}

export default function BookCard({ id, titulo, autor, precio, imagen, genero }: BookCardProps) {
  return (
    <Link href={`/libro/${id}`}>
      <div className="poster-card">
        <Image src={imagen || "/placeholder.svg"} alt={titulo} fill className="poster-image" priority={false} />
        <div className="poster-overlay" />
        <div className="poster-content">
          <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2">{genero}</p>
          <h3 className="poster-title font-bold">{titulo}</h3>
          <p className="poster-author">{autor}</p>
          <p className="poster-price">${precio.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  )
}
