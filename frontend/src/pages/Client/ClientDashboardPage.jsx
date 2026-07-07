import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import RequestCard from '../../components/specific/RequestCard'
import FavoriteProCard from '../../components/specific/FavoriteProCard'
import { LayoutDashboard, Calendar, Heart, Settings, User, LogOut, Menu, X, Bell, MapPin, Phone, Mail, Edit, CheckCircle, Clock, AlertCircle, Star } from 'lucide-react'
import { favoriteService } from '../../services/favoriteService'
import { userService } from '../../services/userService'

export default function ClientDashboardPage() {
  const { user, logout, setUser } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showProfileEdit, setShowProfileEdit] = useState(false)
  const [favoritePros, setFavoritePros] = useState([])
  const [loadingFavorites, setLoadingFavorites] = useState(false)
  const [profileForm, setProfileForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  })
  const [savingProfile, setSavingProfile] = useState(false)
  const [profileError, setProfileError] = useState('')

  useEffect(() => {
    loadFavorites()
    // Initialize profile form with user data
    if (user) {
      setProfileForm({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || ''
      })
    }
  }, [user])

  const loadFavorites = async () => {
    setLoadingFavorites(true)
    try {
      const response = await favoriteService.getFavorites()
      setFavoritePros(response.data || [])
    } catch (error) {
      console.error('Error loading favorites:', error)
    } finally {
      setLoadingFavorites(false)
    }
  }

  const handleRemoveFavorite = async (technicianId) => {
    try {
      await favoriteService.removeFavorite(technicianId)
      setFavoritePros(favoritePros.filter(fav => fav.technician_id !== technicianId))
    } catch (error) {
      console.error('Error removing favorite:', error)
      alert('Failed to remove favorite')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    setSavingProfile(true)
    setProfileError('')

    try {
      await userService.updateProfile(user.id, {
        first_name: profileForm.firstName,
        last_name: profileForm.lastName,
        email: profileForm.email,
        phone: profileForm.phone,
        address: profileForm.address
      })

      // Update user context
      setUser({
        ...user,
        firstName: profileForm.firstName,
        lastName: profileForm.lastName,
        email: profileForm.email,
        phone: profileForm.phone,
        address: profileForm.address
      })

      setShowProfileEdit(false)
    } catch (error) {
      console.error('Error updating profile:', error)
      setProfileError('Failed to update profile. Please try again.')
    } finally {
      setSavingProfile(false)
    }
  }

  const handleProfileInputChange = (e) => {
    setProfileForm({
      ...profileForm,
      [e.target.name]: e.target.value
    })
  }

  // Mock data - will be replaced with API calls
  const requests = [
    {
      id: 1,
      requestId: 8492,
      service: 'Emergency Pipe Repair',
      category: 'Plumbing',
      location: 'Bonamoussadi, Douala',
      status: 'In Progress',
      createdAt: '2 hours ago',
      estimatedPrice: 'FCFA 25,000',
      technician: {
        name: 'Jean-Paul T.',
        rating: 4.9,
        jobs: 124
      },
      reviewed: false
    },
    {
      id: 2,
      requestId: 8501,
      service: 'Panel Upgrade Assessment',
      category: 'Electrical',
      location: 'Akwa, Douala',
      status: 'Awaiting Quotes',
      createdAt: '5 hours ago',
      estimatedPrice: null,
      technician: null,
      reviewed: false
    }
  ]

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'requests', label: 'My Requests', icon: Calendar },
    { id: 'favorites', label: 'Favorite Pros', icon: Heart },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const notifications = [
    { id: 1, type: 'request', message: 'Jean-Paul T. accepted your request', time: '2 hours ago', read: false },
    { id: 2, type: 'review', message: 'Leave a review for your completed service', time: '1 day ago', read: false },
    { id: 3, type: 'system', message: 'Your profile is now verified', time: '3 days ago', read: true }
  ]

  const profileData = {
    firstName: user?.firstName || 'John',
    lastName: user?.lastName || 'Doe',
    email: user?.email || 'john@example.com',
    phone: '+237 123 456 789',
    location: 'Douala, Cameroon',
    avatar: null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className={`lg:w-64 flex-shrink-0 ${mobileMenuOpen ? 'fixed inset-0 z-50 bg-white p-6' : 'hidden lg:block'}`}>
              <div className="bg-white rounded-lg shadow-md p-6 lg:shadow-none lg:p-0">
                {mobileMenuOpen && (
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="absolute top-4 right-4 lg:hidden"
                  >
                    <X size={24} />
                  </button>
                )}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="text-primary-600" size={24} />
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
                      onClick={() => {
                        setActiveTab(item.id)
                        setMobileMenuOpen(false)
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === item.id
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </nav>

                <div className="border-t mt-6 pt-6">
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

              {/* Dashboard Overview */}
              {activeTab === 'dashboard' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Welcome back, {user?.firstName}!
                  </h2>
                  
                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg shadow-md p-6 text-white">
                      <div className="flex items-center justify-between mb-4">
                        <Calendar size={32} />
                        <span className="text-2xl font-bold">{requests.length}</span>
                      </div>
                      <p className="text-primary-100">Active Requests</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
                      <div className="flex items-center justify-between mb-4">
                        <CheckCircle size={32} />
                        <span className="text-2xl font-bold">12</span>
                      </div>
                      <p className="text-green-100">Completed Services</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
                      <div className="flex items-center justify-between mb-4">
                        <Heart size={32} />
                        <span className="text-2xl font-bold">{favoritePros.length}</span>
                      </div>
                      <p className="text-purple-100">Favorite Pros</p>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                      <Link to="/requests" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        View All →
                      </Link>
                    </div>
                    <div className="space-y-4">
                      {requests.slice(0, 3).map((request) => (
                        <RequestCard key={request.id} request={request} />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* My Requests */}
              {activeTab === 'requests' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      My Service Requests
                    </h2>
                    <Link to="/search" className="btn-primary text-sm">
                      + New Request
                    </Link>
                  </div>
                  
                  {requests.length > 0 ? (
                    <div className="space-y-4">
                      {requests.map((request) => (
                        <RequestCard key={request.id} request={request} />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-lg shadow-md p-12 text-center">
                      <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No active requests
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Start by searching for technicians and booking a service
                      </p>
                      <Link to="/search" className="btn-primary">
                        Find Technicians
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* Favorite Pros */}
              {activeTab === 'favorites' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Favorite Pros
                  </h2>
                  
                  {favoritePros.length > 0 ? (
                    <div className="space-y-3">
                      {favoritePros.map((pro) => (
                        <FavoriteProCard key={pro.id || pro.technician_id} pro={pro} onRemove={handleRemoveFavorite} />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-lg shadow-md p-12 text-center">
                      <Heart size={48} className="mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No favorite pros yet
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Save technicians you like to easily find them later
                      </p>
                      <Link to="/search" className="btn-primary">
                        Browse Technicians
                      </Link>
                    </div>
                  )}

                  <div className="mt-6 text-center">
                    <Link to="/search" className="text-primary-600 hover:text-primary-700 font-medium">
                      Find more professionals →
                    </Link>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Notifications
                  </h2>
                  
                  {notifications.length > 0 ? (
                    <div className="bg-white rounded-lg shadow-md">
                      {notifications.map((notification) => {
                        const icon = notification.type === 'request' ? CheckCircle :
                                     notification.type === 'review' ? Star : Bell
                        const bgColor = notification.type === 'request' ? 'bg-green-50' :
                                      notification.type === 'review' ? 'bg-yellow-50' : 'bg-blue-50'
                        const textColor = notification.type === 'request' ? 'text-green-600' :
                                        notification.type === 'review' ? 'text-yellow-600' : 'text-blue-600'
                        
                        return (
                          <div
                            key={notification.id}
                            className={`flex items-start space-x-4 p-4 border-b last:border-b-0 ${!notification.read ? 'bg-primary-50' : ''}`}
                          >
                            <div className={`p-2 rounded-lg ${bgColor}`}>
                              <icon className={textColor} size={20} />
                            </div>
                            <div className="flex-1">
                              <p className="text-gray-900">{notification.message}</p>
                              <p className="text-sm text-gray-500 mt-1">{notification.time}</p>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="bg-white rounded-lg shadow-md p-12 text-center">
                      <Bell size={48} className="mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No notifications
                      </h3>
                      <p className="text-gray-600">
                        You're all caught up!
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Profile */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    My Profile
                  </h2>
                  
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-8">
                      <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="text-primary-600" size={48} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {profileData.firstName} {profileData.lastName}
                        </h3>
                        <p className="text-gray-600">Client</p>
                      </div>
                      <button
                        onClick={() => setShowProfileEdit(!showProfileEdit)}
                        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Edit size={18} />
                        <span>Edit Profile</span>
                      </button>
                    </div>

                    {showProfileEdit ? (
                      <form onSubmit={handleProfileUpdate} className="space-y-4">
                        {profileError && (
                          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                            {profileError}
                          </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                            <input
                              type="text"
                              name="firstName"
                              value={profileForm.firstName}
                              onChange={handleProfileInputChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                            <input
                              type="text"
                              name="lastName"
                              value={profileForm.lastName}
                              onChange={handleProfileInputChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                          <input
                            type="email"
                            name="email"
                            value={profileForm.email}
                            onChange={handleProfileInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                          <input
                            type="tel"
                            name="phone"
                            value={profileForm.phone}
                            onChange={handleProfileInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                          <input
                            type="text"
                            name="address"
                            value={profileForm.address}
                            onChange={handleProfileInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          />
                        </div>
                        <div className="flex space-x-4">
                          <button type="submit" className="btn-primary" disabled={savingProfile}>
                            {savingProfile ? 'Saving...' : 'Save Changes'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowProfileEdit(false)}
                            className="btn-secondary"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-gray-600">
                          <Mail size={20} className="text-gray-400" />
                          <span>{profileForm.email}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-600">
                          <Phone size={20} className="text-gray-400" />
                          <span>{profileForm.phone || 'Not provided'}</span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-600">
                          <MapPin size={20} className="text-gray-400" />
                          <span>{profileForm.address || 'Not provided'}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Settings */}
              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Settings
                  </h2>
                  
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between pb-4 border-b">
                        <div>
                          <h3 className="font-medium text-gray-900">Email Notifications</h3>
                          <p className="text-sm text-gray-600">Receive updates about your requests</p>
                        </div>
                        <button className="w-12 h-6 bg-primary-600 rounded-full relative">
                          <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></span>
                        </button>
                      </div>
                      <div className="flex items-center justify-between pb-4 border-b">
                        <div>
                          <h3 className="font-medium text-gray-900">SMS Notifications</h3>
                          <p className="text-sm text-gray-600">Receive SMS alerts for urgent updates</p>
                        </div>
                        <button className="w-12 h-6 bg-gray-300 rounded-full relative">
                          <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></span>
                        </button>
                      </div>
                      <div className="flex items-center justify-between pb-4 border-b">
                        <div>
                          <h3 className="font-medium text-gray-900">Language</h3>
                          <p className="text-sm text-gray-600">Choose your preferred language</p>
                        </div>
                        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none">
                          <option>English</option>
                          <option>Français</option>
                        </select>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Change Password</h3>
                        <div className="space-y-3">
                          <input
                            type="password"
                            placeholder="Current password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          />
                          <input
                            type="password"
                            placeholder="New password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          />
                          <input
                            type="password"
                            placeholder="Confirm new password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                          />
                          <button className="btn-primary">Update Password</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
    </div>
  )
}
