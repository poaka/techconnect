import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Briefcase, MapPin, Clock, DollarSign, Phone, FileText, CheckCircle } from 'lucide-react'

export default function TechnicianProfileCompletionPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState(1)

  const [formData, setFormData] = useState({
    categoryId: '',
    cityId: '',
    yearsExperience: '',
    description: '',
    priceMin: '',
    priceMax: '',
    whatsapp: '',
    workingHours: ''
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
    { id: 6, name: 'Douala', region: 'Littoral' },
    { id: 7, name: 'Kribi', region: 'South' },
    { id: 8, name: 'Maroua', region: 'Far North' }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // TODO: Call API to create technician profile
      // await api.post('/technicians/profile', {
      //   userId: user.id,
      //   ...formData
      // })
      
      // For now, simulate success
      console.log('Technician profile data:', formData)
      
      // Redirect to technician dashboard
      navigate('/technician/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => {
    if (step === 1) {
      if (!formData.categoryId || !formData.cityId) {
        setError('Please select a category and city')
        return
      }
    }
    setStep(step + 1)
  }

  const prevStep = () => {
    setStep(step - 1)
  }

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="text-primary-600" size={40} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Complete Your Technician Profile
            </h2>
            <p className="text-gray-600">
              Tell us about your services so clients can find you
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                {step > 1 ? <CheckCircle size={20} /> : '1'}
              </div>
              <div className={`w-16 h-1 ${step >= 2 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                {step > 2 ? <CheckCircle size={20} /> : '2'}
              </div>
              <div className={`w-16 h-1 ${step >= 3 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                3
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Step 1: Category and Location */}
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Service Category & Location
                  </h3>
                  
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
                      <option value="">Select your service category</option>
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
                      <option value="">Select your city</option>
                      {cities.map((city) => (
                        <option key={city.id} value={city.id}>
                          {city.name}, {city.region}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={nextStep}
                    className="w-full btn-primary"
                  >
                    Continue
                  </button>
                </div>
              )}

              {/* Step 2: Experience and Description */}
              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Experience & Description
                  </h3>

                  <div>
                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                      <FileText size={18} />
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
                      <FileText size={18} />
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

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 btn-secondary"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex-1 btn-primary"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Pricing and Contact */}
              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Pricing & Contact Information
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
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

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 btn-secondary"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Creating Profile...' : 'Complete Profile'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
    </div>
  )
}
