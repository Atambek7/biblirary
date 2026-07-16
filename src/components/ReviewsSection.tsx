"use client"

import { useState, useEffect } from "react"
import { Review } from "@/types/review"
import ReviewForm from "@/components/ReviewForm"
import ReviewsList from "@/components/ReviewsList"
import { Star, MessageCircle } from "lucide-react"

interface ReviewsSectionProps {
  bookId: string
}

export default function ReviewsSection({ bookId }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/reviews?bookId=${bookId}`)
      .then((r) => r.json())
      .then((data) => setReviews(data.reviews || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [bookId])

  const handleReviewAdded = (review: Review) => {
    setReviews((prev) => [review, ...prev])
  }

  const avgRating = reviews.length > 0
    ? Math.round((reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length) * 10) / 10
    : 0

  return (
    <div className="mt-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif text-2xl lg:text-3xl font-bold text-dark-100 mb-2">
            Отзывы
          </h2>
          <div className="flex items-center gap-3">
            {reviews.length > 0 && (
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-gold-400 text-gold-400" />
                <span className="text-lg font-semibold text-dark-200">{avgRating}</span>
                <span className="text-dark-500 text-sm">
                  ({reviews.length} {reviews.length === 1 ? "отзыв" : reviews.length < 5 ? "отзыва" : "отзывов"})
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="skeleton rounded-xl h-24" />
              ))}
            </div>
          ) : (
            <ReviewsList bookId={bookId} initialReviews={reviews} />
          )}
        </div>

        <div>
          <ReviewForm bookId={bookId} onReviewAdded={handleReviewAdded} />
        </div>
      </div>
    </div>
  )
}