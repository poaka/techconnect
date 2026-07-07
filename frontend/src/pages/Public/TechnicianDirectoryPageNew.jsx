import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'
import FilterPanel from '../../components/specific/FilterPanel'
import TechnicianCard from '../../components/specific/TechnicianCard'
import PaginationControls from '../../components/common/PaginationControls'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import Alert from '../../components/common/Alert'
import { CardSkeleton } from '../../components/common/Skeleton'
import { Filter, SlidersHorizontal } from 'lucide-react'
import api from '../../services/api'

export default function TechnicianDirectoryPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [technicians, setTechnicians] = useState([])
  const [categories, setCategories] = useState([])
  const [cities, setCities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0 })

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    categories: [],
    location: searchParams.get('location') || '',
    minRating: 0,
    availableOnly: false
  })

  // Fetch categories and cities
  useEffect(() => {
    const fetchReferenceData = async () => {
      try {
        const [catRes, cityRes] = await Promise.all([
          api.get('/categories'),
          api.get('/locations/cities')
        ])
        setCategories(catRes.data.data || [])
        setCities(cityRes.data.data || [])
      } catch (err) {
        console.error('Failed to load reference data:', err)
      }
    }
    fetchReferenceData()
  }, [])

  // Fetch technicians
  useEffect(() => {
    const fetchTechnicians = async () => {
      setLoading(true)
      setError('')
      try {
        const params = {
          page: pagination.page,
          limit: pagination.limit,
          ...(filters.search && { search: filters.search }),
          ...(filters.location && { city_id: filters.location }),
          ...(filters.categories.length > 0 && filters.categories[0] !== 'all' && { category_id: filters.categories[0] }),
          ...(filters.minRating > 0 && { minRating: filters.minRating }),
          ...(filters.availableOnly && { availableOnly: true })
        }

        const response = await api.get('/technicians', { params })
        setTechnicians(response.data.data || [])
        setPagination(prev => ({
          ...prev,
          total: response.data.pagination?.total || 0
        }))
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to load technicians. Please try again.')
        setTechnicians([])
      } finally {
        setLoading(false)
      }
    }

    fetchTechnicians()
  }, [pagination.page, filters])

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    setPagination(prev => ({ ...prev, page: 1 }))
    setShowMobileFilters(false)
  }

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, page: newPage }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalPages = Math.ceil(pagination.total / pagination.limit)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Find Technicians</h1>
            <p className="mt-2 text-gray-600">
              {pagination.total} professional{pagination.total !== 1 ? 's' : ''} available
            </p>
          </div>

          {/* Mobile filter button */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-300 rounded-lg py-2 text-gray-700 hover:bg-gray-50"
            >
              <SlidersHorizontal size={20} />
              <span>Filters</span>
            </button>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6">
              <Alert
                type="error"
                title="Error"
                message={error}
                onClose={() => setError('')}
              />
            </div>
          )}

          <div className="flex gap-8">
            {/* Filters Sidebar */}
            <aside
              className={`lg:w-64 flex-shrink-0 ${
                showMobileFilters ? 'block' : 'hidden lg:block'
              }`}
            >
              <FilterPanel
                filters={filters}
                categories={categories}
                cities={cities}
                onFilterChange={handleFilterChange}
              />
            </aside>

            {/* Results Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <CardSkeleton key={i} />
                  ))}
                </div>
              ) : technicians.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {technicians.map((technician) => (
                      <TechnicianCard
                        key={technician.id}
                        technician={technician}
                        onClick={() => navigate(`/technicians/${technician.id}`)}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <PaginationControls
                      currentPage={pagination.page}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-500 text-lg mb-4">
                    No technicians found matching your criteria
                  </div>
                  <p className="text-gray-400 mb-6">
                    Try adjusting your filters or search terms
                  </p>
                  <button
                    onClick={() => {
                      setFilters({
                        search: '',
                        location: '',
                        category: '',
                        minRating: 0,
                        availableOnly: false
                      })
                      setPagination(prev => ({ ...prev, page: 1 }))
                    }}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
