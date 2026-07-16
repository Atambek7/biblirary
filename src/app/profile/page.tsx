"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { useFavorites } from "@/context/FavoritesContext"
import { books } from "@/data/books"
import { ArrowLeft, LogOut, User, Mail, Calendar, BookOpen, Heart } from "lucide-react"
import BookCard from "@/components/BookCard"

export default function ProfilePage() {
  const { user, loading, logout } = useAuth()
  const { favorites } = useFavorites()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<"profile" | "favorites">("profile")

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto mb-6">
            <div className="absolute inset-0 border-2 border-dark-700 rounded-full" />
            <div className="absolute inset-0 border-2 border-gold-500 rounded-full border-t-transparent animate-spin" />
          </div>
          <p className="text-dark-400 text-sm animate-pulse">Загрузка...</p>
        </div>
      </div>
    )
  }

  const favoriteBooks = books.filter((b) => favorites.includes(b.id))

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-dark-400 hover:text-gold-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">На главную</span>
        </Link>

        <div className="bg-dark-900/50 border border-dark-700/30 rounded-2xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-gold-500/10 to-gold-600/5 p-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 gold-gradient rounded-2xl flex items-center justify-center text-dark-950 text-2xl font-bold font-serif">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="font-serif text-2xl lg:text-3xl font-bold text-dark-100">
                  {user.name}
                </h1>
                <p className="text-dark-400 mt-1">Участник с {new Date(user.createdAt).toLocaleDateString("ru-RU")}</p>
              </div>
            </div>
          </div>

          <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Mail, label: "Email", value: user.email },
              { icon: Calendar, label: "Дата регистрации", value: new Date(user.createdAt).toLocaleDateString("ru-RU") },
              { icon: Heart, label: "Избранное", value: `${favoriteBooks.length} книг` },
              { icon: BookOpen, label: "Статус", value: "Активен" },
            ].map((item) => (
              <div key={item.label} className="bg-dark-800/50 rounded-xl p-4">
                <item.icon className="w-4 h-4 text-gold-400 mb-2" />
                <p className="text-dark-500 text-xs mb-1">{item.label}</p>
                <p className="text-dark-200 text-sm font-medium truncate">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab("profile")}
            className={`px-6 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === "profile"
                ? "gold-gradient text-dark-950"
                : "bg-dark-800/50 text-dark-400 hover:text-dark-200"
            }`}
          >
            <User className="w-4 h-4 inline mr-2" />
            Профиль
          </button>
          <button
            onClick={() => setActiveTab("favorites")}
            className={`px-6 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === "favorites"
                ? "gold-gradient text-dark-950"
                : "bg-dark-800/50 text-dark-400 hover:text-dark-200"
            }`}
          >
            <Heart className="w-4 h-4 inline mr-2" />
            Избранное
          </button>
          <button
            onClick={handleLogout}
            className="ml-auto px-6 py-3 rounded-xl text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
          >
            <LogOut className="w-4 h-4 inline mr-2" />
            Выйти
          </button>
        </div>

        {activeTab === "favorites" && (
          <div>
            {favoriteBooks.length === 0 ? (
              <div className="text-center py-16 bg-dark-900/50 border border-dark-700/30 rounded-2xl">
                <BookOpen className="w-16 h-16 text-dark-700 mx-auto mb-4" />
                <h3 className="font-serif text-xl text-dark-300 mb-2">Пока пусто</h3>
                <p className="text-dark-500 mb-6">Добавьте книги в избранное из каталога</p>
                <Link
                  href="/catalog"
                  className="inline-flex items-center gap-2 px-6 py-3 gold-gradient text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all"
                >
                  Перейти в каталог
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
                {favoriteBooks.map((book, index) => (
                  <BookCard key={book.id} book={book} index={index} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "profile" && (
          <div className="bg-dark-900/50 border border-dark-700/30 rounded-2xl p-8 text-center">
            <User className="w-16 h-16 text-dark-600 mx-auto mb-4" />
            <h3 className="font-serif text-xl text-dark-300 mb-2">Профиль пользователя</h3>
            <p className="text-dark-500">
              Добро пожаловать, {user.name}! Ваш аккаунт активен и готов к использованию.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
