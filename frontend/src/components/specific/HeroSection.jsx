import { Search, MapPin } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [location, setLocation] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery) params.set('search', searchQuery)
    if (location) params.set('location', location)
    navigate(`/search?${params.toString()}`)
  }

  return (
    <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20 lg:py-32">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Reliability in every growth.
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 mb-2">
            Find certified tech pros instantly.
          </p>
          <p className="text-lg text-primary-200 max-w-2xl mx-auto">
            Connect with verified technicians across Cameroon for all your technical needs
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-2xl p-2 md:p-4">
            <div className="flex flex-col md:flex-row gap-2">
              {/* Service Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="What service do you need?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 text-gray-900 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Location Search */}
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="City or Neighborhood"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 text-gray-900 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold whitespace-nowrap"
              >
                Search Pros
              </button>
            </div>
          </div>
        </form>

        {/* Quick Categories */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <span className="text-primary-200">Popular:</span>
          {['Plumbing', 'Electrical', 'Carpentry', 'AC Repair'].map((category) => (
            <button
              key={category}
              onClick={() => {
                const params = new URLSearchParams()
                params.set('search', category)
                navigate(`/search?${params.toString()}`)
              }}
              className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors text-sm"
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
