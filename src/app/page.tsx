import { books } from "@/data/books"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Star, BookOpen, Users, Award } from "lucide-react"
import BookGrid from "@/components/BookGrid"
import BookCover from "@/components/BookCover"
import { getFeaturedBooks, getBooksSortedByRating, getAllGenres, coverVariants } from "@/lib/books"
import { authors } from "@/data/authors"

function BookImage({ book, className }: { book: { id: string; title: string; author: string; cover: string }; className: string }) {
  const hasCover = book.cover && book.cover.length > 0
  const variant = coverVariants[book.id] ?? 0

  if (hasCover) {
    return (
      <div className={`relative ${className}`}>
        <Image
          src={book.cover}
          alt={book.title}
          fill
          className="object-cover rounded-xl"
          sizes="176px"
        />
      </div>
    )
  }

  return (
    <BookCover
      title={book.title}
      author={book.author.split(" ").pop() || book.author}
      variant={variant}
      className={className}
    />
  )
}

export default function HomePage() {
  const featuredBooks = getFeaturedBooks()
  const topBooks = getBooksSortedByRating().slice(0, 5)
  const genres = getAllGenres()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-600/5 rounded-full blur-3xl" />
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(197, 150, 12, 0.03) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/20 rounded-full mb-8">
                <BookOpen className="w-4 h-4 text-gold-400" />
                <span className="text-gold-400 text-sm font-medium">
                  {authors.length} авторов • {featuredBooks.length + 15} книг
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold text-dark-100 leading-tight mb-6">
                Мир великой{" "}
                <span className="gold-text-gradient">литературы</span>
              </h1>

              <p className="text-dark-400 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl">
                Откройте для себя сокровищницу русской и мировой литературы. Каждая книга — портал в другую эпоху, другую душу.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/catalog"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 gold-gradient text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-105 text-lg"
                >
                  Исследовать каталог
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/catalog?sort=rating"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-dark-600 text-dark-200 font-semibold rounded-xl hover:border-gold-500/50 hover:text-gold-400 transition-all text-lg"
                >
                  <Star className="w-5 h-5" />
                  Лучшие книги
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex justify-center relative">
              <div className="relative">
                <div className="absolute -inset-4 gold-gradient opacity-10 blur-2xl rounded-3xl" />
                <div className="grid grid-cols-2 gap-4 relative">
                  {featuredBooks.slice(0, 4).map((book, i) => (
                    <div
                      key={book.id}
                      className="fade-in-up"
                      style={{
                        animationDelay: `${i * 0.15}s`,
                        animationFillMode: "both",
                        transform: i % 2 === 1 ? "translateY(24px)" : "none",
                      }}
                    >
                      <BookImage
                        book={book}
                        className="w-44 h-64 shadow-2xl border border-dark-700/30 hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-dark-700/30 bg-dark-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, value: "20+", label: "Книг в каталоге" },
              { icon: Users, value: authors.length.toString(), label: "Великих авторов" },
              { icon: Award, value: "4.7", label: "Средний рейтинг" },
              { icon: Star, value: "9", label: "Жанров" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="w-8 h-8 text-gold-400 mx-auto mb-3" />
                <div className="font-serif text-3xl lg:text-4xl font-bold gold-text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="text-dark-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <BookGrid
        books={featuredBooks}
        title="Избранные произведения"
        subtitle="Книги, которые определили мировую литературу и продолжают вдохновлять читателей"
      />

      {/* Authors Section */}
      <section className="py-12 lg:py-20 bg-dark-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-dark-100 mb-3">
              Великие авторы
            </h2>
            <p className="text-dark-400 text-lg max-w-2xl mx-auto">
              Писатели, чьи слова изменили мир
            </p>
            <div className="w-24 h-px gold-gradient mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {authors.map((author, index) => (
              <Link
                key={author.id}
                href={`/author/${author.id}`}
                className="group fade-in-up"
                style={{ animationDelay: `${index * 0.08}s`, animationFillMode: "both" }}
              >
                <div className="bg-dark-800/50 border border-dark-700/30 rounded-xl p-6 text-center hover:border-gold-500/30 transition-all book-card-hover">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-2 border-dark-700 group-hover:border-gold-500/50 transition-colors relative">
                    {author.avatar ? (
                      <Image src={author.avatar} alt={author.name} fill className="object-cover" sizes="80px" />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full bg-dark-800 text-white font-semibold text-sm">
                        {author.name.split(/\s+/).slice(0,2).map(p => p[0]).join("")}
                      </div>
                    )}
                  </div>
                  <h3 className="font-serif text-base font-semibold text-dark-100 mb-1 group-hover:text-gold-400 transition-colors line-clamp-1">
                    {author.name}
                  </h3>
                  <p className="text-dark-500 text-sm">
                    {author.birthYear}–{author.deathYear || "н.в."}
                  </p>
                  <p className="text-gold-400/60 text-xs mt-2">
                    {author.bookCount} {author.bookCount === 1 ? "книга" : author.bookCount < 5 ? "книги" : "книг"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Genres Section */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-dark-100 mb-3">
              Жанры
            </h2>
            <p className="text-dark-400 text-lg max-w-2xl mx-auto">
              Найдите книгу по настроению
            </p>
            <div className="w-24 h-px gold-gradient mx-auto mt-6" />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {genres.map((genre) => {
              const count = books.filter((b) => b.genre === genre).length
              return (
                <Link
                  key={genre}
                  href={`/catalog?genre=${encodeURIComponent(genre)}`}
                  className="group px-6 py-3 bg-dark-800/50 border border-dark-700/30 rounded-full hover:border-gold-500/40 transition-all hover:bg-dark-800"
                >
                  <span className="text-dark-300 group-hover:text-gold-400 transition-colors text-sm">
                    {genre}
                  </span>
                  <span className="text-dark-600 text-xs ml-2">
                    {count}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Top Rated */}
      <section className="py-12 lg:py-20 bg-dark-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-dark-100 mb-3">
                Высший рейтинг
              </h2>
              <p className="text-dark-400 text-lg">
                Лучшие из лучших по мнению читателей
              </p>
            </div>
            <Link
              href="/catalog?sort=rating"
              className="hidden sm:flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors text-sm font-medium"
            >
              Все книги
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {topBooks.map((book, index) => (
              <Link
                key={book.id}
                href={`/book/${book.id}`}
                className="group flex items-center gap-4 lg:gap-6 p-4 bg-dark-800/30 border border-dark-700/20 rounded-xl hover:border-gold-500/30 transition-all"
              >
                <span className="font-serif text-3xl lg:text-4xl font-bold text-dark-700 group-hover:text-gold-500/30 transition-colors w-12 text-center flex-shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <BookImage
                  book={book}
                  className="w-16 h-24 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-lg font-semibold text-dark-100 group-hover:text-gold-400 transition-colors truncate">
                    {book.title}
                  </h3>
                  <p className="text-dark-400 text-sm mb-1">{book.author}</p>
                  <p className="text-dark-500 text-sm line-clamp-1">{book.description}</p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
                  <Star className="w-5 h-5 fill-gold-400 text-gold-400" />
                  <span className="text-lg font-semibold text-dark-200">{book.rating}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-5xl font-bold text-dark-100 mb-6">
            Начните своё{" "}
            <span className="gold-text-gradient">литературное</span> путешествие
          </h2>
          <p className="text-dark-400 text-lg mb-10 max-w-xl mx-auto">
            Более 20 книг великих авторов ждут вас. Найдите свою следующую любимую книгу.
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-3 px-10 py-5 gold-gradient text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-105 text-lg"
          >
            Перейти в каталог
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
