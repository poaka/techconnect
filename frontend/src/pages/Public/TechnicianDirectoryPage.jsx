import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import FilterPanel from '../../components/specific/FilterPanel'
import TechnicianCard from '../../components/specific/TechnicianCard'
import { technicianService } from '../../services/technicianService'
import { Filter, SlidersHorizontal } from 'lucide-react'

export default function TechnicianDirectoryPage() {
  const [searchParams] = useSearchParams()
  const initialSearch = searchParams.get('search') || ''
  const initialLocation = searchParams.get('location') || ''

  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [technicians, setTechnicians] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    categories: ['all'],
    minPrice: '',
    maxPrice: '',
    minRating: 0,
    availableOnly: false,
    search: initialSearch,
    location: initialLocation
  })

  useEffect(() => {
    loadTechnicians()
  }, [filters])

  const loadTechnicians = async () => {
    setLoading(true)
    try {
      const apiFilters = {
        search: filters.search || undefined,
        is_available: filters.availableOnly || undefined,
        min_rating: filters.minRating > 0 ? filters.minRating : undefined
      }
      
      const response = await technicianService.getAllTechnicians(apiFilters)
      const techniciansData = response.data || []
      
      // Transform data to match the expected format
      const transformedTechnicians = techniciansData.map(tech => ({
        id: tech.id,
        name: `${tech.users?.first_name} ${tech.users?.last_name}`,
        profession: tech.categories?.name || 'General Services',
        rating: tech.avg_rating || 0,
        reviewCount: tech.total_reviews || 0,
        location: `${tech.cities?.name}, ${tech.cities?.regions?.name}`,
        verified: tech.is_validated || false,
        available: tech.is_available || false,
        priceRange: tech.price_min && tech.price_max 
          ? `${tech.price_min.toLocaleString()} - ${tech.price_max.toLocaleString()} XAF`
          : 'Contact for pricing'
      }))
      
      setTechnicians(transformedTechnicians)
    } catch (error) {
      console.error('Error loading technicians:', error)
      setTechnicians([])
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  const handleClearFilters = () => {
    setFilters({
      categories: ['all'],
      minPrice: '',
      maxPrice: '',
      minRating: 0,
      availableOnly: false,
      search: '',
      location: ''
    })
  }

  return (
    <div className="bg-gray-50">
        {/* Search Header */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Available Technicians</h1>
                <p className="text-gray-600">Found {technicians.length} verified professionals</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowMobileFilters(!showMobileFilters)}
                  className="md:hidden flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <SlidersHorizontal size={20} />
                  <span>Filters</span>
                </button>
                
                <select
                  className="input-field md:w-48"
                  defaultValue="recommended"
                >
                  <option value="recommended">Recommended</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="reviews">Most Reviews</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
            </aside>

            {/* Mobile Filters */}
            {showMobileFilters && (
              <div className="lg:hidden mb-6">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                />
              </div>
            )}

            {/* Results Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
              ) : technicians.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                 {technicians.map((technician) => (
                    <TechnicianCard key={technician.id} technician={technician} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Filter size={48} className="mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No technicians found
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your filters or search terms
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Load More Button */}
              {technicians.length > 0 && (
                <div className="text-center mt-8">
                  <button className="btn-secondary">
                    Load More Professionals
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
    </div>
  )
}
