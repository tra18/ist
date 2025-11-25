import { useState, useEffect, createContext, useContext } from 'react'
import { 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Info, 
  X,
  Download,
  User,
  FileText,
  Mail,
  Shield
} from 'lucide-react'

// Context pour les notifications
const NotificationContext = createContext()

// Hook pour utiliser les notifications
export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}

// Composant de notification individuelle
function NotificationItem({ notification, onRemove }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    // Animation d'entrée
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Auto-suppression après la durée spécifiée
    if (notification.duration > 0) {
      const timer = setTimeout(() => {
        handleRemove()
      }, notification.duration)
      return () => clearTimeout(timer)
    }
  }, [notification.duration])

  const handleRemove = () => {
    setIsLeaving(true)
    setTimeout(() => {
      onRemove(notification.id)
    }, 300)
  }

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'error':
        return <XCircle className="h-5 w-5 text-red-600" />
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />
      case 'info':
        return <Info className="h-5 w-5 text-blue-600" />
      case 'download':
        return <Download className="h-5 w-5 text-blue-600" />
      case 'user':
        return <User className="h-5 w-5 text-purple-600" />
      case 'file':
        return <FileText className="h-5 w-5 text-indigo-600" />
      case 'email':
        return <Mail className="h-5 w-5 text-green-600" />
      case 'security':
        return <Shield className="h-5 w-5 text-red-600" />
      default:
        return <Info className="h-5 w-5 text-gray-600" />
    }
  }

  const getColorClasses = () => {
    switch (notification.type) {
      case 'success':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          title: 'text-green-900'
        }
      case 'error':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          title: 'text-red-900'
        }
      case 'warning':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          text: 'text-yellow-800',
          title: 'text-yellow-900'
        }
      case 'info':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-800',
          title: 'text-blue-900'
        }
      case 'download':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-800',
          title: 'text-blue-900'
        }
      case 'user':
        return {
          bg: 'bg-purple-50',
          border: 'border-purple-200',
          text: 'text-purple-800',
          title: 'text-purple-900'
        }
      case 'file':
        return {
          bg: 'bg-indigo-50',
          border: 'border-indigo-200',
          text: 'text-indigo-800',
          title: 'text-indigo-900'
        }
      case 'email':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          text: 'text-green-800',
          title: 'text-green-900'
        }
      case 'security':
        return {
          bg: 'bg-red-50',
          border: 'border-red-200',
          text: 'text-red-800',
          title: 'text-red-900'
        }
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-800',
          title: 'text-gray-900'
        }
    }
  }

  const colors = getColorClasses()

  return (
    <div className={`
      transform transition-all duration-300 ease-in-out
      ${isVisible && !isLeaving ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      ${colors.bg} ${colors.border} border rounded-lg shadow-lg p-4 mb-3 max-w-sm
    `}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          {getIcon()}
        </div>
        <div className="ml-3 flex-1">
          {notification.title && (
            <h4 className={`text-sm font-medium ${colors.title} mb-1`}>
              {notification.title}
            </h4>
          )}
          <p className={`text-sm ${colors.text}`}>
            {notification.message}
          </p>
          {notification.details && (
            <div className="mt-2 text-xs text-gray-600">
              {notification.details}
            </div>
          )}
        </div>
        <div className="ml-4 flex-shrink-0">
          <button
            onClick={handleRemove}
            className={`inline-flex ${colors.text} hover:opacity-75 transition`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      {/* Barre de progression pour les notifications avec durée */}
      {notification.duration > 0 && (
        <div className="mt-3 w-full bg-gray-200 rounded-full h-1">
          <div 
            className="bg-current h-1 rounded-full transition-all ease-linear"
            style={{
              width: '100%',
              animation: `shrink ${notification.duration}ms linear forwards`
            }}
          />
        </div>
      )}
    </div>
  )
}

// Composant principal du système de notifications
function NotificationSystem() {
  const [notifications, setNotifications] = useState([])

  const addNotification = (notification) => {
    const id = Date.now() + Math.random()
    const newNotification = {
      id,
      duration: 5000, // 5 secondes par défaut
      ...notification
    }
    
    setNotifications(prev => [...prev, newNotification])
    return id
  }

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  // Méthodes de convenance
  const success = (message, options = {}) => {
    return addNotification({
      type: 'success',
      message,
      ...options
    })
  }

  const error = (message, options = {}) => {
    return addNotification({
      type: 'error',
      message,
      duration: 7000, // Plus long pour les erreurs
      ...options
    })
  }

  const warning = (message, options = {}) => {
    return addNotification({
      type: 'warning',
      message,
      duration: 6000,
      ...options
    })
  }

  const info = (message, options = {}) => {
    return addNotification({
      type: 'info',
      message,
      ...options
    })
  }

  const download = (message, options = {}) => {
    return addNotification({
      type: 'download',
      message,
      ...options
    })
  }

  const user = (message, options = {}) => {
    return addNotification({
      type: 'user',
      message,
      ...options
    })
  }

  const file = (message, options = {}) => {
    return addNotification({
      type: 'file',
      message,
      ...options
    })
  }

  const email = (message, options = {}) => {
    return addNotification({
      type: 'email',
      message,
      ...options
    })
  }

  const security = (message, options = {}) => {
    return addNotification({
      type: 'security',
      message,
      duration: 8000,
      ...options
    })
  }

  const value = {
    addNotification,
    removeNotification,
    clearAll,
    success,
    error,
    warning,
    info,
    download,
    user,
    file,
    email,
    security
  }

  return (
    <NotificationContext.Provider value={value}>
      {/* Container des notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {notifications.map(notification => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRemove={removeNotification}
          />
        ))}
        
        {/* Bouton pour effacer toutes les notifications */}
        {notifications.length > 1 && (
          <button
            onClick={clearAll}
            className="w-full px-3 py-1 text-xs bg-gray-600 text-white rounded hover:bg-gray-700 transition"
          >
            Effacer tout ({notifications.length})
          </button>
        )}
      </div>
      
      {/* Styles CSS pour l'animation de la barre de progression */}
      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </NotificationContext.Provider>
  )
}

// Provider pour l'application
export function NotificationProvider({ children }) {
  return (
    <>
      <NotificationSystem />
      {children}
    </>
  )
}

export default NotificationProvider
