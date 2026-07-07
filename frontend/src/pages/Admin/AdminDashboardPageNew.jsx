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
import { LayoutDashboard, Users, CheckCircle, BarChart3, Settings, LogOut } from 'lucide-react'
import api from '../../services/api'

export default function AdminDashboardPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  
  const [activeTab, setActiveTab] = useState('overview')
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTechnicians: 0,
    totalRequests: 0,
    pendingValidations: 0
  })
  const [pendingValidations, setPendingValidations] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login')
      return
    }
    fetchData()
  }, [user, navigate])

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const [statsRes, validRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/validations/pending'),
        api.get('/admin/users')
      ])
      setStats(statsRes.data.data)
      setPendingValidations(validRes.data.data || [])
      setUsers(usersRes.data.data || [])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load admin data')
    } finally {
      setLoading(false)
    }
  }

  const handleValidation = async (technicianId, action) => {
    try {
      await api.patch(`/admin/validations/${technicianId}`, { action })
      fetchData()
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update validation')
    }
  }

  const handleUserAction = async (userId, action) => {
    try {
      await api.patch(`/admin/users/${userId}`, { action })
      fetchData()
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update user')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const tabsConfig = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <p className="text-sm text-blue-600 mb-1">Total Users</p>
              <p className="text-3xl font-bold text-blue-900">{stats.totalUsers || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
              <p className="text-sm text-purple-600 mb-1">Technicians</p>
              <p className="text-3xl font-bold text-purple-900">{stats.totalTechnicians || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
              <p className="text-sm text-green-600 mb-1">Total Requests</p>
              <p className="text-3xl font-bold text-green-900">{stats.totalRequests || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-4">
              <p className="text-sm text-yellow-600 mb-1">Pending Validations</p>
              <p className="text-3xl font-bold text-yellow-900">{stats.pendingValidations || 0}</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'validations',
      label: 'Pending Validations',
      content: (
        <div className="space-y-4">
          {loading ? (
            <ListSkeleton />
          ) : pendingValidations.length > 0 ? (
            pendingValidations.map((validation) => (
              <div key={validation.technician.id} className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h5 className="font-semibold text-gray-900">
                      {validation.technician.user.firstName} {validation.technician.user.lastName}
                    </h5>
                    <p className="text-sm text-gray-600">
                      Category: {validation.technician.category?.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      Documents: {validation.documents?.length || 0}
                    </p>
                  </div>
                  <Badge variant="warning">Pending</Badge>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleValidation(validation.technician.id, 'approve')}
                    className="flex-1 btn-success text-sm"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleValidation(validation.technician.id, 'reject')}
                    className="flex-1 btn-danger text-sm"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-center py-8">No pending validations</p>
          )}
        </div>
      )
    },
    {
      id: 'users',
      label: 'Manage Users',
      content: (
        <div className="space-y-2">
          {loading ? (
            <ListSkeleton />
          ) : users.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-gray-900">Name</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-gray-900">Email</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-gray-900">Role</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-sm text-gray-900">
                        {user.firstName} {user.lastName}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-600">{user.email}</td>
                      <td className="px-4 py-2 text-sm">
                        <Badge>{user.role}</Badge>
                      </td>
                      <td className="px-4 py-2 text-sm">
                        <Badge variant={user.isActive ? 'success' : 'danger'}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="px-4 py-2 text-sm space-x-2">
                        {user.isActive && (
                          <button
                            onClick={() => handleUserAction(user.id, 'suspend')}
                            className="text-red-600 hover:text-red-800 font-medium"
                          >
                            Suspend
                          </button>
                        )}
                        {!user.isActive && (
                          <button
                            onClick={() => handleUserAction(user.id, 'activate')}
                            className="text-green-600 hover:text-green-800 font-medium"
                          >
                            Activate
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No users found</p>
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
                    <p className="text-sm text-gray-600">Administrator</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {tabsConfig.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors text-left ${
                        activeTab === tab.id
                          ? 'bg-primary-50 text-primary-600'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span>{tab.label}</span>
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
