import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

function RegistrationStatusCheck({ user, children }) {
  const navigate = useNavigate()
  const [registrationStatus, setRegistrationStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user && user.role === 'student') {
      checkRegistrationStatus()
    } else {
      setLoading(false)
    }
  }, [user])

  const checkRegistrationStatus = async () => {
    try {
      console.log('Vérification du statut pour l\'utilisateur:', user)
      
      // Vérifier d'abord si l'utilisateur a un statut dans ses données
      if (user && user.status) {
        console.log('Statut utilisateur trouvé:', user.status)
        if (user.status === 'active') {
          setRegistrationStatus('approved')
        } else if (user.status === 'blocked') {
          setRegistrationStatus('rejected')
        } else {
          setRegistrationStatus('pending')
        }
        return
      }
      
      // Si pas de statut utilisateur, vérifier dans les inscriptions
      const pendingRegistration = localStorage.getItem('pendingRegistration')
      
      if (pendingRegistration) {
        const registrationData = JSON.parse(pendingRegistration)
        console.log('Statut d\'inscription trouvé:', registrationData.status)
        setRegistrationStatus(registrationData.status)
      } else {
        // Vérifier dans toutes les inscriptions
        const allRegistrations = JSON.parse(localStorage.getItem('allRegistrations') || '[]')
        const userRegistration = allRegistrations.find(reg => reg.email === user.email)
        
        if (userRegistration) {
          console.log('Inscription trouvée pour l\'utilisateur:', userRegistration.status)
          setRegistrationStatus(userRegistration.status)
        } else {
          // Simuler un statut approuvé pour les comptes de démo
          console.log('Aucune inscription trouvée, statut approuvé par défaut')
          setRegistrationStatus('approved')
        }
      }
    } catch (error) {
      console.error('Erreur lors de la vérification du statut:', error)
      setRegistrationStatus('unknown')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Vérification du statut d'inscription...</p>
        </div>
      </div>
    )
  }

  // Si l'utilisateur n'est pas étudiant, laisser passer
  if (!user || user.role !== 'student') {
    return children
  }

  // Si l'inscription est approuvée, laisser passer
  if (registrationStatus === 'approved') {
    return children
  }

  // Si l'inscription est en attente ou refusée, afficher le message approprié
  if (registrationStatus === 'pending' || registrationStatus === 'rejected') {
    const statusInfo = getStatusInfo(registrationStatus)
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <statusInfo.icon className={`h-16 w-16 mx-auto mb-6 ${statusInfo.color}`} />
          
          <h1 className={`text-2xl font-bold mb-4 ${statusInfo.color}`}>
            {statusInfo.title}
          </h1>
          
          <p className="text-gray-600 mb-6">
            {statusInfo.description}
          </p>
          
          <div className="space-y-3">
            {registrationStatus === 'pending' && (
              <button
                onClick={() => navigate('/registration-status')}
                className="w-full btn-primary"
              >
                Vérifier le statut
              </button>
            )}
            
            {registrationStatus === 'rejected' && (
              <button
                onClick={() => navigate('/register')}
                className="w-full btn-primary"
              >
                Nouvelle inscription
              </button>
            )}
            
            <button
              onClick={() => navigate('/')}
              className="w-full btn-secondary"
            >
              Retour à l'accueil
            </button>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Besoin d'aide ? Contactez l'administration au{' '}
              <a href="tel:+224627997235" className="text-primary-600 hover:underline">
                +224 627 99 72 35
              </a>
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Si le statut est inconnu, afficher un message d'erreur
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-6" />
        
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Statut d'inscription inconnu
        </h1>
        
        <p className="text-gray-600 mb-6">
          Nous n'avons pas pu vérifier le statut de votre inscription. 
          Veuillez contacter l'administration.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => navigate('/registration-status')}
            className="w-full btn-primary"
          >
            Vérifier le statut
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full btn-secondary"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  )
}

function getStatusInfo(status) {
  switch (status) {
    case 'pending':
      return {
        icon: Clock,
        color: 'text-yellow-600',
        title: 'Inscription en Attente',
        description: 'Votre inscription est en cours d\'examen par la direction générale. Vous recevrez un email de confirmation une fois validée.'
      }
    case 'rejected':
      return {
        icon: XCircle,
        color: 'text-red-600',
        title: 'Inscription Refusée',
        description: 'Votre inscription n\'a pas pu être validée. Veuillez contacter l\'administration pour plus d\'informations.'
      }
    default:
      return {
        icon: AlertCircle,
        color: 'text-gray-600',
        title: 'Statut Inconnu',
        description: 'Impossible de déterminer le statut de votre inscription.'
      }
  }
}

export default RegistrationStatusCheck
