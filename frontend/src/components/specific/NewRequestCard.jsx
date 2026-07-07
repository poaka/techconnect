import { Clock, Check, X, MapPin } from 'lucide-react'

export default function NewRequestCard({ request, onAccept, onDecline }) {
  // Handle both mock format and API format
  const category = request.category || (request.technicians?.categories?.name || 'General')
  const service = request.service || request.description
  const location = request.location || (request.clients?.users ? 
    `${request.clients.users.first_name} ${request.clients.users.last_name}` : 
    'Unknown location')
  const time = request.time || new Date(request.created_at).toLocaleString()

  const categoryColors = {
    'PLUMBING': 'bg-blue-100 text-blue-800',
    'ELECTRICAL': 'bg-yellow-100 text-yellow-800',
    'CARPENTRY': 'bg-orange-100 text-orange-800',
    'AC': 'bg-cyan-100 text-cyan-800',
    'General': 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <span className={`px-2 py-1 rounded text-xs font-medium ${categoryColors[category] || 'bg-gray-100 text-gray-800'}`}>
          {category}
        </span>
        <span className="text-xs text-gray-500 flex items-center space-x-1">
          <Clock size={12} />
          <span>{time}</span>
        </span>
      </div>

      <h4 className="font-semibold text-gray-900 mb-1">{service}</h4>
      <p className="text-sm text-gray-600 mb-3 flex items-center space-x-1">
        <MapPin size={14} />
        <span>{location}</span>
      </p>

      <div className="flex space-x-2">
        <button
          onClick={() => onAccept(request.id)}
          className="flex-1 bg-green-50 text-green-700 px-3 py-2 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium flex items-center justify-center space-x-1"
        >
          <Check size={16} />
          <span>Accept</span>
        </button>
        <button
          onClick={() => onDecline(request.id)}
          className="flex-1 bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium flex items-center justify-center space-x-1"
        >
          <X size={16} />
          <span>Decline</span>
        </button>
      </div>
    </div>
  )
}
