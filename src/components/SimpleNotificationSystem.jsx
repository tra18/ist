import { useState, useEffect, createContext, useContext } from 'react'
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react'

// Context pour les notifications
const NotificationContext = createContext()

// Hook pour utiliser les notifications
export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    // Retourner des fonctions par défaut si le context n'est pas disponible
    return {
      success: (message) => console.log('SUCCESS:', message),
      error: (message) => console.log('ERROR:', message),
      warning: (message) => console.log('WARNING:', message),
      info: (message) => console.log('INFO:', message),
      download: (message) => console.log('DOWNLOAD:', message),
      user: (message) => console.log('USER:', message),
      file: (message) => console.log('FILE:', message),
      email: (message) => console.log('EMAIL:', message),
      security: (message) => console.log('SECURITY:', message)
    }
  }
  return context
}

// Composant de notification individuelle
function NotificationItem({ notification, onRemove }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Animation d'entrée
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Auto-suppression après la durée spécifiée
    if (notification.duration > 0) {
      const timer = setTimeout(() => {
        onRemove(notification.id)
      }, notification.duration)
      return () => clearTimeout(timer)
    }
  }, [notification.duration, notification.id, onRemove])

  const handleRemove = () => {
    onRemove(notification.id)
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
      default:
        return <Info className="h-5 w-5 text-blue-600" />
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
      default:
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-800',
          title: 'text-blue-900'
        }
    }
  }

  const colors = getColorClasses()

  return (
    <div className={`
      transform transition-all duration-300 ease-in-out
      ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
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
    </div>
  )
}

// Composant principal du système de notifications
function SimpleNotificationSystem() {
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
      type: 'info',
      message,
      ...options
    })
  }

  const user = (message, options = {}) => {
    return addNotification({
      type: 'success',
      message,
      ...options
    })
  }

  const file = (message, options = {}) => {
    return addNotification({
      type: 'info',
      message,
      ...options
    })
  }

  const email = (message, options = {}) => {
    return addNotification({
      type: 'info',
      message,
      ...options
    })
  }

  const security = (message, options = {}) => {
    return addNotification({
      type: 'error',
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
    </NotificationContext.Provider>
  )
}

// Provider pour l'application
export function NotificationProvider({ children }) {
  return (
    <>
      <SimpleNotificationSystem />
      {children}
    </>
  )
}

export default NotificationProvider

