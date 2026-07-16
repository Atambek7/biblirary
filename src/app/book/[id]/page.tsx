import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Star, Clock, BookOpen, Heart, ArrowLeft, Calendar, FileText, Globe, Hash } from "lucide-react"
import { getBookById, getBooksByAuthorId, getSimilarBooks, coverVariants } from "@/lib/books"
import { books } from "@/data/books"
import BookCard from "@/components/BookCard"
import FavoriteButton from "@/components/FavoriteButton"
import Breadcrumbs from "@/components/Breadcrumbs"
import BookCover from "@/components/BookCover"
import ReviewsSection from "@/components/ReviewsSection"
import { Metadata } from "next"

export function generateStaticParams() {
  return books.map((book: { id: string }) => ({ id: book.id }))
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const book = getBookById(params.id)
  if (!book) return { title: "Книга не найдена" }

  return {
    title: `${book.title} — ${book.author} | Bibliotheca`,
    description: book.description.slice(0, 160),
    openGraph: {
      title: `${book.title} — ${book.author}`,
      description: book.description.slice(0, 160),
      type: "article",
      locale: "ru_RU",
      siteName: "Bibliotheca",
      ...(book.cover ? { images: [{ url: book.cover }] } : {}),
    },
  }
}

export default function BookPage({ params }: { params: { id: string } }) {
  const book = getBookById(params.id)
  if (!book) notFound()

  const relatedBooks = getBooksByAuthorId(book.authorId).filter((b) => b.id !== book.id).slice(0, 4)
  const similarBooks = getSimilarBooks(book.id, book.genre)

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <Breadcrumbs
          items={[
            { label: "Главная", href: "/" },
            { label: "Каталог", href: "/catalog" },
            { label: book.author, href: `/author/${book.authorId}` },
            { label: book.title },
          ]}
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="relative rounded-2xl overflow-hidden border border-dark-700/30 shadow-2xl">
                {book.cover ? (
                  <div className="relative aspect-[2/3]">
                    <Image
                      src={book.cover}
                      alt={book.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      priority
                    />
                  </div>
                ) : (
                  <BookCover
                    title={book.title}
                    author={book.author.split(" ").pop() || book.author}
                    variant={Object.keys(coverVariants).indexOf(book.id)}
                    className="w-full aspect-[2/3]"
                  />
                )}
                {book.featured && (
                  <div className="absolute top-4 left-4 px-4 py-1.5 gold-gradient rounded-full text-dark-950 text-xs font-semibold uppercase tracking-wider">
                    Избранное
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="fade-in-up">
              <Link
                href={`/author/${book.authorId}`}
                className="inline-block text-gold-400 hover:text-gold-300 transition-colors text-sm uppercase tracking-wider mb-3"
              >
                {book.author}
              </Link>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-100 mb-4">
                {book.title}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-gold-400 text-gold-400" />
                  <span className="text-xl font-semibold text-dark-100">{book.rating}</span>
                  <span className="text-dark-500 text-sm">
                    ({book.reviewsCount.toLocaleString()} отзывов)
                  </span>
                </div>
                <span className="text-dark-600">•</span>
                <span className="text-dark-400 text-sm">{book.genre}</span>
              </div>

              <p className="text-dark-300 text-lg leading-relaxed mb-8">
                {book.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: Calendar, label: "Год", value: book.year },
                  { icon: FileText, label: "Страниц", value: book.pages },
                  { icon: Globe, label: "Язык", value: book.language },
                  { icon: Hash, label: "ISBN", value: book.isbn },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-dark-800/50 border border-dark-700/30 rounded-xl p-4"
                  >
                    <item.icon className="w-4 h-4 text-gold-400 mb-2" />
                    <p className="text-dark-500 text-xs mb-1">{item.label}</p>
                    <p className="text-dark-200 text-sm font-medium">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <FavoriteButton bookId={book.id} />
                <Link
                  href="/catalog"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-dark-600 text-dark-200 font-semibold rounded-xl hover:border-gold-500/50 hover:text-gold-400 transition-all"
                >
                  <BookOpen className="w-5 h-5" />
                  Другие книги
                </Link>
              </div>
            </div>
          </div>
        </div>

        <ReviewsSection bookId={book.id} />

        {similarBooks.length > 0 && (
          <div className="mt-16">
            <div className="mb-8">
              <h2 className="font-serif text-2xl lg:text-3xl font-bold text-dark-100 mb-2">
                Похожие книги
              </h2>
              <p className="text-dark-400 text-sm">
                Другие книги в жанре «{book.genre}»
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {similarBooks.map((b, i) => (
                <BookCard key={b.id} book={b} index={i} />
              ))}
            </div>
          </div>
        )}

        {relatedBooks.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-serif text-2xl lg:text-3xl font-bold text-dark-100 mb-2">
                  Другие книги автора
                </h2>
                <Link
                  href={`/author/${book.authorId}`}
                  className="text-gold-400 hover:text-gold-300 transition-colors text-sm"
                >
                  Все книги {book.author} →
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {relatedBooks.map((b, i) => (
                <BookCard key={b.id} book={b} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
