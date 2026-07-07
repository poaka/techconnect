import { MapPin, Clock, MessageSquare, X, Star, ChevronRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const statusColors = {
  'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Accepted': 'bg-blue-100 text-blue-800 border-blue-200',
  'In Progress': 'bg-purple-100 text-purple-800 border-purple-200',
  'Completed': 'bg-green-100 text-green-800 border-green-200',
  'Cancelled': 'bg-red-100 text-red-800 border-red-200',
  'Awaiting Quotes': 'bg-orange-100 text-orange-800 border-orange-200'
}

const statusIcons = {
  'Pending': Clock,
  'Accepted': Clock,
  'In Progress': Clock,
  'Completed': Star,
  'Cancelled': X,
  'Awaiting Quotes': Clock
}

export default function RequestCard({ request }) {
  const StatusIcon = statusIcons[request.status] || Clock

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[request.status]}`}>
              <span className="flex items-center gap-1">
                <StatusIcon size={14} />
                {request.status}
              </span>
            </span>
            <span className="text-xs text-gray-500 font-mono">#{request.requestId}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{request.service}</h3>
          <p className="text-sm text-gray-600">{request.category}</p>
        </div>
        {request.estimatedPrice && (
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-1">Estimated</p>
            <p className="text-lg font-bold text-primary-600">{request.estimatedPrice}</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-4 mb-4 text-sm">
        <div className="flex items-center space-x-2 text-gray-600">
          <MapPin size={16} className="text-gray-400" />
          <span>{request.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <Clock size={16} className="text-gray-400" />
          <span>{request.createdAt}</span>
        </div>
      </div>

      {request.technician && (
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {request.technician.name?.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{request.technician.name}</p>
              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <span className="flex items-center text-yellow-500">
                  <Star size={12} fill="currentColor" />
                  {request.technician.rating}
                </span>
                <span>•</span>
                <span>{request.technician.jobs} jobs</span>
              </div>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Message">
              <MessageSquare size={18} />
            </button>
            <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors" title="Call">
              <Phone size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <Link
          to={`/requests/${request.id}`}
          className="flex-1 flex items-center justify-center space-x-2 btn-secondary text-sm"
        >
          <span>View Details</span>
          <ChevronRight size={16} />
        </Link>
        {request.status === 'Pending' && (
          <button className="flex-1 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium">
            Cancel Request
          </button>
        )}
        {request.status === 'Completed' && !request.reviewed && (
          <Link
            to={`/review/${request.id}`}
            className="flex-1 btn-primary text-center text-sm"
          >
            Leave Review
          </Link>
        )}
      </div>
    </div>
  )
}
