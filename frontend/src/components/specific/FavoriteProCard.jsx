import { Heart, Star, ChevronRight, MapPin, Briefcase } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FavoriteProCard({ pro, onRemove }) {
  // Handle both old mock format and new API format
  const technicianId = pro.technician_id || pro.id
  const technicianName = pro.technicians?.users 
    ? `${pro.technicians.users.first_name} ${pro.technicians.users.last_name}`
    : pro.name
  const specialization = pro.technicians?.categories?.name || pro.specialization
  const rating = pro.technicians?.avg_rating || pro.rating
  const location = pro.technicians?.cities?.name || pro.location

  const handleRemove = (e) => {
    e.preventDefault()
    if (onRemove) {
      onRemove(technicianId)
    }
  }

  return (
    <Link to={`/technicians/${technicianId}`} className="block">
      <div className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 transition-all cursor-pointer">
        <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
          {technicianName?.split(' ').map(n => n[0]).join('')}
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 truncate">{technicianName}</h4>
          <p className="text-sm text-gray-600 flex items-center gap-1">
            <Briefcase size={14} className="text-gray-400" />
            {specialization}
          </p>
          <div className="flex items-center space-x-3 mt-2">
            <span className="flex items-center text-yellow-500 text-sm font-medium">
              <Star size={14} fill="currentColor" />
              <span className="ml-1">{rating}</span>
            </span>
            {location && (
              <span className="flex items-center text-gray-500 text-sm">
                <MapPin size={14} className="mr-1" />
                {location}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button 
            onClick={handleRemove}
            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Remove from favorites"
          >
            <Heart size={20} className="fill-current" />
          </button>
          <ChevronRight size={20} className="text-gray-400" />
        </div>
      </div>
    </Link>
  )
}
