import { useState, useEffect } from 'react'
import { CheckCircle, X, Copy, Mail, User, Key, Eye, EyeOff } from 'lucide-react'

function AccountCreatedModal({ isOpen, onClose, userData }) {
  const [isVisible, setIsVisible] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
    }
  }, [isOpen])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  if (!isOpen || !userData) return null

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
          relative w-full max-w-2xl transform rounded-lg shadow-xl transition-all duration-300
          ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
          bg-white border-2 border-green-200
        `}>
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-green-50">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="text-lg font-semibold text-green-900">
                  Compte Étudiant Créé avec Succès !
                </h3>
                <p className="text-sm text-green-700">
                  L'étudiant peut maintenant accéder à son espace
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Student Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Informations de l'étudiant
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div><strong>Nom complet :</strong> {userData.firstName} {userData.lastName}</div>
                <div><strong>Email :</strong> {userData.email}</div>
                <div><strong>Département :</strong> {userData.faculty}</div>
                <div><strong>Programme :</strong> {userData.program}</div>
                <div><strong>Type :</strong> 
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                    userData.studentType === 'boursier' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {userData.studentType === 'boursier' ? 'Boursier de l\'État' : 'Inscription Privée'}
                  </span>
                </div>
                <div><strong>Statut :</strong> 
                  <span className="ml-2 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Actif
                  </span>
                </div>
              </div>
            </div>

            {/* Login Credentials */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                <Key className="h-5 w-5 mr-2" />
                Identifiants de connexion
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-blue-800 mb-1">
                    Email de connexion
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 p-2 bg-white rounded border text-sm font-mono">
                      {userData.email}
                    </div>
                    <button
                      onClick={() => copyToClipboard(userData.email)}
                      className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                      title="Copier l'email"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-blue-800 mb-1">
                    Mot de passe par défaut
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 p-2 bg-white rounded border text-sm font-mono">
                      {showPassword ? userData.password : '••••••••'}
                    </div>
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
                      title={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                    <button
                      onClick={() => copyToClipboard(userData.password)}
                      className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                      title="Copier le mot de passe"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              {copied && (
                <div className="mt-2 text-sm text-green-600 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Copié dans le presse-papiers !
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h5 className="font-medium text-yellow-900 mb-2">Instructions importantes :</h5>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• L'étudiant peut maintenant se connecter avec ces identifiants</li>
                <li>• Il est recommandé de changer le mot de passe lors de la première connexion</li>
                <li>• Ces informations seront envoyées par email à l'étudiant</li>
                <li>• Le compte est immédiatement actif et accessible</li>
              </ul>
            </div>

            {/* Next Steps */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h5 className="font-medium text-green-900 mb-2">Prochaines étapes :</h5>
              <div className="text-sm text-green-800 space-y-1">
                <p>1. L'étudiant reçoit un email avec ses identifiants</p>
                <p>2. Il peut se connecter sur <strong>http://localhost:3001/login</strong></p>
                <p>3. Il accède à son tableau de bord étudiant</p>
                <p>4. Il peut consulter son calendrier et ses notes</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Compte créé le {new Date().toLocaleString('fr-FR')}
              </div>
              <button
                onClick={handleClose}
                className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountCreatedModal

