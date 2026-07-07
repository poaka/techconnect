import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/common/ProtectedRoute'
import GuestRoute from './components/common/GuestRoute'
import HomePage from './pages/Public/HomePage'
import TechnicianDirectoryPage from './pages/Public/TechnicianDirectoryPage'
import TechnicianProfilePage from './pages/Public/TechnicianProfilePage'
import CreateRequestPage from './pages/Public/CreateRequestPage'
import ReviewPage from './pages/Public/ReviewPage'
import AboutPage from './pages/Public/AboutPage'
import TrustPage from './pages/Public/TrustPage'
import ProCenterPage from './pages/Public/ProCenterPage'
import HelpPage from './pages/Public/HelpPage'
import LoginPage from './pages/Auth/LoginPage'
import RegisterPage from './pages/Auth/RegisterPage'
import TechnicianProfileCompletionPage from './pages/Auth/TechnicianProfileCompletionPage'
import ClientDashboardPage from './pages/Client/ClientDashboardPage'
import TechnicianDashboardPage from './pages/Technician/TechnicianDashboardPage'
import TechnicianProfileEditPage from './pages/Technician/TechnicianProfileEditPage'
import AdminDashboardPage from './pages/Admin/AdminDashboardPage'

// Placeholder pages for missing routes
const PrivacyPolicyPage = () => (
  <div className="max-w-4xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
    <p className="text-gray-600">Privacy policy content coming soon.</p>
  </div>
)

const TermsOfServicePage = () => (
  <div className="max-w-4xl mx-auto py-12 px-4">
    <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
    <p className="text-gray-600">Terms of service content coming soon.</p>
  </div>
)

function AppRoutes() {
  return (
    <Routes>
      {/* Public pages */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<TechnicianDirectoryPage />} />
        <Route path="/search/:category" element={<TechnicianDirectoryPage />} />
        <Route path="/technicians/:id" element={<TechnicianProfilePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/trust" element={<TrustPage />} />
        <Route path="/pro-center" element={<ProCenterPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />

        {/* Auth pages — redirect if already logged in */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      {/* Client protected routes */}
      <Route element={<ProtectedRoute allowedRoles={['client']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<ClientDashboardPage />} />
          <Route path="/request/:technicianId" element={<CreateRequestPage />} />
          <Route path="/review/:requestId" element={<ReviewPage />} />
        </Route>
      </Route>

      {/* Technician protected routes */}
      <Route element={<ProtectedRoute allowedRoles={['technician']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/technician/dashboard" element={<TechnicianDashboardPage />} />
          <Route path="/technician/complete-profile" element={<TechnicianProfileCompletionPage />} />
          <Route path="/technician/edit-profile/:id" element={<TechnicianProfileEditPage />} />
        </Route>
      </Route>

      {/* Admin protected routes */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        </Route>
      </Route>

      {/* Redirects */}
      <Route path="/technician" element={<Navigate to="/technician/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
