import { TrendingUp } from 'lucide-react'

export default function EarningsCard({ earnings, growth }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Earnings Overview</h3>
        <select className="text-sm border border-gray-300 rounded-lg px-3 py-1">
          <option>This Week</option>
          <option>This Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="mb-4">
        <p className="text-3xl font-bold text-gray-900">{earnings}</p>
        <div className="flex items-center space-x-1 text-green-600">
          <TrendingUp size={16} />
          <span className="text-sm font-medium">{growth}</span>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 border border-dashed border-gray-300">
        <p className="text-sm text-gray-500 text-center">Earnings Chart Render Area</p>
      </div>
    </div>
  )
}
