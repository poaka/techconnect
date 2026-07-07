import { Link } from 'react-router-dom'
import { Search, User, Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setMobileMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">TC</span>
            </div>
            <span className="text-xl font-bold text-gray-900">TechConnect Cameroon</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/search" className="text-gray-700 hover:text-primary-600 transition-colors">
              Find Services
            </Link>
            <Link to="/pro-center" className="text-gray-700 hover:text-primary-600 transition-colors">
              Pro Center
            </Link>
            <Link to="/help" className="text-gray-700 hover:text-primary-600 transition-colors">
              Help
            </Link>
            {isAuthenticated && (
              <Link 
                to={
                  user?.role === 'technician' 
                    ? '/technician/dashboard' 
                    : user?.role === 'admin'
                      ? '/admin/dashboard'
                      : '/dashboard'
                } 
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                Dashboard
              </Link>
            )}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-primary-600 transition-colors">
              EN/FR
            </button>
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link 
                  to={
                    user?.role === 'technician' 
                      ? '/technician/dashboard' 
                      : user?.role === 'admin'
                        ? '/admin/dashboard'
                        : '/dashboard'
                  } 
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600"
                >
                  <User size={20} />
                  <span>{user?.firstName}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-3">
              <Link to="/search" className="text-gray-700 hover:text-primary-600">
                Find Services
              </Link>
              <Link to="/pro-center" className="text-gray-700 hover:text-primary-600">
                Pro Center
              </Link>
              <Link to="/help" className="text-gray-700 hover:text-primary-600">
                Help
              </Link>
              <div className="flex items-center space-x-4 pt-3 border-t">
                <button className="text-gray-700">EN/FR</button>
                {isAuthenticated ? (
                  <>
                    <Link 
                      to={
                        user?.role === 'technician' 
                          ? '/technician/dashboard' 
                          : user?.role === 'admin'
                            ? '/admin/dashboard'
                            : '/dashboard'
                      } 
                      className="text-gray-700 hover:text-primary-600"
                    >
                      Dashboard
                    </Link>
                    <button onClick={handleLogout} className="text-gray-700 hover:text-red-600">
                      Logout
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="btn-primary">
                    Sign In
                  </Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
