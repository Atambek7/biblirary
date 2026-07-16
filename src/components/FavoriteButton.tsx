"use client"

import { Heart, BookOpen, CheckCircle, Clock } from "lucide-react"
import { useFavorites } from "@/context/FavoritesContext"
import { useReadingStatus } from "@/context/ReadingStatusContext"

interface FavoriteButtonProps {
  bookId: string
  size?: "sm" | "md" | "lg"
}

const readingStatuses = [
  { value: "want_to_read" as const, label: "Хочу прочитать", icon: Clock },
  { value: "reading" as const, label: "Читаю", icon: BookOpen },
  { value: "read" as const, label: "Прочитано", icon: CheckCircle },
]

export default function FavoriteButton({ bookId }: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const { setStatus, getStatus } = useReadingStatus()
  const favorite = isFavorite(bookId)
  const currentStatus = getStatus(bookId)

  const handleStatusClick = (statusValue: typeof readingStatuses[number]["value"]) => {
    if (currentStatus === statusValue) {
      setStatus(bookId, null)
    } else {
      setStatus(bookId, statusValue)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">
      <button
        onClick={() => toggleFavorite(bookId)}
        className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-semibold rounded-xl transition-all ${
          favorite
            ? "gold-gradient text-dark-950 hover:opacity-90"
            : "bg-dark-800 border border-dark-600 text-dark-200 hover:border-gold-500/50 hover:text-gold-400"
        }`}
      >
        <Heart className={`w-5 h-5 ${favorite ? "fill-dark-950" : ""}`} />
        {favorite ? "В избранном" : "В избранное"}
      </button>

      <div className="flex gap-2">
        {readingStatuses.map(({ value, label, icon: Icon }) => {
          const isActive = currentStatus === value
          return (
            <button
              key={value}
              onClick={() => handleStatusClick(value)}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "gold-gradient text-dark-950"
                  : "bg-dark-800 border border-dark-600 text-dark-400 hover:border-gold-500/50 hover:text-gold-400"
              }`}
              title={label}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}