import Link from "next/link"
import { BookOpen, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 gold-gradient rounded-2xl mb-8">
          <BookOpen className="w-10 h-10 text-dark-950" />
        </div>
        <h1 className="font-serif text-6xl lg:text-8xl font-bold gold-text-gradient mb-4">
          404
        </h1>
        <h2 className="font-serif text-2xl lg:text-3xl text-dark-200 mb-4">
          Страница не найдена
        </h2>
        <p className="text-dark-400 text-lg mb-10 max-w-md mx-auto">
          Эта страница затерялась между строк. Возможно, она никогда не существовала.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 gold-gradient text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-105"
        >
          <ArrowLeft className="w-5 h-5" />
          Вернуться на главную
        </Link>
      </div>
    </div>
  )
}
