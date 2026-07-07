import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Tabs from '../../components/common/Tabs'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import Alert from '../../components/common/Alert'
import StarRating from '../../components/common/StarRating'
import { ListSkeleton } from '../../components/common/Skeleton'
import { LayoutDashboard, TrendingUp, Briefcase, MessageSquare, Settings, LogOut, ToggleRight } from 'lucide-react'
import api from '../../services/api'

export default function TechnicianDashboardPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({
    profileViews: 0,
    completedJobs: 0,
    pendingRequests: 0,
    avgRating: 0
  })
  const [requests, setRequests] = useState([])
  const [isAvailable, setIsAvailable] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user || user.role !== 'technician') {
      navigate('/login')
      return
    }
    fetchData()
  }, [user, navigate])

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const [statsRes, reqRes] = await Promise.all([
        api.get('/technicians/me/stats'),
        api.get('/requests')
      ])
      setStats(statsRes.data.data)
      setRequests(reqRes.data.data || [])
      setIsAvailable(statsRes.data.data.isAvailable !== false)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const handleAvailabilityToggle = async () => {
    try {
      await api.patch('/technicians/me/availability', {
        isAvailable: !isAvailable
      })
      setIsAvailable(!isAvailable)
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update availability')
    }
  }

  const handleRequestAction = async (requestId, action) => {
    try {
      await api.patch(`/requests/${requestId}/${action}`)
      fetchData()
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update request')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const pendingRequests = requests.filter(r => r.status === 'Pending')
  const acceptedRequests = requests.filter(r => r.status === 'Accepted' || r.status === 'In Progress')
  const completedRequests = requests.filter(r => r.status === 'Completed')

  const tabsConfig = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <p className="text-sm text-blue-600 mb-1">Profile Views</p>
              <p className="text-2xl font-bold text-blue-900">{stats.profileViews || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
              <p className="text-sm text-green-600 mb-1">Completed Jobs</p>
              <p className="text-2xl font-bold text-green-900">{stats.completedJobs || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-4">
              <p className="text-sm text-yellow-600 mb-1">Pending Requests</p>
              <p className="text-2xl font-bold text-yellow-900">{stats.pendingRequests || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
              <p className="text-sm text-purple-600 mb-1">Average Rating</p>
              <p className="text-2xl font-bold text-purple-900">{(stats.avgRating || 0).toFixed(1)}</p>
            </div>
          </div>

          {/* Availability Toggle */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-gray-900">Current Status</h4>
              <p className="text-sm text-gray-600">
                You are currently {isAvailable ? 'available' : 'unavailable'} for new requests
              </p>
            </div>
            <button
              onClick={handleAvailabilityToggle}
              className={`p-3 rounded-lg transition-colors ${
                isAvailable
                  ? 'bg-green-100 text-green-600'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              <ToggleRight size={24} />
            </button>
          </div>
        </div>
      )
    },
    {
      id: 'requests',
      label: 'Requests',
      content: (
        <div className="space-y-4">
          <div className="space-y-2 mb-6">
            <h4 className="font-semibold text-gray-900">
              Pending Requests ({pendingRequests.length})
            </h4>
            {loading ? (
              <ListSkeleton />
            ) : pendingRequests.length > 0 ? (
              pendingRequests.map((request) => (
                <div key={request.id} className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h5 className="font-semibold text-gray-900">{request.description}</h5>
                      <p className="text-sm text-gray-600">
                        From: {request.client?.user?.firstName} {request.client?.user?.lastName}
                      </p>
                      <p className="text-sm text-gray-600">
                        Location: {request.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRequestAction(request.id, 'accept')}
                      className="flex-1 btn-success text-sm"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleRequestAction(request.id, 'reject')}
                      className="flex-1 btn-danger text-sm"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No pending requests</p>
            )}
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900">
              Active Requests ({acceptedRequests.length})
            </h4>
            {acceptedRequests.length > 0 ? (
              acceptedRequests.map((request) => (
                <div key={request.id} className="border border-blue-200 bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h5 className="font-semibold text-gray-900">{request.description}</h5>
                      <p className="text-sm text-gray-600">
                        {request.client?.user?.firstName} {request.client?.user?.lastName}
                      </p>
                      <Badge variant="accepted" className="mt-2">
                        {request.status}
                      </Badge>
                    </div>
                    {request.status === 'Accepted' && (
                      <button
                        onClick={() => handleRequestAction(request.id, 'complete')}
                        className="btn-success text-sm"
                      >
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-600">No active requests</p>
            )}
          </div>
        </div>
      )
    },
    {
      id: 'history',
      label: 'Completed Jobs',
      content: (
        <div className="space-y-4">
          {loading ? (
            <ListSkeleton />
          ) : completedRequests.length > 0 ? (
            completedRequests.map((request) => (
              <div key={request.id} className="border border-green-200 bg-green-50 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="font-semibold text-gray-900">{request.description}</h5>
                    <p className="text-sm text-gray-600">
                      {request.client?.user?.firstName} {request.client?.user?.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      Completed: {new Date(request.completedAt).toLocaleDateString()}
                    </p>
                    {request.review && (
                      <div className="mt-2">
                        <StarRating rating={request.review.rating} count={0} showCount={false} />
                        <p className="text-sm text-gray-700 mt-1">{request.review.comment}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No completed jobs yet</p>
          )}
        </div>
      )
    }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <Alert type="error" message={error} onClose={() => setError('')} />
          )}

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="font-semibold text-primary-600">
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {user?.firstName} {user?.lastName}
                    </h3>
                    <p className="text-sm text-gray-600">Technician</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                      activeTab === 'overview'
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <LayoutDashboard size={20} />
                    <span>Overview</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('requests')}
                    className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                      activeTab === 'requests'
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Briefcase size={20} />
                    <span>Requests</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                      activeTab === 'history'
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <TrendingUp size={20} />
                    <span>History</span>
                  </button>
                </nav>

                <button
                  onClick={handleLogout}
                  className="w-full mt-6 flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              <div className="bg-white rounded-lg shadow-md p-6">
                <Tabs
                  tabs={tabsConfig}
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
