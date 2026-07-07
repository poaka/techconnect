import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Tabs from '../../components/common/Tabs'
import Modal from '../../components/common/Modal'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import Alert from '../../components/common/Alert'
import StarRating from '../../components/common/StarRating'
import Badge from '../../components/common/Badge'
import { TextSkeleton, ListSkeleton } from '../../components/common/Skeleton'
import { Heart, MapPin, Clock, Phone, Mail, CheckCircle } from 'lucide-react'
import api from '../../services/api'

export default function TechnicianProfilePage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [technician, setTechnician] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [requestData, setRequestData] = useState({
    description: '',
    preferredDate: '',
    location: ''
  })

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError('')
      try {
        const [techRes, reviewRes] = await Promise.all([
          api.get(`/technicians/${id}`),
          api.get(`/technicians/${id}/reviews`)
        ])
        setTechnician(techRes.data.data)
        setReviews(reviewRes.data.data || [])
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load technician profile')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  const handleFavoriteToggle = async () => {
    try {
      if (isFavorite) {
        await api.delete(`/favorites/${id}`)
      } else {
        await api.post(`/favorites/${id}`)
      }
      setIsFavorite(!isFavorite)
    } catch (err) {
      console.error('Failed to toggle favorite:', err)
    }
  }

  const handleRequestSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/requests', {
        technicianId: id,
        description: requestData.description,
        preferredDate: requestData.preferredDate,
        location: requestData.location
      })
      setShowRequestModal(false)
      alert('Request submitted successfully!')
      navigate('/dashboard')
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit request')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <div className="max-w-4xl mx-auto px-4 py-12">
            <TextSkeleton />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!technician) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <Alert
            type="error"
            title="Technician Not Found"
            message="The technician you're looking for doesn't exist."
          />
        </main>
        <Footer />
      </div>
    )
  }

  const tabs = [
    {
      id: 'about',
      label: 'About',
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">{technician.bio || 'No bio provided'}</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Experience</h4>
              <p className="text-gray-700">{technician.yearsExperience || 'Not specified'} years</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Service Area</h4>
              <p className="text-gray-700">{technician.city?.name}, {technician.city?.region?.name}</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'reviews',
      label: `Reviews (${reviews.length})`,
      content: (
        <div className="space-y-4">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review.id} className="border-t border-gray-200 pt-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {review.client?.firstName} {review.client?.lastName}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <StarRating rating={review.rating} count={0} showCount={false} />
                </div>
                <p className="mt-2 text-gray-700">{review.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No reviews yet</p>
          )}
        </div>
      )
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {error && (
            <div className="mb-6">
              <Alert type="error" message={error} onClose={() => setError('')} />
            </div>
          )}

          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <img
                  src={technician.avatarUrl || 'https://via.placeholder.com/200'}
                  alt={technician.user.firstName}
                  className="w-32 h-32 rounded-full object-cover border-4 border-primary-200"
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                      {technician.user.firstName} {technician.user.lastName}
                    </h1>
                    <p className="text-lg text-gray-600 mt-1">{technician.category?.name}</p>
                    {technician.user.isVerified && (
                      <div className="flex items-center mt-2 text-green-600">
                        <CheckCircle size={20} className="mr-1" />
                        <span className="font-medium">Verified Professional</span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={handleFavoriteToggle}
                    className={`p-3 rounded-full transition-colors ${
                      isFavorite
                        ? 'bg-red-100 text-red-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-600">Rating</p>
                    <StarRating rating={technician.avgRating || 0} count={technician.reviewCount || 0} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Completed Jobs</p>
                    <p className="text-2xl font-bold text-gray-900">{technician.completedJobs || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <Badge variant={technician.isAvailable ? 'success' : 'warning'}>
                      {technician.isAvailable ? 'Available' : 'Unavailable'}
                    </Badge>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-4 mt-6">
                  {technician.user.phone && (
                    <div className="flex items-center text-gray-700">
                      <Phone size={18} className="mr-2" />
                      <span>{technician.user.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center text-gray-700">
                    <MapPin size={18} className="mr-2" />
                    <span>{technician.city?.name}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => setShowRequestModal(true)}
                  disabled={!technician.isAvailable}
                  className="mt-6 btn-primary w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Request Service
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <Tabs tabs={tabs} activeTab="about" onTabChange={() => {}} />
          </div>
        </div>
      </main>

      {/* Request Modal */}
      <Modal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        title="Request Service"
        size="lg"
      >
        <form onSubmit={handleRequestSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Service Description *
            </label>
            <textarea
              value={requestData.description}
              onChange={(e) => setRequestData({ ...requestData, description: e.target.value })}
              required
              rows="4"
              className="input-field w-full"
              placeholder="Describe the service you need..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location *
            </label>
            <input
              type="text"
              value={requestData.location}
              onChange={(e) => setRequestData({ ...requestData, location: e.target.value })}
              required
              className="input-field w-full"
              placeholder="Where should the service be done?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preferred Date
            </label>
            <input
              type="date"
              value={requestData.preferredDate}
              onChange={(e) => setRequestData({ ...requestData, preferredDate: e.target.value })}
              className="input-field w-full"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => setShowRequestModal(false)}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="flex-1 btn-primary">
              Submit Request
            </button>
          </div>
        </form>
      </Modal>

      <Footer />
    </div>
  )
}
