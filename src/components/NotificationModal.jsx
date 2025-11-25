import { useState, useEffect } from 'react'
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Info, 
  X,
  Mail,
  Clock,
  User,
  FileText
} from 'lucide-react'

function NotificationModal({ 
  isOpen, 
  onClose, 
  type = 'success', 
  title, 
  message, 
  details = null,
  actions = null,
  autoClose = true,
  autoCloseDelay = 5000
}) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
      if (autoClose) {
        const timer = setTimeout(() => {
          handleClose()
        }, autoCloseDelay)
        return () => clearTimeout(timer)
      }
    }
  }, [isOpen, autoClose, autoCloseDelay])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-8 w-8 text-green-600" />
      case 'error':
        return <XCircle className="h-8 w-8 text-red-600" />
      case 'warning':
        return <AlertCircle className="h-8 w-8 text-yellow-600" />
      case 'info':
        return <Info className="h-8 w-8 text-blue-600" />
      default:
        return <Info className="h-8 w-8 text-gray-600" />
    }
  }

  const getColorClasses = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          button: 'bg-green-600 hover:bg-green-700'
        }
      case 'error':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          button: 'bg-red-600 hover:bg-red-700'
        }
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          text: 'text-yellow-800',
          button: 'bg-yellow-600 hover:bg-yellow-700'
        }
      case 'info':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-800',
          button: 'bg-blue-600 hover:bg-blue-700'
        }
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-800',
          button: 'bg-gray-600 hover:bg-gray-700'
        }
    }
  }

  const colors = getColorClasses()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={handleClose}
        />
        
        {/* Modal */}
        <div className={`
          relative w-full max-w-md transform rounded-lg shadow-xl transition-all duration-300
          ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
          ${colors.bg} ${colors.border} border-2
        `}>
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              {getIcon()}
              <h3 className={`text-lg font-semibold ${colors.text}`}>
                {title}
              </h3>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className={`text-sm ${colors.text} mb-4`}>
              {message}
            </div>

            {/* Details */}
            {details && (
              <div className="bg-white bg-opacity-50 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Détails :</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  {details.map((detail, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      {detail.icon && <detail.icon className="h-4 w-4 mt-0.5 text-gray-500" />}
                      <span>{detail.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            {actions && (
              <div className="flex justify-end space-x-3 mt-4">
                {actions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.onClick}
                    className={`
                      px-4 py-2 text-white font-medium rounded-lg transition
                      ${action.variant === 'primary' ? colors.button : 'bg-gray-500 hover:bg-gray-600'}
                    `}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-3 bg-white bg-opacity-50 border-t border-gray-200 rounded-b-lg">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>{new Date().toLocaleString('fr-FR')}</span>
              </div>
              {autoClose && (
                <span>Fermeture automatique dans quelques secondes</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationModal

