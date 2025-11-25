import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import ChatBot from '../components/ChatBot'
import {
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  Mail,
  Phone,
  Calendar,
  User,
  GraduationCap,
  AlertCircle,
  RefreshCw
} from 'lucide-react'

function RegistrationStatusPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [registrationData, setRegistrationData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Récupérer les données d'inscription depuis localStorage ou l'état de navigation
    const stateData = location.state
    const localData = localStorage.getItem('pendingRegistration')
    
    if (stateData) {
      // Si on a un registrationId dans l'état, chercher dans toutes les inscriptions
      if (stateData.registrationId) {
        try {
          const allRegistrations = JSON.parse(localStorage.getItem('allRegistrations') || '[]')
          const foundRegistration = allRegistrations.find(reg => reg.registrationId === stateData.registrationId)
          if (foundRegistration) {
            setRegistrationData(foundRegistration)
          } else {
            setRegistrationData(stateData)
          }
        } catch (error) {
          console.error('Erreur lors de la recherche:', error)
          setRegistrationData(stateData)
        }
      } else {
        setRegistrationData(stateData)
      }
    } else if (localData) {
      try {
        const parsedData = JSON.parse(localData)
        setRegistrationData(parsedData)
      } catch (error) {
        console.error('Erreur lors du parsing des données:', error)
      }
    }
    
    setLoading(false)
  }, [location.state])

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          title: 'En Attente de Validation',
          description: 'Votre inscription a été soumise avec succès et est en cours d\'examen par la direction générale.',
          details: 'Vous recevrez un email de confirmation une fois votre dossier validé (délai moyen : 48-72h).'
        }
      case 'approved':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          title: 'Inscription Validée',
          description: 'Félicitations ! Votre inscription a été approuvée par la direction générale.',
          details: 'Vous pouvez maintenant vous connecter avec vos identifiants pour accéder à votre espace étudiant.'
        }
      case 'rejected':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          title: 'Inscription Refusée',
          description: 'Votre inscription n\'a pas pu être validée.',
          details: 'Veuillez contacter l\'administration pour plus d\'informations.'
        }
      default:
        return {
          icon: AlertCircle,
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          title: 'Statut Inconnu',
          description: 'Impossible de déterminer le statut de votre inscription.',
          details: 'Veuillez contacter l\'administration.'
        }
    }
  }

  const refreshStatus = () => {
    setLoading(true)
    // Simuler une vérification du statut
    setTimeout(() => {
      setLoading(false)
      // En production, ceci ferait un appel API pour vérifier le statut
    }, 1000)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Vérification du statut...</p>
        </div>
      </div>
    )
  }

  if (!registrationData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PublicHeader />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Aucune inscription trouvée
            </h1>
            <p className="text-gray-600 mb-6">
              Nous n'avons pas trouvé d'inscription associée à votre session.
            </p>
            <button
              onClick={() => navigate('/register')}
              className="btn-primary"
            >
              Créer une inscription
            </button>
          </div>
        </div>
        <ChatBot />
      </div>
    )
  }

  const statusInfo = getStatusInfo(registrationData.status)

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FileText className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">
            Statut de votre Inscription
          </h1>
          <p className="text-xl text-primary-100">
            Suivez l'avancement de votre demande d'inscription
          </p>
        </div>
      </div>

      {/* Status Card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className={`bg-white rounded-xl shadow-lg border-2 ${statusInfo.borderColor} overflow-hidden`}>
          {/* Status Header */}
          <div className={`${statusInfo.bgColor} p-6 border-b ${statusInfo.borderColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <statusInfo.icon className={`h-8 w-8 ${statusInfo.color} mr-4`} />
                <div>
                  <h2 className={`text-2xl font-bold ${statusInfo.color}`}>
                    {statusInfo.title}
                  </h2>
                  <p className="text-gray-600 mt-1">
                    ID d'inscription : {registrationData.registrationId}
                  </p>
                </div>
              </div>
              <button
                onClick={refreshStatus}
                disabled={loading}
                className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Actualiser
              </button>
            </div>
          </div>

          {/* Status Content */}
          <div className="p-6">
            <div className="mb-6">
              <p className="text-lg text-gray-700 mb-2">
                {statusInfo.description}
              </p>
              <p className="text-gray-600">
                {statusInfo.details}
              </p>
            </div>

            {/* Registration Details */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Détails de votre inscription
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center">
                  <User className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Nom complet</p>
                    <p className="font-medium">{registrationData.firstName} {registrationData.lastName}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{registrationData.email}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Téléphone</p>
                    <p className="font-medium">{registrationData.phone}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <GraduationCap className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Département</p>
                    <p className="font-medium">{registrationData.faculty}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Date de soumission</p>
                    <p className="font-medium">
                      {new Date(registrationData.submissionDate).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Type d'inscription</p>
                    <p className="font-medium">
                      {registrationData.studentType === 'boursier' ? 'Boursier de l\'État' : 'Inscription Privée'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              {registrationData.status === 'approved' && (
                <button
                  onClick={() => navigate('/login')}
                  className="btn-primary flex-1"
                >
                  Se connecter maintenant
                </button>
              )}
              
              {registrationData.status === 'pending' && (
                <button
                  onClick={() => navigate('/about')}
                  className="btn-secondary flex-1"
                >
                  En savoir plus sur l'IST
                </button>
              )}
              
              {registrationData.status === 'rejected' && (
                <button
                  onClick={() => navigate('/register')}
                  className="btn-primary flex-1"
                >
                  Nouvelle inscription
                </button>
              )}

              <button
                onClick={() => navigate('/')}
                className="btn-secondary flex-1"
              >
                Retour à l'accueil
              </button>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Besoin d'aide ?
          </h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Contact Administration</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p>📞 +224 627 99 72 35</p>
                <p>📧 contact@ist-mamou.edu.gn</p>
                <p>📍 Télico, Mamou, Guinée</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Horaires d'ouverture</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>Lundi - Vendredi : 8h00 - 17h00</p>
                <p>Samedi : 8h00 - 12h00</p>
                <p>Dimanche : Fermé</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ChatBot />
    </div>
  )
}

export default RegistrationStatusPage
