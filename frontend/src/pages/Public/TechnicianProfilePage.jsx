import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, MapPin, Clock, CheckCircle, Heart, MessageSquare, Calendar, Award } from 'lucide-react'

export default function TechnicianProfilePage() {
  const { id } = useParams()
  const [isFavorite, setIsFavorite] = useState(false)

  // Mock data - will be replaced with API call
  const technician = {
    id: 1,
    name: 'Jean-Paul M.',
    profession: 'Master Plumber',
    rating: 4.9,
    reviewCount: 124,
    location: 'Douala, Littoral',
    verified: true,
    available: true,
    priceRange: '5,000 - 15,000 XAF',
    yearsExperience: 12,
    description: 'Professional plumber with over 12 years of experience in residential and commercial plumbing. Specialized in leak detection, pipe repairs, bathroom renovations, and emergency services. Licensed and insured.',
    workingHours: 'Mon-Sat: 8AM - 6PM',
    whatsapp: '+237 677 123 456',
    skills: ['Leak Detection', 'Pipe Repair', 'Bathroom Installation', 'Emergency Services', 'Water Heater Installation'],
    reviews: [
      {
        id: 1,
        user: 'Marie L.',
        rating: 5,
        date: '2 weeks ago',
        comment: 'Excellent work! Jean-Paul fixed our kitchen sink quickly and professionally. Very reliable and reasonably priced.'
      },
      {
        id: 2,
        user: 'Emmanuel K.',
        rating: 5,
        date: '1 month ago',
        comment: 'Highly recommend! He responded quickly to our emergency and solved the problem efficiently.'
      },
      {
        id: 3,
        user: 'Sarah N.',
        rating: 4,
        date: '2 months ago',
        comment: 'Good work overall. Slight delay but quality was excellent.'
      }
    ]
  }

  return (
    <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <Link to="/search" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
            ← Back to Search
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Profile Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start space-x-6">
                  <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl font-bold text-gray-500">
                      {technician.name?.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h1 className="text-2xl font-bold text-gray-900">{technician.name}</h1>
                      {technician.verified && (
                        <CheckCircle className="text-primary-600" size={24} />
                      )}
                    </div>
                    <p className="text-lg text-gray-600 mb-2">{technician.profession}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <Star size={16} className="text-yellow-400 fill-current" />
                        <span className="font-medium">{technician.rating}</span>
                        <span>({technician.reviewCount} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award size={16} />
                        <span>{technician.yearsExperience} years experience</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <MapPin size={16} />
                      <span>{technician.location}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`p-2 rounded-lg transition-colors ${isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:bg-gray-100'}`}
                  >
                    <Heart size={24} className={isFavorite ? 'fill-current' : ''} />
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-semibold text-gray-900 mb-2">About</h3>
                  <p className="text-gray-600">{technician.description}</p>
                </div>

                <div className="mt-6 pt-6 border-t grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Working Hours</h3>
                    <p className="text-gray-600 flex items-center space-x-2">
                      <Clock size={16} />
                      <span>{technician.workingHours}</span>
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Price Range</h3>
                    <p className="text-gray-600 font-medium">{technician.priceRange}</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-semibold text-gray-900 mb-3">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {technician.skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reviews Section */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Reviews ({technician.reviewCount})</h2>
                <div className="space-y-4">
                  {technician.reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-gray-500">
                              {review.user?.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{review.user}</p>
                            <p className="text-xs text-gray-500">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={16}
                              className={`${
                                i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-primary-600 hover:text-primary-700 font-medium">
                  Load more reviews
                </button>
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Book Service</h3>
                  <div className={`flex items-center space-x-1 ${technician.available ? 'text-green-600' : 'text-gray-500'}`}>
                    <div className={`w-2 h-2 rounded-full ${technician.available ? 'bg-green-500' : 'bg-gray-400'}`} />
                    <span className="text-sm">{technician.available ? 'Available' : 'Offline'}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Price Range</p>
                  <p className="text-lg font-bold text-gray-900">{technician.priceRange}</p>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Response Time</p>
                  <p className="text-gray-900">Usually within 1 hour</p>
                </div>

                <div className="space-y-3">
                  <Link
                    to={`/request/${technician.id}`}
                    className="block w-full btn-primary text-center"
                  >
                    Book Now
                  </Link>
                  <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                    <MessageSquare size={20} />
                    <span>Message</span>
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t">
                  <a
                    href={`https://wa.me/${technician.whatsapp.replace(/\s/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-xs text-gray-500">
                    Secure booking • Verified professional • Satisfaction guaranteed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}
