import { Star } from 'lucide-react'

export default function StarRating({ rating, count, showCount = true, interactive = false, onRate = null }) {
  const handleRate = (value) => {
    if (interactive && onRate) {
      onRate(value)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => handleRate(star)}
            disabled={!interactive}
            className={`${interactive ? 'cursor-pointer' : 'cursor-default'} transition-transform ${
              interactive && 'hover:scale-110'
            }`}
          >
            <Star
              size={20}
              className={`${
                star <= Math.floor(rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : star - rating < 1
                  ? 'fill-yellow-400 text-yellow-400 opacity-50'
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
      <div className="flex items-center space-x-1">
        <span className="font-semibold text-gray-900">{rating.toFixed(1)}</span>
        {showCount && <span className="text-sm text-gray-600">({count} reviews)</span>}
      </div>
    </div>
  )
}
