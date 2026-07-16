"use client"

import { useState } from "react"
import { Star, Send } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { Review } from "@/types/review"

interface ReviewFormProps {
  bookId: string
  onReviewAdded: (review: Review) => void
}

export default function ReviewForm({ bookId, onReviewAdded }: ReviewFormProps) {
  const { user } = useAuth()
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  if (!user) {
    return (
      <div className="bg-dark-900/50 border border-dark-700/30 rounded-xl p-6 text-center">
        <p className="text-dark-400 mb-3">Чтобы оставить отзыв, необходимо войти в аккаунт</p>
        <a
          href="/login"
          className="inline-flex items-center gap-2 px-6 py-2.5 gold-gradient text-dark-950 font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm"
        >
          Войти
        </a>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) {
      setError("Поставьте рейтинг")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId, rating, text }),
      })

      const data = await res.json()

      if (res.ok) {
        onReviewAdded(data.review)
        setRating(0)
        setText("")
      } else {
        setError(data.error || "Ошибка при отправке отзыва")
      }
    } catch {
      setError("Ошибка при отправке отзыва")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-dark-900/50 border border-dark-700/30 rounded-xl p-6">
      <h3 className="font-serif text-lg font-semibold text-dark-100 mb-4">Оставить отзыв</h3>

      <div className="mb-4">
        <label className="block text-dark-300 text-sm mb-2">Рейтинг</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-1 transition-colors"
            >
              <Star
                className={`w-7 h-7 transition-colors ${
                  star <= (hoverRating || rating)
                    ? "fill-gold-400 text-gold-400"
                    : "text-dark-600 hover:text-gold-400/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-dark-300 text-sm mb-2">Комментарий (необязательно)</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Поделитесь впечатлениями о книге..."
          rows={3}
          className="w-full bg-dark-800 border border-dark-600 rounded-xl px-4 py-3 text-dark-200 placeholder-dark-500 focus:outline-none focus:border-gold-500/50 transition-colors resize-none"
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm mb-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading || rating === 0}
        className="flex items-center gap-2 px-6 py-2.5 gold-gradient text-dark-950 font-semibold rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
      >
        <Send className="w-4 h-4" />
        {loading ? "Отправка..." : "Отправить"}
      </button>
    </form>
  )
}