"use client"

import { useState } from "react"
import { Search, Filter, X, Star } from "lucide-react"
import { books } from "@/data/books"
import { authors } from "@/data/authors"
import BookCard from "@/components/BookCard"

const genres = [...new Set(books.map((b) => b.genre))].sort()

interface CatalogClientProps {
  initialSearchParams: { genre?: string; author?: string; sort?: string; q?: string }
}

export default function CatalogClient({ initialSearchParams }: CatalogClientProps) {
  const [selectedGenre, setSelectedGenre] = useState(initialSearchParams.genre || "")
  const [selectedAuthor, setSelectedAuthor] = useState(initialSearchParams.author || "")
  const [sortBy, setSortBy] = useState(initialSearchParams.sort || "rating")
  const [searchQuery, setSearchQuery] = useState(initialSearchParams.q || "")
  const [filtersOpen, setFiltersOpen] = useState(false)

  let filtered = [...books]

  if (selectedGenre) {
    filtered = filtered.filter((b) => b.genre === selectedGenre)
  }
  if (selectedAuthor) {
    filtered = filtered.filter((b) => b.authorId === selectedAuthor)
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    filtered = filtered.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q)
    )
  }

  if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating)
  } else if (sortBy === "year-desc") {
    filtered.sort((a, b) => b.year - a.year)
  } else if (sortBy === "year-asc") {
    filtered.sort((a, b) => a.year - b.year)
  } else if (sortBy === "title") {
    filtered.sort((a, b) => a.title.localeCompare(b.title, "ru"))
  }

  const clearFilters = () => {
    setSelectedGenre("")
    setSelectedAuthor("")
    setSortBy("rating")
    setSearchQuery("")
  }

  const hasActiveFilters = selectedGenre || selectedAuthor || searchQuery || sortBy !== "rating"

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="mb-8">
          <h1 className="font-serif text-3xl lg:text-5xl font-bold text-dark-100 mb-2">
            Каталог
          </h1>
          <p className="text-dark-400 text-lg">
            {filtered.length} {filtered.length === 1 ? "книга" : filtered.length < 5 ? "книги" : "книг"} в коллекции
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <aside className={`lg:w-72 flex-shrink-0 ${filtersOpen ? "block" : "hidden lg:block"}`}>
            <div className="sticky top-24 space-y-6 bg-dark-900/50 border border-dark-700/30 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg text-dark-100">Фильтры</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-gold-400 hover:text-gold-300 transition-colors flex items-center gap-1"
                  >
                    <X className="w-3 h-3" />
                    Сбросить
                  </button>
                )}
              </div>

              <div>
                <label className="text-dark-300 text-sm mb-2 block">Поиск</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Название или автор..."
                    className="w-full bg-dark-800 border border-dark-600 rounded-lg pl-10 pr-4 py-2.5 text-sm text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-dark-300 text-sm mb-2 block">Жанр</label>
                <div className="space-y-2">
                  {genres.map((genre) => (
                    <label
                      key={genre}
                      className="flex items-center gap-2 cursor-pointer group"
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                          selectedGenre === genre
                            ? "bg-gold-500 border-gold-500"
                            : "border-dark-600 group-hover:border-dark-500"
                        }`}
                        onClick={() => setSelectedGenre(selectedGenre === genre ? "" : genre)}
                      >
                        {selectedGenre === genre && (
                          <div className="w-2 h-2 bg-dark-950 rounded-sm" />
                        )}
                      </div>
                      <span className="text-sm text-dark-300 group-hover:text-dark-200 transition-colors">
                        {genre}
                      </span>
                      <span className="text-xs text-dark-600 ml-auto">
                        {books.filter((b) => b.genre === genre).length}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-dark-300 text-sm mb-2 block">Автор</label>
                <select
                  value={selectedAuthor}
                  onChange={(e) => setSelectedAuthor(e.target.value)}
                  className="w-full bg-dark-800 border border-dark-600 rounded-lg px-4 py-2.5 text-sm text-dark-200 focus:outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Все авторы</option>
                  {authors.map((author) => (
                    <option key={author.id} value={author.id}>
                      {author.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-dark-300 text-sm mb-2 block">Сортировка</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-dark-800 border border-dark-600 rounded-lg px-4 py-2.5 text-sm text-dark-200 focus:outline-none focus:border-gold-500/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="rating">По рейтингу</option>
                  <option value="year-desc">Сначала новые</option>
                  <option value="year-asc">Сначала старые</option>
                  <option value="title">По алфавиту</option>
                </select>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg text-sm text-dark-300 hover:text-gold-400 transition-colors"
              >
                <Filter className="w-4 h-4" />
                Фильтры
              </button>

              <div className="hidden lg:flex items-center gap-4 ml-auto">
                <span className="text-sm text-dark-500">
                  Найдено: {filtered.length}
                </span>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <Search className="w-16 h-16 text-dark-700 mx-auto mb-4" />
                <h3 className="font-serif text-2xl text-dark-300 mb-2">
                  Ничего не найдено
                </h3>
                <p className="text-dark-500 mb-6">
                  Попробуйте изменить параметры поиска
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 gold-gradient text-dark-950 font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {filtered.map((book, index) => (
                  <BookCard key={book.id} book={book} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
