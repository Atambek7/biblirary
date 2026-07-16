import { Book } from "@/types"
import BookCard from "./BookCard"

interface BookGridProps {
  books: Book[]
  title?: string
  subtitle?: string
}

export default function BookGrid({ books, title, subtitle }: BookGridProps) {
  return (
    <section className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-dark-100 mb-3">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-dark-400 text-lg max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
            <div className="w-24 h-px gold-gradient mx-auto mt-6" />
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
          {books.map((book, index) => (
            <BookCard key={book.id} book={book} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
