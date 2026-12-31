import { Star, StarHalf } from "lucide-react"

interface RatingStarsProps {
  Review_Count: number
  Star_Size?: number
}

export function RatingStars({ Review_Count, Star_Size = 18 }: RatingStarsProps) {
  const wholeStars = Math.floor(Review_Count) || 0
  const hasHalf = !Number.isInteger(Review_Count) && Review_Count - wholeStars >= 0.5
  const emptyStars = Math.max(0, 5 - wholeStars - (hasHalf ? 1 : 0))

  return (
    <div className="flex items-center gap-1 text-yellow-100">
      {Array.from({ length: wholeStars }).map((_, i) => (
        <Star key={`full-${i}`} size={Star_Size} className="fill-yellow-100 text-yellow-100" />
      ))}
      {hasHalf && (
        <StarHalf size={Star_Size} className="fill-yellow-100 text-yellow-100" />
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} size={Star_Size} className="text-richblack-500" />
      ))}
    </div>
  )
}
