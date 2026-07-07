import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import CategoryManager from '../../components/admin/CategoryManager'
import RegionManager from '../../components/admin/RegionManager'
import CityManager from '../../components/admin/CityManager'
import UserManager from '../../components/admin/UserManager'
import TechnicianManager from '../../components/admin/TechnicianManager'
import { adminService } from '../../services/adminService'
import {
  LayoutDashboard, Users, UserCheck, FileCheck,
  FolderTree, MapPin, Building2, BarChart3, Settings, LogOut,
  ShieldCheck, TrendingUp, Clock, CheckCircle, XCircle
} from 'lucide-react'

export default function AdminDashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTechnicians: 0,
    pendingValidations: 0,
    activeRequests: 0
  })
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const response = await adminService.getPlatformStats()
      setStats(response.data || {
        totalUsers: 0,
        totalTechnicians: 0,
        pendingValidations: 0,
        totalRequests: 0
      })
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoadingStats(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'technicians', label: 'Technicians', icon: UserCheck },
    { id: 'validations', label: 'Validations', icon: FileCheck },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'regions', label: 'Regions', icon: MapPin },
    { id: 'cities', label: 'Cities', icon: Building2 },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const placeholderTabs = ['validations', 'analytics', 'settings']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Platform overview and management</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <ShieldCheck className="text-red-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-sm text-gray-600">Administrator</p>
              </div>
            </div>

            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'bg-red-50 text-red-700'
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

        <div className="flex-1 min-w-0">
          {activeTab === 'overview' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Users className="text-primary-600" size={24} />
                    <TrendingUp className="text-green-600" size={20} />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{loadingStats ? '...' : stats.totalUsers}</p>
                  <p className="text-gray-600">Total Users</p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <UserCheck className="text-primary-600" size={24} />
                    <TrendingUp className="text-green-600" size={20} />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{loadingStats ? '...' : stats.totalTechnicians}</p>
                  <p className="text-gray-600">Total Technicians</p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <FileCheck className="text-primary-600" size={24} />
                    <Clock className="text-yellow-600" size={20} />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{loadingStats ? '...' : stats.pendingValidations}</p>
                  <p className="text-gray-600">Pending Validations</p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <BarChart3 className="text-primary-600" size={24} />
                    <TrendingUp className="text-green-600" size={20} />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{loadingStats ? '...' : stats.totalRequests}</p>
                  <p className="text-gray-600">Total Requests</p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
                  <div className="flex items-center justify-between mb-4">
                    <ShieldCheck className="text-red-600" size={24} />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">100%</p>
                  <p className="text-gray-600">Platform Health</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'categories' && <CategoryManager />}
          {activeTab === 'regions' && <RegionManager />}
          {activeTab === 'cities' && <CityManager />}
          {activeTab === 'users' && <UserManager />}
          {activeTab === 'technicians' && <TechnicianManager />}

          {placeholderTabs.includes(activeTab) && (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-600">This section is under development</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
