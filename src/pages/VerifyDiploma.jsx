import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import { 
  GraduationCap, 
  Shield, 
  Search,
  CheckCircle,
  XCircle,
  FileText,
  User,
  Calendar,
  Award
} from 'lucide-react'

function VerifyDiploma() {
  const navigate = useNavigate()
  const [diplomaNumber, setDiplomaNumber] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [result, setResult] = useState(null)

  // Base de données de diplômes (en production, ceci serait dans Firebase/Backend)
  const diplomasDatabase = {
    'IST2024001': {
      valid: true,
      studentName: 'Aminata Diallo',
      department: 'Génie Informatique',
      degreeType: 'Licence Professionnelle',
      graduationDate: '15 Juillet 2024',
      grade: 'Mention Très Bien',
      diplomaNumber: 'IST2024001',
      issueDate: '20 Juillet 2024'
    },
    'IST2024002': {
      valid: true,
      studentName: 'Mohamed Camara',
      department: 'Instrumentation et Mesures Physiques',
      degreeType: 'DUT',
      graduationDate: '10 Juillet 2024',
      grade: 'Mention Bien',
      diplomaNumber: 'IST2024002',
      issueDate: '18 Juillet 2024'
    },
    'IST2023045': {
      valid: true,
      studentName: 'Fatoumata Bah',
      department: 'Technique de Laboratoires Bio/Chimie',
      degreeType: 'Licence Professionnelle',
      graduationDate: '20 Juin 2023',
      grade: 'Mention Assez Bien',
      diplomaNumber: 'IST2023045',
      issueDate: '25 Juin 2023'
    }
  }

  const handleVerify = (e) => {
    e.preventDefault()
    setVerifying(true)
    
    // Simuler une vérification (en production, appel API)
    setTimeout(() => {
      const diploma = diplomasDatabase[diplomaNumber.toUpperCase().trim()]
      
      if (diploma) {
        setResult({
          valid: true,
          ...diploma
        })
      } else {
        setResult({
          valid: false,
          message: 'Diplôme non trouvé dans notre base de données. Veuillez vérifier le numéro saisi ou contacter l\'administration.'
        })
      }
      
      setVerifying(false)
    }, 1500)
  }

  const resetSearch = () => {
    setDiplomaNumber('')
    setResult(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader currentPage="verify" />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Vérification d'Authenticité de Diplôme
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Vérifiez l'authenticité d'un diplôme délivré par l'Institut Supérieur de Technologie
          </p>
        </div>
      </div>

      {/* Verification Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {!result ? (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Search className="h-8 w-8 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Entrez le numéro du diplôme
              </h2>
              <p className="text-gray-600">
                Le numéro de diplôme se trouve en haut à droite du document officiel
              </p>
            </div>

            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Numéro de Diplôme *
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={diplomaNumber}
                    onChange={(e) => setDiplomaNumber(e.target.value)}
                    className="pl-10 w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent uppercase"
                    placeholder="Ex: IST2024001"
                    required
                  />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Format : IST + Année + Numéro (ex: IST2024001)
                </p>
              </div>

              <button
                type="submit"
                disabled={verifying || !diplomaNumber}
                className={`w-full flex items-center justify-center px-8 py-4 text-lg font-medium rounded-lg transition ${
                  verifying || !diplomaNumber
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {verifying ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Vérification en cours...
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5 mr-2" />
                    Vérifier le Diplôme
                  </>
                )}
              </button>
            </form>

            {/* Info Section */}
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Shield className="h-5 w-5 text-blue-600 mr-2" />
                Pourquoi vérifier ?
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Confirmer l'authenticité d'un diplôme présenté</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Lutter contre la fraude documentaire</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Accès instantané 24/7</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8">
            {result.valid ? (
              <>
                {/* Valid Diploma */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-green-600 mb-2">
                    Diplôme Authentique
                  </h2>
                  <p className="text-gray-600">
                    Ce diplôme a été vérifié avec succès dans notre base de données
                  </p>
                </div>

                {/* Diploma Details */}
                <div className="border-2 border-green-200 rounded-lg p-6 mb-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <User className="h-4 w-4 mr-2" />
                        Nom du Diplômé
                      </div>
                      <div className="text-lg font-semibold text-gray-900">{result.studentName}</div>
                    </div>

                    <div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <FileText className="h-4 w-4 mr-2" />
                        Numéro de Diplôme
                      </div>
                      <div className="text-lg font-semibold text-gray-900">{result.diplomaNumber}</div>
                    </div>

                    <div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <GraduationCap className="h-4 w-4 mr-2" />
                        Département
                      </div>
                      <div className="text-lg font-semibold text-gray-900">{result.department}</div>
                    </div>

                    <div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Award className="h-4 w-4 mr-2" />
                        Type de Diplôme
                      </div>
                      <div className="text-lg font-semibold text-gray-900">{result.degreeType}</div>
                    </div>

                    <div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Calendar className="h-4 w-4 mr-2" />
                        Date d'Obtention
                      </div>
                      <div className="text-lg font-semibold text-gray-900">{result.graduationDate}</div>
                    </div>

                    <div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Award className="h-4 w-4 mr-2" />
                        Mention
                      </div>
                      <div className="text-lg font-semibold text-gray-900">{result.grade}</div>
                    </div>
                  </div>
                </div>

                <div className="text-center text-sm text-gray-600 mb-6">
                  <p>Diplôme émis le {result.issueDate}</p>
                  <p className="mt-1">Institut Supérieur de Technologie - Conakry, Guinée</p>
                </div>
              </>
            ) : (
              <>
                {/* Invalid Diploma */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
                    <XCircle className="h-12 w-12 text-red-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-red-600 mb-2">
                    Diplôme Non Trouvé
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    {result.message}
                  </p>
                </div>

                <div className="border-2 border-red-200 rounded-lg p-6 mb-6 bg-red-50">
                  <h3 className="font-semibold text-gray-900 mb-3">Que faire ?</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Vérifiez que le numéro est correct</li>
                    <li>• Contactez le service des diplômes : <a href="tel:+224123456789" className="text-primary-600 hover:underline">+224 123 456 789</a></li>
                    <li>• Écrivez-nous : <a href="mailto:diplomes@ist.edu" className="text-primary-600 hover:underline">diplomes@ist.edu</a></li>
                  </ul>
                </div>
              </>
            )}

            <button
              onClick={resetSearch}
              className="w-full px-8 py-4 text-lg font-medium bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
            >
              Vérifier un Autre Diplôme
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Institut Supérieur de Technologie. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}

export default VerifyDiploma

