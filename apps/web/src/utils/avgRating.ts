export function getAvgRating(ratingArr?: { rating?: number }[]): number {
  if (!ratingArr || ratingArr.length === 0) return 0
  const totalReviewCount = ratingArr.reduce(
    (acc, curr) => acc + (curr.rating ?? 0),
    0
  )
  const multiplier = Math.pow(10, 1)
  return Math.round((totalReviewCount / ratingArr.length) * multiplier) / multiplier
}
