import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle } from 'lucide-react'

export default function ProfileCompletionCard({ completion }) {
  const isComplete = completion === 100

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Profile Completion</h3>
        {isComplete ? (
          <CheckCircle className="text-green-500" size={20} />
        ) : (
          <AlertCircle className="text-yellow-500" size={20} />
        )}
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Completion</span>
          <span className="font-medium text-gray-900">{completion}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${isComplete ? 'bg-green-500' : 'bg-primary-600'}`}
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      {!isComplete && (
        <Link
          to="/technician/complete-profile"
          className="block w-full btn-primary text-center text-sm"
        >
          Complete Profile
        </Link>
      )}

      {isComplete && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-800">
            <span className="font-medium">Great job!</span> Your profile is complete and verified.
          </p>
        </div>
      )}

      {!isComplete && completion < 100 && (
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mt-4">
          <p className="text-sm text-primary-800">
            <span className="font-medium">Tip:</span> Complete your profile to appear in search results and get more requests.
          </p>
        </div>
      )}
    </div>
  )
}
