import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react'

export default function Alert({ type = 'info', title, message, onClose }) {
  const typeStyles = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    error: 'bg-red-50 border-red-200 text-red-800'
  }

  const iconStyles = {
    info: <Info className="text-blue-600" size={20} />,
    success: <CheckCircle className="text-green-600" size={20} />,
    warning: <AlertCircle className="text-yellow-600" size={20} />,
    error: <XCircle className="text-red-600" size={20} />
  }

  return (
    <div className={`border rounded-lg p-4 flex items-start space-x-3 ${typeStyles[type]}`}>
      <div className="flex-shrink-0">{iconStyles[type]}</div>
      <div className="flex-1">
        {title && <h3 className="font-semibold mb-1">{title}</h3>}
        {message && <p className="text-sm">{message}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 text-current hover:opacity-75"
        >
          <X size={20} />
        </button>
      )}
    </div>
  )
}
