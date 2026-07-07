import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MapPin, Calendar, Clock, DollarSign, FileText } from 'lucide-react'

export default function CreateRequestPage() {
  const { technicianId } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    serviceType: '',
    description: '',
    location: '',
    preferredDate: '',
    preferredTime: '',
    urgency: 'normal',
    estimatedBudget: '',
    additionalNotes: ''
  })

  const serviceTypes = [
    'Plumbing Repair',
    'Electrical Work',
    'Carpentry',
    'AC Repair',
    'Painting',
    'Cleaning',
    'Other'
  ]

  const urgencyOptions = [
    { value: 'normal', label: 'Normal (within 3-5 days)', color: 'bg-blue-50 text-blue-700' },
    { value: 'urgent', label: 'Urgent (within 24 hours)', color: 'bg-yellow-50 text-yellow-700' },
    { value: 'emergency', label: 'Emergency (ASAP)', color: 'bg-red-50 text-red-700' }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      navigate('/dashboard')
    }, 1500)
  }

  return (
    <div className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <Link to={`/technicians/${technicianId}`} className="text-primary-600 hover:text-primary-700">
              ← Back to Profile
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mt-4">Create Service Request</h1>
            <p className="text-gray-600 mt-2">Fill in the details below to book your service</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
            <div className="space-y-6">
              {/* Service Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Type *
                </label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  required
                  className="input-field"
                >
                  <option value="">Select a service type</option>
                  {serviceTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description of the problem *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Describe the issue you need help with..."
                  className="input-field"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Location *
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    placeholder="Enter your address"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Preferred Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      className="input-field pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="time"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                      className="input-field pl-10"
                    />
                  </div>
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Urgency Level *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {urgencyOptions.map((option) => (
                    <label
                      key={option.value}
                      className={`cursor-pointer p-4 rounded-lg border-2 transition-colors ${
                        formData.urgency === option.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="urgency"
                        value={option.value}
                        checked={formData.urgency === option.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className={`text-sm font-medium ${formData.urgency === option.value ? 'text-primary-700' : 'text-gray-900'}`}>
                        {option.label}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Estimated Budget */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Budget (XAF)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="number"
                    name="estimatedBudget"
                    value={formData.estimatedBudget}
                    onChange={handleChange}
                    placeholder="Optional"
                    className="input-field pl-10"
                  />
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 text-gray-400" size={20} />
                  <textarea
                    name="additionalNotes"
                    value={formData.additionalNotes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Any additional information..."
                    className="input-field pl-10"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
              <Link
                to={`/technicians/${technicianId}`}
                className="btn-secondary text-center px-8"
              >
                Cancel
              </Link>
            </div>

            <p className="mt-4 text-xs text-gray-500 text-center">
              By submitting this request, you agree to our Terms of Service and Privacy Policy
            </p>
          </form>
        </div>
    </div>
  )
}
