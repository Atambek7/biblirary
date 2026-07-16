"use client"

import { useState } from "react"
import { Star, MessageCircle } from "lucide-react"
import { Review } from "@/types/review"

interface ReviewsListProps {
  bookId: string
  initialReviews?: Review[]
}

export default function ReviewsList({ bookId, initialReviews }: ReviewsListProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews || [])

  return (
    <div>
      {reviews.length === 0 ? (
        <div className="text-center py-8">
          <MessageCircle className="w-12 h-12 text-dark-700 mx-auto mb-3" />
          <p className="text-dark-400">Пока нет отзывов. Будьте первым!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-dark-900/50 border border-dark-700/30 rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 gold-gradient rounded-full flex items-center justify-center text-dark-950 text-sm font-bold">
                    {review.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-dark-200 text-sm font-medium">{review.userName}</p>
                    <p className="text-dark-500 text-xs">
                      {new Date(review.createdAt).toLocaleDateString("ru-RU")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= review.rating
                          ? "fill-gold-400 text-gold-400"
                          : "text-dark-600"
                      }`}
                    />
                  ))}
                </div>
              </div>
              {review.text && (
                <p className="text-dark-300 text-sm leading-relaxed">{review.text}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}