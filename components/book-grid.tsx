"use client"

import { useState } from "react"
import BookCard from "./book-card"
import CategoryFilter from "./category-filter"
import books from "@/lib/data/books.json"

export default function BookGrid() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)

  const filteredBooks = selectedCategory ? books.filter((book) => book.tematicaId === selectedCategory) : books

  return (
    <>
      <CategoryFilter onCategoryChange={setSelectedCategory} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            id={book.id}
            titulo={book.titulo}
            autor={book.autor}
            precio={book.precio}
            imagen={book.imagen}
            genero={book.genero}
          />
        ))}
      </div>
    </>
  )
}
