import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import NewRequestCard from '../../components/specific/NewRequestCard'
import ProfileCompletionCard from '../../components/specific/ProfileCompletionCard'
import EarningsCard from '../../components/specific/EarningsCard'
import IdentityVerificationCard from '../../components/specific/IdentityVerificationCard'
import { LayoutDashboard, Calendar, MessageSquare, CreditCard, Settings, User, LogOut, Menu, X, Bell, Edit } from 'lucide-react'
import { requestService } from '../../services/requestService'

export default function TechnicianDashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)
  const [technicianId, setTechnicianId] = useState('1') // TODO: Get from API
  const [newRequests, setNewRequests] = useState([])
  const [loadingRequests, setLoadingRequests] = useState(false)

  useEffect(() => {
    loadRequests()
  }, [])

  const loadRequests = async () => {
    setLoadingRequests(true)
    try {
      const response = await requestService.getMyRequests({ status: 'Pending' })
      setNewRequests(response.data || [])
    } catch (error) {
      console.error('Error loading requests:', error)
    } finally {
      setLoadingRequests(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleEditProfile = () => {
    navigate(`/technician/edit-profile/${technicianId}`)
  }

  const handleAcceptRequest = async (requestId) => {
    try {
      await requestService.updateRequestStatus(requestId, 'Accepted')
      setNewRequests(newRequests.filter(req => req.id !== requestId))
      // Reload requests to get updated list
      loadRequests()
    } catch (error) {
      console.error('Error accepting request:', error)
      alert('Failed to accept request')
    }
  }

  const handleDeclineRequest = async (requestId) => {
    try {
      await requestService.updateRequestStatus(requestId, 'Cancelled')
      setNewRequests(newRequests.filter(req => req.id !== requestId))
      // Reload requests to get updated list
      loadRequests()
    } catch (error) {
      console.error('Error declining request:', error)
      alert('Failed to decline request')
    }
  }

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.firstName}
            </h1>
            <p className="text-gray-600">Here is what's happening with your business today.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {user?.firstName} {user?.lastName}
                    </h3>
                    <p className="text-sm text-gray-600">Professional</p>
                  </div>
                </div>

                {/* Availability Toggle */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">Availability</span>
                    <button
                      onClick={() => setIsAvailable(!isAvailable)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        isAvailable ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          isAvailable ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    {isAvailable ? 'Available for new requests' : 'Not accepting requests'}
                  </p>
                </div>

                <nav className="space-y-2">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>

                <div className="border-t mt-6 pt-6">
                  <button
                    onClick={handleEditProfile}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors mb-2"
                  >
                    <Edit size={20} />
                    <span>Edit Profile</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden mb-4 flex items-center space-x-2 px-4 py-2 bg-white rounded-lg shadow-sm"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                <span>Menu</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Profile Completion */}
                <ProfileCompletionCard completion={85} />

                {/* Earnings Overview */}
                <EarningsCard earnings="145,000 FCFA" growth="+12%" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                {/* Identity Verification */}
                <div className="lg:col-span-2">
                  <IdentityVerificationCard />
                </div>

                {/* New Requests */}
                <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">New Requests</h3>
                    <div className="relative">
                      <Bell size={20} className="text-gray-600" />
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {newRequests.length}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {newRequests.length > 0 ? (
                      newRequests.map((request) => (
                        <NewRequestCard
                          key={request.id}
                          request={request}
                          onAccept={handleAcceptRequest}
                          onDecline={handleDeclineRequest}
                        />
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <p>No new requests</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
    </div>
  )
}
