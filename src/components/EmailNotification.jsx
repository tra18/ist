import { useState } from 'react'
import { Mail, CheckCircle, XCircle, Clock } from 'lucide-react'

function EmailNotification({ registrationData, status, onClose }) {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(null)

  const getStatusInfo = (status) => {
    switch (status) {
      case 'approved':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          title: 'Inscription Approuvée',
          subject: 'Félicitations ! Votre inscription à l\'IST-Mamou a été approuvée',
          message: `Bonjour ${registrationData.firstName} ${registrationData.lastName},

Félicitations ! Votre inscription à l'Institut Supérieur de Technologie de Mamou a été approuvée par la direction générale.

Détails de votre inscription :
- Département : ${getFacultyLabel(registrationData.faculty)}
- Programme : ${registrationData.program}
- Type d'inscription : ${registrationData.studentType === 'boursier' ? 'Boursier de l\'État' : 'Inscription Privée'}
- ID d'inscription : ${registrationData.registrationId}

Vous pouvez maintenant vous connecter à votre espace étudiant avec vos identifiants.

Cordialement,
L'équipe de l'IST-Mamou`
        }
      case 'rejected':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          title: 'Inscription Refusée',
          subject: 'Statut de votre inscription à l\'IST-Mamou',
          message: `Bonjour ${registrationData.firstName} ${registrationData.lastName},

Nous vous informons que votre inscription à l'Institut Supérieur de Technologie de Mamou n'a pas pu être validée.

ID d'inscription : ${registrationData.registrationId}

Pour plus d'informations sur les raisons de ce refus et les possibilités de recours, veuillez contacter l'administration de l'IST-Mamou.

Contact :
- Téléphone : +224 627 99 72 35
- Email : contact@ist-mamou.edu.gn
- Adresse : Télico, Mamou, Guinée

Cordialement,
L'équipe de l'IST-Mamou`
        }
      default:
        return {
          icon: Clock,
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          title: 'Inscription en Attente',
          subject: 'Confirmation de réception de votre inscription à l\'IST-Mamou',
          message: `Bonjour ${registrationData.firstName} ${registrationData.lastName},

Nous accusons réception de votre inscription à l'Institut Supérieur de Technologie de Mamou.

Détails de votre inscription :
- Département : ${getFacultyLabel(registrationData.faculty)}
- Programme : ${registrationData.program}
- Type d'inscription : ${registrationData.studentType === 'boursier' ? 'Boursier de l\'État' : 'Inscription Privée'}
- ID d'inscription : ${registrationData.registrationId}

Votre dossier est actuellement en cours d'examen par la direction générale. Vous recevrez une réponse définitive dans les 48-72 heures.

Vous pouvez suivre le statut de votre inscription en visitant notre site web.

Cordialement,
L'équipe de l'IST-Mamou`
        }
    }
  }

  const getFacultyLabel = (faculty) => {
    const faculties = {
      'informatique': 'Génie Informatique',
      'instrumentation': 'Instrumentation et Mesures Physiques',
      'biochimie': 'Technique de Laboratoires Bio/Chimie',
      'biomedicale': 'Technologie des Équipements Biomédicaux',
      'energetique': 'Énergétique',
      'mecanique': 'Conception et Fabrication Mécanique'
    }
    return faculties[faculty] || faculty
  }

  const handleSendEmail = async () => {
    setSending(true)
    setError(null)

    try {
      const statusInfo = getStatusInfo(status)
      
      // En production, ceci ferait un appel API pour envoyer l'email
      // Pour la démo, on simule l'envoi
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log('Email envoyé:', {
        to: registrationData.email,
        subject: statusInfo.subject,
        message: statusInfo.message
      })
      
      setSent(true)
    } catch (err) {
      setError('Erreur lors de l\'envoi de l\'email')
    } finally {
      setSending(false)
    }
  }

  const statusInfo = getStatusInfo(status)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className={`p-6 border-b ${statusInfo.borderColor}`}>
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <statusInfo.icon className={`h-8 w-8 ${statusInfo.color} mr-4`} />
              <div>
                <h3 className={`text-lg font-semibold ${statusInfo.color}`}>
                  {statusInfo.title}
                </h3>
                <p className="text-gray-600">Notification par email</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Email Preview */}
          <div>
            <h4 className="text-md font-semibold text-gray-900 mb-3">Aperçu de l'email</h4>
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div>
                <p className="text-sm text-gray-600">Destinataire :</p>
                <p className="font-medium">{registrationData.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Objet :</p>
                <p className="font-medium">{statusInfo.subject}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Message :</p>
                <div className="bg-white rounded p-3 text-sm whitespace-pre-line">
                  {statusInfo.message}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              onClick={handleSendEmail}
              disabled={sending || sent}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
            >
              {sending ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Envoi en cours...
                </div>
              ) : sent ? (
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Email envoyé
                </div>
              ) : (
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  Envoyer l'email
                </div>
              )}
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center">
                <XCircle className="h-5 w-5 text-red-600 mr-2" />
                <p className="text-red-800">{error}</p>
              </div>
            </div>
          )}

          {sent && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                <p className="text-green-800">
                  L'email a été envoyé avec succès à {registrationData.email}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmailNotification

