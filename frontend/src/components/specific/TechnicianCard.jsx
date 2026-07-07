import { Star, MapPin, CheckCircle, Clock, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { favoriteService } from '../../services/favoriteService'
import { useAuth } from '../../contexts/AuthContext'

export default function TechnicianCard({ technician }) {
  const { user, isAuthenticated } = useAuth()
  const [isFavorite, setIsFavorite] = useState(technician.isFavorite || false)
  const [loading, setLoading] = useState(false)

  const handleToggleFavorite = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      alert('Please login to add favorites')
      return
    }

    setLoading(true)
    try {
      if (isFavorite) {
        await favoriteService.removeFavorite(technician.id)
        setIsFavorite(false)
      } else {
        await favoriteService.addFavorite(technician.id)
        setIsFavorite(true)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
      alert('Failed to update favorites')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        {/* Profile Header */}
        <div className="flex items-start space-x-4 mb-4">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold text-gray-500">
              {technician.name?.split(' ').map(n => n[0]).join('') || 'TC'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {technician.name}
              </h3>
              {technician.verified && (
                <CheckCircle className="text-primary-600 flex-shrink-0" size={18} />
              )}
            </div>
            <p className="text-sm text-gray-600">{technician.profession}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`${
                  i < Math.floor(technician.rating || 0)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
                size={16}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {technician.rating} ({technician.reviewCount || 0})
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center space-x-1 text-sm text-gray-600 mb-2">
          <MapPin size={16} />
          <span>{technician.location}</span>
        </div>

        {/* Price Range */}
        {technician.priceRange && (
          <div className="text-sm text-gray-600 mb-3">
            <span className="font-medium">{technician.priceRange}</span>
          </div>
        )}

        {/* Availability Status */}
        <div className="flex items-center space-x-1 mb-4">
          <div className={`w-2 h-2 rounded-full ${technician.available ? 'bg-green-500' : 'bg-gray-400'}`} />
          <span className="text-sm text-gray-600">
            {technician.available ? 'Available Now' : 'Currently Offline'}
          </span>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            onClick={handleToggleFavorite}
            disabled={loading}
            className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              isFavorite
                ? 'bg-red-50 text-red-600 hover:bg-red-100'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Heart
              size={18}
              className={isFavorite ? 'fill-current' : ''}
            />
            <span className="hidden sm:inline">
              {isFavorite ? 'Saved' : 'Save'}
            </span>
          </button>
          <Link
            to={`/technicians/${technician.id}`}
            className="flex-1 btn-secondary text-center"
          >
            View Profile
          </Link>
          {technician.available ? (
            <Link
              to={`/request/${technician.id}`}
              className="flex-1 btn-primary text-center"
            >
              Book Now
            </Link>
          ) : (
            <button
              disabled
              className="flex-1 bg-gray-300 text-gray-500 px-6 py-2 rounded-lg cursor-not-allowed font-medium"
            >
              Offline
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
