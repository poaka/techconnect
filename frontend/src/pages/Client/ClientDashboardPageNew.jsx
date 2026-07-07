import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import Tabs from '../../components/common/Tabs'
import Badge from '../../components/common/Badge'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import Alert from '../../components/common/Alert'
import { ListSkeleton } from '../../components/common/Skeleton'
import { LayoutDashboard, Calendar, Heart, Settings, LogOut, Menu, X, ChevronRight } from 'lucide-react'
import api from '../../services/api'

export default function ClientDashboardPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  
  const [activeTab, setActiveTab] = useState('requests')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [requests, setRequests] = useState([])
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user || user.role !== 'client') {
      navigate('/login')
      return
    }
    fetchData()
  }, [user, navigate])

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const [reqRes, favRes] = await Promise.all([
        api.get('/requests'),
        api.get('/favorites')
      ])
      setRequests(reqRes.data.data || [])
      setFavorites(favRes.data.data || [])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const statusColors = {
    'Pending': 'warning',
    'Accepted': 'info',
    'In Progress': 'primary',
    'Completed': 'success',
    'Cancelled': 'danger'
  }

  const tabsConfig = [
    {
      id: 'requests',
      label: 'My Requests',
      content: (
        <div className="space-y-4">
          {loading ? (
            <ListSkeleton />
          ) : requests.length > 0 ? (
            requests.map((request) => (
              <div key={request.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-semibold text-gray-900">{request.description}</h4>
                      <Badge variant={statusColors[request.status] || 'default'}>
                        {request.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      Technician: {request.technician?.user?.firstName} {request.technician?.user?.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate(`/requests/${request.id}`)}
                    className="text-primary-600 hover:text-primary-700 ml-4"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-center py-8">No requests yet. Start by searching for a technician!</p>
          )}
        </div>
      )
    },
    {
      id: 'favorites',
      label: 'Favorite Technicians',
      content: (
        <div className="space-y-4">
          {loading ? (
            <ListSkeleton />
          ) : favorites.length > 0 ? (
            favorites.map((favorite) => (
              <div key={favorite.technician.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={favorite.technician.avatarUrl || 'https://via.placeholder.com/48'}
                    alt={favorite.technician.user.firstName}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {favorite.technician.user.firstName} {favorite.technician.user.lastName}
                    </h4>
                    <p className="text-sm text-gray-600">{favorite.technician.category?.name}</p>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/technicians/${favorite.technician.id}`)}
                  className="btn-primary text-sm"
                >
                  View Profile
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-center py-8">No favorite technicians yet</p>
          )}
        </div>
      )
    }
  ]

  const sidebarItems = [
    { id: 'requests', label: 'My Requests', icon: Calendar },
    { id: 'favorites', label: 'Favorites', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings }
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
                    <p className="text-sm text-gray-600">Client</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                        activeTab === item.id
                          ? 'bg-primary-50 text-primary-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  ))}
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
