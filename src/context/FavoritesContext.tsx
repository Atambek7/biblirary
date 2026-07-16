"use client"

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react"
import { useAuth } from "./AuthContext"
import { useToast } from "./ToastContext"

interface FavoritesContextType {
  favorites: string[]
  toggleFavorite: (bookId: string) => void
  isFavorite: (bookId: string) => boolean
  loading: boolean
}

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
  loading: true,
})

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)
  const { user } = useAuth()
  const { showToast } = useToast()

  useEffect(() => {
    async function loadFavorites() {
      if (user) {
        try {
          const res = await fetch("/api/favorites")
          const data = await res.json()
          setFavorites(data.favorites || [])
        } catch {
          const stored = localStorage.getItem("bibliotheca-favorites")
          if (stored) setFavorites(JSON.parse(stored))
        }
      } else {
        try {
          const stored = localStorage.getItem("bibliotheca-favorites")
          if (stored) setFavorites(JSON.parse(stored))
        } catch {}
      }
      setLoaded(true)
    }
    loadFavorites()
  }, [user])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("bibliotheca-favorites", JSON.stringify(favorites))
      if (user) {
        fetch("/api/favorites", { method: "GET" }).catch(() => {})
      }
    }
  }, [favorites, loaded, user])

  const toggleFavorite = useCallback(async (bookId: string) => {
    const isFav = favorites.includes(bookId)
    setFavorites((prev) => {
      return isFav ? prev.filter((id) => id !== bookId) : [...prev, bookId]
    })
    showToast(isFav ? "Удалено из избранного" : "Добавлено в избранное", isFav ? "info" : "success")

    if (user) {
      try {
        if (isFav) {
          await fetch("/api/favorites/remove", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ bookId }),
          })
        } else {
          await fetch("/api/favorites/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ bookId }),
          })
        }
      } catch {}
    }
  }, [user, favorites, showToast])

  const isFavorite = useCallback((bookId: string) => favorites.includes(bookId), [favorites])

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite, loading: !loaded }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}