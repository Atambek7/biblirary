"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, Star } from "lucide-react"
import { Book } from "@/types"
import { useFavorites } from "@/context/FavoritesContext"
import BookCover from "@/components/BookCover"
import { coverVariants } from "@/lib/books"

interface BookCardProps {
  book: Book
  index?: number
}

export default function BookCard({ book, index = 0 }: BookCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const favorite = isFavorite(book.id)
  const hasCover = book.cover && book.cover.length > 0
  const variant = coverVariants[book.id] ?? 0

  return (
    <div
      className="group relative fade-in-up"
      style={{ animationDelay: `${index * 0.08}s`, animationFillMode: "both" }}
    >
      <Link href={`/book/${book.id}`} className="block">
        <div className="book-card-hover relative overflow-hidden rounded-xl bg-dark-800 border border-dark-700/30">
          <div className="relative aspect-[2/3] overflow-hidden">
            {hasCover ? (
              <Image
                src={book.cover}
                alt={book.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <BookCover
                title={book.title}
                author={book.author.split(" ").pop() || book.author}
                variant={variant}
                className="w-full h-full"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />

            {book.featured && (
              <div className="absolute top-3 left-3 px-3 py-1 gold-gradient rounded-full text-dark-950 text-xs font-semibold uppercase tracking-wider">
                Избранное
              </div>
            )}

            {book.newRelease && (
              <div className="absolute top-3 left-3 px-3 py-1 bg-gold-500/20 border border-gold-500/40 rounded-full text-gold-400 text-xs font-semibold uppercase tracking-wider">
                Новинка
              </div>
            )}

            <button
              onClick={(e) => {
                e.preventDefault()
                toggleFavorite(book.id)
              }}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-dark-950/60 backdrop-blur-sm flex items-center justify-center hover:bg-dark-950/80 transition-all"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  favorite ? "fill-gold-400 text-gold-400" : "text-dark-200"
                }`}
              />
            </button>
          </div>

          <div className="p-4">
            <p className="text-gold-400/80 text-xs uppercase tracking-wider mb-1">
              {book.author}
            </p>
            <h3 className="font-serif text-lg font-semibold text-dark-100 mb-2 line-clamp-2 group-hover:text-gold-400 transition-colors">
              {book.title}
            </h3>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                <span className="text-sm font-medium text-dark-200">{book.rating}</span>
                <span className="text-xs text-dark-500">({book.reviewsCount.toLocaleString()})</span>
              </div>
              <span className="text-xs text-dark-500">{book.year}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}
