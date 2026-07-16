"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { Menu, X, BookOpen, Heart, Search, User, LogOut } from "lucide-react"
import { useFavorites } from "@/context/FavoritesContext"
import { useAuth } from "@/context/AuthContext"
import { books } from "@/data/books"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { favorites } = useFavorites()
  const { user, logout } = useAuth()
  const searchRef = useRef<HTMLDivElement>(null)
  const userMenuRef = useRef<HTMLDivElement>(null)

  const searchResults = searchQuery.length >= 2
    ? books.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : []

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen(true)
      }
      if (e.key === "Escape") {
        setSearchOpen(false)
        setUserMenuOpen(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleLogout = async () => {
    await logout()
    setUserMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-dark-950/80 backdrop-blur-xl border-b border-dark-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 text-dark-950" />
            </div>
            <span className="font-serif text-xl lg:text-2xl font-bold gold-text-gradient">
              Bibliotheca
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-dark-300 hover:text-gold-400 transition-colors text-sm tracking-wide uppercase">
              Главная
            </Link>
            <Link href="/catalog" className="text-dark-300 hover:text-gold-400 transition-colors text-sm tracking-wide uppercase">
              Каталог
            </Link>
            <Link href="/favorites" className="text-dark-300 hover:text-gold-400 transition-colors text-sm tracking-wide uppercase relative">
              Избранное
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-6 w-5 h-5 gold-gradient rounded-full flex items-center justify-center text-dark-950 text-xs font-bold">
                  {favorites.length}
                </span>
              )}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <div ref={searchRef} className="relative hidden sm:block">
              <button
                onClick={() => {
                  setSearchOpen(!searchOpen)
                  if (!searchOpen) {
                    setTimeout(() => document.getElementById("header-search")?.focus(), 100)
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 bg-dark-800/50 border border-dark-700/50 rounded-lg text-sm text-dark-400 hover:border-gold-500/30 hover:text-dark-300 transition-all min-w-[200px]"
              >
                <Search className="w-4 h-4" />
                <span>Поиск...</span>
                <kbd className="ml-auto text-xs text-dark-600 bg-dark-700 px-1.5 py-0.5 rounded">⌘K</kbd>
              </button>

              {searchOpen && (
                <div className="absolute top-full mt-2 w-80 bg-dark-900 border border-dark-700/50 rounded-xl shadow-2xl shadow-dark-950/50 overflow-hidden fade-in">
                  <div className="p-3 border-b border-dark-700/50">
                    <input
                      id="header-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Название или автор..."
                      className="w-full bg-dark-800 border border-dark-600 rounded-lg px-4 py-2.5 text-sm text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors"
                      autoFocus
                    />
                  </div>

                  {searchQuery.length >= 2 && (
                    <div className="max-h-72 overflow-y-auto">
                      {searchResults.length === 0 ? (
                        <div className="px-4 py-6 text-center text-dark-500 text-sm">
                          Ничего не найдено
                        </div>
                      ) : (
                        searchResults.map((book) => (
                          <Link
                            key={book.id}
                            href={`/book/${book.id}`}
                            onClick={() => {
                              setSearchOpen(false)
                              setSearchQuery("")
                            }}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-dark-800/50 transition-colors"
                          >
<div className="relative w-10 h-14 rounded overflow-hidden bg-dark-800 flex items-center justify-center flex-shrink-0">
                               {book.cover ? (
                                 <Image
                                   src={book.cover}
                                   alt={book.title}
                                   fill
                                   className="object-cover"
                                   sizes="40px"
                                 />
                               ) : (
                                <div className="flex items-center justify-center w-full h-full text-xs text-gold-400 bg-dark-800 font-serif font-semibold" style={{letterSpacing: '0.5px'}}>
                                  {book.title.split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase()}
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-dark-200 text-sm font-medium truncate">{book.title}</p>
                              <p className="text-dark-500 text-xs">{book.author}</p>
                            </div>
                          </Link>
                        ))
                      )}
                    </div>
                  )}

                  {searchQuery.length < 2 && (
                    <div className="px-4 py-6 text-center text-dark-600 text-xs">
                      Введите минимум 2 символа
                    </div>
                  )}
                </div>
              )}
            </div>

            <Link href="/favorites" className="hidden md:flex items-center gap-2 text-dark-300 hover:text-gold-400 transition-colors">
              <Heart className="w-5 h-5" />
              <span className="text-sm">{favorites.length}</span>
            </Link>

            {user ? (
              <div ref={userMenuRef} className="relative hidden sm:block">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 bg-dark-800/50 border border-dark-700/50 rounded-lg hover:border-gold-500/30 transition-all"
                >
                  <div className="w-7 h-7 gold-gradient rounded-full flex items-center justify-center text-dark-950 text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-dark-200 text-sm max-w-24 truncate">{user.name.split(" ")[0]}</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-dark-900 border border-dark-700/50 rounded-xl shadow-2xl shadow-dark-950/50 overflow-hidden fade-in">
                    <Link
                      href="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-dark-800/50 transition-colors"
                    >
                      <User className="w-4 h-4 text-dark-400" />
                      <span className="text-dark-200 text-sm">Профиль</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-3 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4 text-red-400" />
                      <span className="text-red-400 text-sm">Выйти</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 gold-gradient text-dark-950 font-semibold rounded-lg hover:opacity-90 transition-all text-sm"
              >
                Войти
              </Link>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-dark-200 hover:text-gold-400 transition-colors"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-dark-700/50 bg-dark-950/95 backdrop-blur-xl slide-in-left">
          <div className="px-6 py-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск книг..."
                className="w-full bg-dark-800 border border-dark-600 rounded-lg pl-10 pr-4 py-2.5 text-sm text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors"
              />
            </div>

            {searchQuery.length >= 2 && searchResults.length > 0 && (
              <div className="mb-4 space-y-1">
                {searchResults.map((book) => (
                  <Link
                    key={book.id}
                    href={`/book/${book.id}`}
                    onClick={() => {
                      setMenuOpen(false)
                      setSearchQuery("")
                    }}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-dark-800/50 transition-colors"
                  >
<div className="relative w-8 h-11 rounded overflow-hidden bg-dark-800 flex items-center justify-center flex-shrink-0">
                       {book.cover ? (
                         <Image
                           src={book.cover}
                           alt={book.title}
                           fill
                           className="object-cover"
                           sizes="32px"
                         />
                       ) : (
                        <div className="flex items-center justify-center w-full h-full text-[7px] text-gold-400 bg-dark-800 font-serif font-semibold" style={{letterSpacing: '0.3px'}}>
                          {book.title.split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-dark-200 text-sm font-medium truncate">{book.title}</p>
                      <p className="text-dark-500 text-xs">{book.author}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <nav className="flex flex-col px-6 pb-4 gap-2">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-dark-200 hover:text-gold-400 transition-colors text-lg py-2"
            >
              Главная
            </Link>
            <Link
              href="/catalog"
              onClick={() => setMenuOpen(false)}
              className="text-dark-200 hover:text-gold-400 transition-colors text-lg py-2"
            >
              Каталог
            </Link>
            <Link
              href="/favorites"
              onClick={() => setMenuOpen(false)}
              className="text-dark-200 hover:text-gold-400 transition-colors text-lg py-2 flex items-center gap-2"
            >
              Избранное
              {favorites.length > 0 && (
                <span className="w-6 h-6 gold-gradient rounded-full flex items-center justify-center text-dark-950 text-xs font-bold">
                  {favorites.length}
                </span>
              )}
            </Link>
            {user ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="text-dark-200 hover:text-gold-400 transition-colors text-lg py-2 flex items-center gap-2"
                >
                  <User className="w-5 h-5" />
                  {user.name}
                </Link>
                <button
                  onClick={() => {
                    handleLogout()
                    setMenuOpen(false)
                  }}
                  className="text-red-400 hover:text-red-300 transition-colors text-lg py-2 flex items-center gap-2 text-left"
                >
                  <LogOut className="w-5 h-5" />
                  Выйти
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="text-gold-400 hover:text-gold-300 transition-colors text-lg py-2 flex items-center gap-2"
              >
                Войти
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
