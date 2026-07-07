import TechnicianCard from './TechnicianCard'
import { Link } from 'react-router-dom'

export default function TopRatedTechnicians() {
  // Mock data - will be replaced with API call
  const technicians = [
    {
      id: 1,
      name: 'Jean-Paul M.',
      profession: 'Master Plumber',
      rating: 4.9,
      reviewCount: 124,
      location: 'Douala, Littoral',
      verified: true
    },
    {
      id: 2,
      name: 'Alain T.',
      profession: 'Electrician',
      rating: 4.8,
      reviewCount: 89,
      location: 'Yaoundé, Centre',
      verified: true
    },
    {
      id: 3,
      name: 'Sarah N.',
      profession: 'Carpenter',
      rating: 4.7,
      reviewCount: 67,
      location: 'Bafoussam, Ouest',
      verified: true
    },
    {
      id: 4,
      name: 'Marc E.',
      profession: 'AC Specialist',
      rating: 4.9,
      reviewCount: 156,
      location: 'Douala, Littoral',
      verified: true
    }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Top-Rated Technicians
            </h2>
            <p className="text-gray-600">
              Verified professionals trusted by your community
            </p>
          </div>
          <Link
            to="/search"
            className="hidden md:block btn-primary"
          >
            View All Pros
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technicians.map((technician) => (
            <TechnicianCard key={technician.id} technician={technician} />
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/search" className="btn-primary">
            View All Pros
          </Link>
        </div>
      </div>
    </section>
  )
}
