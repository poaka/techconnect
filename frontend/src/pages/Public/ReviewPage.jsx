import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Star, ThumbsUp, ThumbsDown, MessageSquare } from 'lucide-react'

export default function ReviewPage() {
  const { requestId } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)

  const [formData, setFormData] = useState({
    comment: '',
    wouldRecommend: true,
    pros: '',
    cons: ''
  })

  const handleRatingClick = (value) => {
    setRating(value)
  }

  const handleRatingHover = (value) => {
    setHoverRating(value)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (rating === 0) {
      alert('Please select a rating')
      return
    }
    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      navigate('/dashboard')
    }, 1500)
  }

  return (
    <div className="bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <Link to="/dashboard" className="text-primary-600 hover:text-primary-700">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mt-4">Leave a Review</h1>
            <p className="text-gray-600 mt-2">Share your experience to help others</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
            {/* Rating */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Overall Rating *
              </label>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => handleRatingClick(value)}
                    onMouseEnter={() => handleRatingHover(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={40}
                      className={`${
                        value <= (hoverRating || rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-sm text-gray-600">
                {rating > 0 && (
                  <span className="font-medium">
                    {rating === 5 && 'Excellent!'}
                    {rating === 4 && 'Very Good'}
                    {rating === 3 && 'Good'}
                    {rating === 2 && 'Fair'}
                    {rating === 1 && 'Poor'}
                  </span>
                )}
              </p>
            </div>

            {/* Comment */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Review *
              </label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Tell us about your experience with this technician..."
                className="input-field"
              />
            </div>

            {/* Would Recommend */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Would you recommend this technician?
              </label>
              <div className="flex space-x-4">
                <label className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  formData.wouldRecommend ? 'border-green-500 bg-green-50' : 'border-gray-200'
                }`}>
                  <input
                    type="radio"
                    name="wouldRecommend"
                    value={true}
                    checked={formData.wouldRecommend === true}
                    onChange={() => setFormData({ ...formData, wouldRecommend: true })}
                    className="sr-only"
                  />
                  <ThumbsUp className={formData.wouldRecommend ? 'text-green-600' : 'text-gray-400'} size={24} />
                  <span className="font-medium">Yes, I would recommend</span>
                </label>
                <label className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  formData.wouldRecommend === false ? 'border-red-500 bg-red-50' : 'border-gray-200'
                }`}>
                  <input
                    type="radio"
                    name="wouldRecommend"
                    value={false}
                    checked={formData.wouldRecommend === false}
                    onChange={() => setFormData({ ...formData, wouldRecommend: false })}
                    className="sr-only"
                  />
                  <ThumbsDown className={formData.wouldRecommend === false ? 'text-red-600' : 'text-gray-400'} size={24} />
                  <span className="font-medium">No, I wouldn't recommend</span>
                </label>
              </div>
            </div>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What did you like?
                </label>
                <textarea
                  name="pros"
                  value={formData.pros}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Professionalism, punctuality, quality..."
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What could be improved?
                </label>
                <textarea
                  name="cons"
                  value={formData.cons}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Areas for improvement..."
                  className="input-field"
                />
              </div>
            </div>

            {/* Review Guidelines */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-blue-900 mb-2 flex items-center space-x-2">
                <MessageSquare size={18} />
                <span>Review Guidelines</span>
              </h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Be honest and specific about your experience</li>
                <li>• Focus on the service provided, not personal matters</li>
                <li>• Avoid offensive language or personal attacks</li>
                <li>• Your review will be visible to other users</li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Submit Review'}
              </button>
              <Link
                to="/dashboard"
                className="btn-secondary text-center px-8"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
    </div>
  )
}
