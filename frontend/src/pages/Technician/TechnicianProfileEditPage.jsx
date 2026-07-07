import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { technicianService } from '../../services/technicianService'
import { Briefcase, MapPin, Clock, DollarSign, Phone, Save, ArrowLeft, User } from 'lucide-react'

export default function TechnicianProfileEditPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { id } = useParams()
  const [technicianId, setTechnicianId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    categoryId: '',
    cityId: '',
    yearsExperience: '',
    description: '',
    priceMin: '',
    priceMax: '',
    whatsapp: '',
    workingHours: '',
    isAvailable: true
  })

  const categories = [
    { id: 1, name: 'Plumbing' },
    { id: 2, name: 'Electrical' },
    { id: 3, name: 'Carpentry' },
    { id: 4, name: 'AC Repair' },
    { id: 5, name: 'Painting' },
    { id: 6, name: 'Cleaning' },
    { id: 7, name: 'IT Support' },
    { id: 8, name: 'General Repairs' }
  ]

  const cities = [
    { id: 1, name: 'Douala', region: 'Littoral' },
    { id: 2, name: 'Yaoundé', region: 'Centre' },
    { id: 3, name: 'Bafoussam', region: 'West' },
    { id: 4, name: 'Garoua', region: 'North' },
    { id: 5, name: 'Bamenda', region: 'Northwest' },
    { id: 6, name: 'Kribi', region: 'South' },
    { id: 7, name: 'Maroua', region: 'Far North' }
  ]

  useEffect(() => {
    loadProfile()
  }, [id])

  const loadProfile = async () => {
    setLoading(true)
    try {
      const response = await technicianService.getMyProfile()
      const profile = response.data
      
      // Set the technician ID from the profile
      setTechnicianId(profile.id)
      
      setFormData({
        categoryId: profile.category_id || '',
        cityId: profile.city_id || '',
        yearsExperience: profile.years_experience || '',
        description: profile.description || '',
        priceMin: profile.price_min || '',
        priceMax: profile.price_max || '',
        whatsapp: profile.whatsapp || '',
        workingHours: profile.working_hours || '',
        isAvailable: profile.is_available !== undefined ? profile.is_available : true
      })
    } catch (error) {
      console.error('Error loading profile:', error)
      setError('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      if (!technicianId) {
        throw new Error('Technician ID not found')
      }
      
      await technicianService.updateProfile(technicianId, {
        category_id: parseInt(formData.categoryId),
        city_id: parseInt(formData.cityId),
        years_experience: parseInt(formData.yearsExperience),
        description: formData.description,
        price_min: parseFloat(formData.priceMin),
        price_max: parseFloat(formData.priceMax),
        whatsapp: formData.whatsapp,
        working_hours: formData.workingHours,
        is_available: formData.isAvailable
      })
      
      navigate('/technician/dashboard')
    } catch (error) {
      console.error('Error updating profile:', error)
      setError(error.response?.data?.error || error.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={() => navigate('/technician/dashboard')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ArrowLeft size={20} />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                <User className="text-primary-600" size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Edit Profile</h1>
                <p className="text-gray-600">Update your professional information</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl shadow-md p-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <Briefcase size={18} />
                    <span>Service Category</span>
                  </label>
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <MapPin size={18} />
                    <span>City</span>
                  </label>
                  <select
                    name="cityId"
                    value={formData.cityId}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select city</option>
                    {cities.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.name}, {city.region}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Experience and Description */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Briefcase size={18} />
                  <span>Years of Experience</span>
                </label>
                <input
                  type="number"
                  name="yearsExperience"
                  value={formData.yearsExperience}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., 5"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <User size={18} />
                  <span>Professional Description</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="input-field"
                  rows="4"
                  placeholder="Describe your services, expertise, and what makes you unique..."
                  required
                />
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <DollarSign size={18} />
                    <span>Min Price (XAF)</span>
                  </label>
                  <input
                    type="number"
                    name="priceMin"
                    value={formData.priceMin}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., 5000"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                    <DollarSign size={18} />
                    <span>Max Price (XAF)</span>
                  </label>
                  <input
                    type="number"
                    name="priceMax"
                    value={formData.priceMax}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., 15000"
                    min="0"
                    required
                  />
                </div>
              </div>

              {/* Contact and Availability */}
              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Phone size={18} />
                  <span>WhatsApp Number</span>
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="+237 123 456 789"
                  required
                />
              </div>

              <div>
                <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                  <Clock size={18} />
                  <span>Working Hours</span>
                </label>
                <input
                  type="text"
                  name="workingHours"
                  value={formData.workingHours}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., Mon-Sat: 8AM - 6PM"
                  required
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="isAvailable"
                  id="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleChange}
                  className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                />
                <label htmlFor="isAvailable" className="text-sm text-gray-700">
                  Available for new requests
                </label>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => navigate('/technician/dashboard')}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save size={20} />
                  <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
    </div>
  )
}
