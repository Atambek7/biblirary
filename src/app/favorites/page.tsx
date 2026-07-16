"use client"

import Link from "next/link"
import { Heart, ArrowLeft, BookOpen } from "lucide-react"
import { books } from "@/data/books"
import BookCard from "@/components/BookCard"
import { useFavorites } from "@/context/FavoritesContext"

export default function FavoritesPage() {
  const { favorites } = useFavorites()
  const favoriteBooks = books.filter((book) => favorites.includes(book.id))

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-dark-400 hover:text-gold-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">На главную</span>
        </Link>

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 gold-gradient rounded-2xl mb-6">
            <Heart className="w-8 h-8 text-dark-950 fill-dark-950" />
          </div>
          <h1 className="font-serif text-3xl lg:text-5xl font-bold text-dark-100 mb-3">
            Избранное
          </h1>
          <p className="text-dark-400 text-lg">
            {favoriteBooks.length === 0
              ? "Вы ещё не добавили книги в избранное"
              : `${favoriteBooks.length} ${favoriteBooks.length === 1 ? "книга" : favoriteBooks.length < 5 ? "книги" : "книг"} в вашей коллекции`}
          </p>
        </div>

        {favoriteBooks.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-20 h-20 text-dark-700 mx-auto mb-6" />
            <h3 className="font-serif text-2xl text-dark-300 mb-3">
              Ваша коллекция пуста
            </h3>
            <p className="text-dark-500 mb-8 max-w-md mx-auto">
              Откройте каталог и добавьте книги, которые вас заинтересовали
            </p>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-8 py-4 gold-gradient text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-105"
            >
              Перейти в каталог
              <BookOpen className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
            {favoriteBooks.map((book, index) => (
              <BookCard key={book.id} book={book} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
