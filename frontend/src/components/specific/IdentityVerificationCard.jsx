import { Upload } from 'lucide-react'
import { useState } from 'react'

export default function IdentityVerificationCard() {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    // Handle file upload
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Identity Verification</h3>
      
      <p className="text-sm text-gray-600 mb-4">
        Please upload a clear picture of your National ID or Passport to complete your professional verification.
      </p>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
      >
        <Upload size={48} className="mx-auto text-gray-400 mb-4" />
        <p className="text-sm text-gray-600 mb-2">
          Click to upload or drag and drop
        </p>
        <p className="text-xs text-gray-500">
          SVG, PNG, JPG or PDF (max. 5MB)
        </p>
        <input
          type="file"
          className="hidden"
          accept=".svg,.png,.jpg,.jpeg,.pdf"
        />
      </div>
    </div>
  )
}
