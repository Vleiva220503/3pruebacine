"use client"

import { useState } from "react"
import tematicas from "@/lib/data/tematicas.json"

interface CategoryFilterProps {
  onCategoryChange: (tematicaId: number | null) => void
}

export default function CategoryFilter({ onCategoryChange }: CategoryFilterProps) {
  const [selected, setSelected] = useState<number | null>(null)

  const handleClick = (id: number | null) => {
    setSelected(id)
    onCategoryChange(id)
  }

  return (
    <div className="flex flex-wrap gap-3 mb-12 justify-center">
      <button
        onClick={() => handleClick(null)}
        style={{
          backgroundColor: selected === null ? "var(--primary)" : "var(--card)",
          color: selected === null ? "var(--primary-foreground)" : "var(--foreground)",
          border: selected === null ? "none" : "1px solid var(--border)",
        }}
        className="cinema-btn-small"
      >
        TODOS
      </button>
      {tematicas.map((tematica) => (
        <button
          key={tematica.id}
          onClick={() => handleClick(tematica.id)}
          style={{
            backgroundColor: selected === tematica.id ? "var(--primary)" : "var(--card)",
            color: selected === tematica.id ? "var(--primary-foreground)" : "var(--foreground)",
            border: selected === tematica.id ? "none" : "1px solid var(--border)",
          }}
          className="cinema-btn-small"
        >
          {tematica.codigo}
        </button>
      ))}
    </div>
  )
}
