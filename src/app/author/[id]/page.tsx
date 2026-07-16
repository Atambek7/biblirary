import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, MapPin, BookOpen } from "lucide-react"
import { authors } from "@/data/authors"
import { getBooksByAuthorId } from "@/lib/books"
import BookCard from "@/components/BookCard"
import Breadcrumbs from "@/components/Breadcrumbs"
import { Metadata } from "next"

export function generateStaticParams() {
  return authors.map((author) => ({ id: author.id }))
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const author = authors.find((a) => a.id === params.id)
  if (!author) return { title: "Автор не найден" }

  return {
    title: `${author.name} — Книги и биография | Bibliotheca`,
    description: author.bio.slice(0, 160),
    openGraph: {
      title: `${author.name} — Книги и биография`,
      description: author.bio.slice(0, 160),
      type: "profile",
      locale: "ru_RU",
      siteName: "Bibliotheca",
      ...(author.avatar ? { images: [{ url: author.avatar }] } : {}),
    },
  }
}

export default function AuthorPage({ params }: { params: { id: string } }) {
  const author = authors.find((a) => a.id === params.id)
  if (!author) notFound()

  const authorBooks = getBooksByAuthorId(author.id)

  const initials = (name: string) => name.split(/\s+/).slice(0, 2).map(p => p.charAt(0)).join("").toUpperCase()

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <Breadcrumbs
          items={[
            { label: "Главная", href: "/" },
            { label: author.name },
          ]}
        />

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="absolute -inset-2 gold-gradient opacity-10 blur-xl rounded-full" />
            {author.avatar ? (
              <Image
                src={author.avatar}
                alt={author.name}
                width={224}
                height={224}
                className="relative w-48 h-48 lg:w-56 lg:h-56 object-cover rounded-full border-4 border-dark-700/50 shadow-2xl"
                priority
              />
            ) : (
              <div className="flex items-center justify-center w-48 h-48 lg:w-56 lg:h-56 rounded-full border-4 border-dark-700/50 bg-dark-800 text-white text-2xl font-semibold">
                {initials(author.name)}
              </div>
            )}
            </div>
          </div>

          <div className="lg:col-span-2 text-center lg:text-left">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-100 mb-4">
              {author.name}
            </h1>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6">
              <div className="flex items-center gap-2 text-dark-400">
                <Calendar className="w-4 h-4 text-gold-400" />
                <span className="text-sm">
                  {author.birthYear} — {author.deathYear || "н.в."}
                </span>
              </div>
              <div className="flex items-center gap-2 text-dark-400">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span className="text-sm">{author.nationality}</span>
              </div>
              <div className="flex items-center gap-2 text-dark-400">
                <BookOpen className="w-4 h-4 text-gold-400" />
                <span className="text-sm">
                  {authorBooks.length} {authorBooks.length === 1 ? "книга" : authorBooks.length < 5 ? "книги" : "книг"}
                </span>
              </div>
            </div>

            <p className="text-dark-300 text-lg leading-relaxed max-w-2xl">
              {author.bio}
            </p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="font-serif text-2xl lg:text-3xl font-bold text-dark-100 mb-2">
            Книги автора
          </h2>
          <div className="w-24 h-px gold-gradient mt-4 mb-8" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
          {authorBooks.map((book, index) => (
            <BookCard key={book.id} book={book} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
