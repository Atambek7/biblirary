import Link from "next/link"
import { BookOpen, Github } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-dark-700/50 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 gold-gradient rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-dark-950" />
              </div>
              <span className="font-serif text-xl font-bold gold-text-gradient">
                Bibliotheca
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed">
              Премиальный книжный каталог. Откройте для себя лучшие произведения мировой литературы — от классики до современности.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-gold-400 text-sm uppercase tracking-wider mb-4">
              Навигация
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-dark-400 hover:text-gold-400 transition-colors text-sm">
                  Главная
                </Link>
              </li>
              <li>
                <Link href="/catalog" className="text-dark-400 hover:text-gold-400 transition-colors text-sm">
                  Каталог
                </Link>
              </li>
              <li>
                <Link href="/favorites" className="text-dark-400 hover:text-gold-400 transition-colors text-sm">
                  Избранное
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-gold-400 text-sm uppercase tracking-wider mb-4">
              Жанры
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/catalog?genre=Классика" className="text-dark-400 hover:text-gold-400 transition-colors text-sm">
                  Классика
                </Link>
              </li>
              <li>
                <Link href="/catalog?genre=Мистика" className="text-dark-400 hover:text-gold-400 transition-colors text-sm">
                  Мистика
                </Link>
              </li>
              <li>
                <Link href="/catalog?genre=Драматургия" className="text-dark-400 hover:text-gold-400 transition-colors text-sm">
                  Драматургия
                </Link>
              </li>
              <li>
                <Link href="/catalog?genre=Современная проза" className="text-dark-400 hover:text-gold-400 transition-colors text-sm">
                  Современная проза
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-xs">
            © 2026 Bibliotheca. Все права защищены.
          </p>
          <p className="text-dark-500 text-xs">
            Создано с любовью к литературе
          </p>
        </div>
      </div>
    </footer>
  )
}
