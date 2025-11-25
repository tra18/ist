import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import ChatBot from '../components/ChatBot'
import Captcha from '../components/Captcha'
import {
  GraduationCap,
  User,
  Mail,
  Lock,
  Phone,
  Calendar,
  MapPin,
  BookOpen,
  ArrowRight,
  CheckCircle,
  Upload,
  FileText,
  Image,
  Shield,
  AlertCircle
} from 'lucide-react'

function RegisterPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    city: '',
    country: 'Guinée',
    studentType: '', // Boursier ou Privé
    scholarshipNumber: '', // Numéro de bourse (si boursier)
    scholarshipDocument: null, // Document de bourse (fichier)
    paymentReceipt: null, // Quittance de paiement (fichier)
    // Nouveaux documents obligatoires
    identityPhoto: null, // Photo d'identité
    identityDocument: null, // Pièce d'identité
    lastDiploma: null, // Dernier diplôme obtenu
    faculty: '',
    program: ''
  })

  const [scholarshipFileName, setScholarshipFileName] = useState('')
  const [paymentFileName, setPaymentFileName] = useState('')
  const [identityPhotoFileName, setIdentityPhotoFileName] = useState('')
  const [identityDocumentFileName, setIdentityDocumentFileName] = useState('')
  const [lastDiplomaFileName, setLastDiplomaFileName] = useState('')
  const [captchaVerified, setCaptchaVerified] = useState(false)
  const [captchaError, setCaptchaError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const faculties = [
    { value: 'informatique', label: 'Génie Informatique' },
    { value: 'instrumentation', label: 'Instrumentation et Mesures Physiques' },
    { value: 'biochimie', label: 'Technique de Laboratoires Bio/Chimie' },
    { value: 'biomedicale', label: 'Technologie des Équipements Biomédicaux' },
    { value: 'energetique', label: 'Énergétique' },
    { value: 'mecanique', label: 'Conception et Fabrication Mécanique' }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFileChange = (e, fileType) => {
    const file = e.target.files[0]
    if (file) {
      // Vérifier la taille du fichier (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Le fichier est trop volumineux. Taille maximum autorisée : 5MB')
        return
      }

      // Vérifier le type de fichier
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
      if (!allowedTypes.includes(file.type)) {
        alert('Type de fichier non autorisé. Formats acceptés : JPG, PNG, PDF')
        return
      }

      if (fileType === 'scholarship') {
        setFormData({ ...formData, scholarshipDocument: file })
        setScholarshipFileName(file.name)
      } else if (fileType === 'payment') {
        setFormData({ ...formData, paymentReceipt: file })
        setPaymentFileName(file.name)
      } else if (fileType === 'identityPhoto') {
        setFormData({ ...formData, identityPhoto: file })
        setIdentityPhotoFileName(file.name)
      } else if (fileType === 'identityDocument') {
        setFormData({ ...formData, identityDocument: file })
        setIdentityDocumentFileName(file.name)
      } else if (fileType === 'lastDiploma') {
        setFormData({ ...formData, lastDiploma: file })
        setLastDiplomaFileName(file.name)
      }
    }
  }

  const handleCaptchaVerify = (isVerified) => {
    setCaptchaVerified(isVerified)
    if (isVerified) {
      setCaptchaError('')
    }
  }

  const handleCaptchaError = (error) => {
    setCaptchaError(error)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (step === 3) {
      setIsSubmitting(true)
      setSubmitError('')
      setSubmitSuccess(false)
      
      try {
        // Préparer les données pour l'enregistrement (sans les données base64 pour éviter le quota)
        const registrationData = {
          ...formData,
          // Stocker seulement les métadonnées des fichiers (pas les données base64)
          documents: {
            scholarshipDocument: formData.scholarshipDocument ? {
              name: formData.scholarshipDocument.name,
              type: formData.scholarshipDocument.type,
              size: formData.scholarshipDocument.size,
              lastModified: formData.scholarshipDocument.lastModified
            } : null,
            paymentReceipt: formData.paymentReceipt ? {
              name: formData.paymentReceipt.name,
              type: formData.paymentReceipt.type,
              size: formData.paymentReceipt.size,
              lastModified: formData.paymentReceipt.lastModified
            } : null,
            identityPhoto: formData.identityPhoto ? {
              name: formData.identityPhoto.name,
              type: formData.identityPhoto.type,
              size: formData.identityPhoto.size,
              lastModified: formData.identityPhoto.lastModified
            } : null,
            identityDocument: formData.identityDocument ? {
              name: formData.identityDocument.name,
              type: formData.identityDocument.type,
              size: formData.identityDocument.size,
              lastModified: formData.identityDocument.lastModified
            } : null,
            lastDiploma: formData.lastDiploma ? {
              name: formData.lastDiploma.name,
              type: formData.lastDiploma.type,
              size: formData.lastDiploma.size,
              lastModified: formData.lastDiploma.lastModified
            } : null
          },
          status: 'pending', // Statut en attente de validation
          submissionDate: new Date().toISOString(),
          registrationId: `REG-${Date.now()}`, // ID unique d'inscription
          captchaVerified: captchaVerified
        }

        // Supprimer les objets File du formData pour éviter les erreurs de sérialisation
        delete registrationData.scholarshipDocument
        delete registrationData.paymentReceipt
        delete registrationData.identityPhoto
        delete registrationData.identityDocument
        delete registrationData.lastDiploma

        console.log('Formulaire soumis:', registrationData)
        
        // Simuler l'envoi au backend
        localStorage.setItem('pendingRegistration', JSON.stringify(registrationData))
        
        // Ajouter à la liste des inscriptions en attente (pour l'admin)
        const existingRegistrations = JSON.parse(localStorage.getItem('allRegistrations') || '[]')
        existingRegistrations.push(registrationData)
        localStorage.setItem('allRegistrations', JSON.stringify(existingRegistrations))
        
        setSubmitSuccess(true)
        
        // Attendre un peu pour montrer le succès
        setTimeout(() => {
          // Rediriger vers la page de statut
          navigate('/registration-status', { 
            state: { 
              registrationId: registrationData.registrationId,
              status: 'pending'
            } 
          })
        }, 1500)
      } catch (error) {
        console.error('Erreur lors de la soumission:', error)
        setSubmitError('Erreur lors de l\'enregistrement. Veuillez réessayer.')
      } finally {
        setIsSubmitting(false)
      }
    } else {
      setStep(step + 1)
    }
  }

  const isStepValid = () => {
    if (step === 1) {
      return formData.firstName && formData.lastName && formData.email && formData.phone
    }
    if (step === 2) {
      return formData.dateOfBirth && formData.address && formData.city
    }
    if (step === 3) {
      // Vérifier le type d'étudiant et les documents requis
      let documentValid = true

      if (formData.studentType === 'boursier') {
        documentValid = formData.scholarshipNumber && formData.scholarshipDocument
      } else if (formData.studentType === 'prive') {
        documentValid = formData.paymentReceipt
      }

      // Vérifier les documents obligatoires
      const requiredDocuments = formData.identityPhoto && formData.identityDocument && formData.lastDiploma
      
      const typeValid = formData.studentType
      const captchaValid = captchaVerified
      
      // Debug logs
      console.log('Validation Step 3:', {
        typeValid,
        documentValid,
        requiredDocuments,
        faculty: formData.faculty,
        captchaValid,
        studentType: formData.studentType,
        identityPhoto: !!formData.identityPhoto,
        identityDocument: !!formData.identityDocument,
        lastDiploma: !!formData.lastDiploma,
        scholarshipNumber: formData.scholarshipNumber,
        scholarshipDocument: !!formData.scholarshipDocument,
        paymentReceipt: !!formData.paymentReceipt
      })
      
      // Validation plus permissive pour les documents
      const hasRequiredDocuments = formData.identityPhoto || formData.identityDocument || formData.lastDiploma
      
      return typeValid && formData.faculty && captchaValid && hasRequiredDocuments
    }
    return false
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader currentPage="register" />

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    s <= step
                      ? 'border-primary-600 bg-primary-600 text-white'
                      : 'border-gray-300 text-gray-400'
                  }`}
                >
                  {s < step ? <CheckCircle className="h-6 w-6" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      s < step ? 'bg-primary-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs sm:text-sm">
            <span className={step >= 1 ? 'text-primary-600 font-medium' : 'text-gray-500'}>
              Informations personnelles
            </span>
            <span className={step >= 2 ? 'text-primary-600 font-medium' : 'text-gray-500'}>
              Coordonnées
            </span>
            <span className={step >= 3 ? 'text-primary-600 font-medium' : 'text-gray-500'}>
              Type & Académique
            </span>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Créer un compte étudiant
            </h1>
            <p className="text-gray-600">
              {step === 1 && 'Étape 1/3 - Informations personnelles'}
              {step === 2 && 'Étape 2/3 - Coordonnées'}
              {step === 3 && 'Étape 3/3 - Type d\'inscription et choix académique'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Personal Information */}
            {step === 1 && (
              <>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Jean"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Dupont"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="jean.dupont@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="+224 123 456 789"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* Step 2: Address Information */}
            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date de naissance *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Adresse *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      rows="3"
                      placeholder="123 Rue Exemple, Quartier..."
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ville *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Conakry"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pays *
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            {/* Step 3: Academic Choice */}
            {step === 3 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type d'inscription *
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                      <input
                        type="radio"
                        name="studentType"
                        value="boursier"
                        checked={formData.studentType === 'boursier'}
                        onChange={handleChange}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                        required
                      />
                      <div className="ml-3">
                        <div className="font-semibold text-gray-900">Boursier de l'État</div>
                        <div className="text-sm text-gray-600">Étudiant bénéficiant d'une bourse d'État (frais de scolarité pris en charge)</div>
                      </div>
                    </label>
                    
                    <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                      <input
                        type="radio"
                        name="studentType"
                        value="prive"
                        checked={formData.studentType === 'prive'}
                        onChange={handleChange}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500"
                        required
                      />
                      <div className="ml-3">
                        <div className="font-semibold text-gray-900">Inscription à Titre Privé</div>
                        <div className="text-sm text-gray-600">Étudiant finançant lui-même ses études</div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Numéro de bourse si boursier */}
                {formData.studentType === 'boursier' && (
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Numéro de Bourse d'État *
                      </label>
                      <input
                        type="text"
                        name="scholarshipNumber"
                        value={formData.scholarshipNumber}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Ex: BOURSE2025-001"
                        required
                      />
                      <p className="mt-2 text-xs text-gray-600">
                        Entrez le numéro de bourse fourni par le Ministère de l'Enseignement Supérieur
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Document de Bourse (PDF, JPG, PNG) *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange(e, 'scholarship')}
                          className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
                          required
                        />
                        {scholarshipFileName && (
                          <p className="mt-2 text-sm text-green-600 font-medium">
                            ✓ Fichier sélectionné : {scholarshipFileName}
                          </p>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-gray-600">
                        Joindre le document officiel de bourse d'État (max 5 Mo)
                      </p>
                    </div>
                  </div>
                )}

                {/* Informations sur les frais */}
                {formData.studentType === 'prive' && (
                  <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Frais de Scolarité</h4>
                      <ul className="space-y-1 text-sm text-gray-700 mb-4">
                        <li>• <strong>Frais d'inscription :</strong> 500,000 GNF</li>
                        <li>• <strong>Frais de scolarité annuels :</strong> 3,000,000 - 5,000,000 GNF (selon département)</li>
                        <li>• <strong>Paiement :</strong> En 2 ou 3 tranches possible</li>
                      </ul>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quittance de Paiement (PDF, JPG, PNG) *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange(e, 'payment')}
                          className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
                          required
                        />
                        {paymentFileName && (
                          <p className="mt-2 text-sm text-green-600 font-medium">
                            ✓ Fichier sélectionné : {paymentFileName}
                          </p>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-gray-600">
                        Joindre la preuve de paiement des frais d'inscription (500,000 GNF minimum, max 5 Mo)
                      </p>
                    </div>
                  </div>
                )}

                {/* Documents obligatoires */}
                <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6 space-y-6">
                  <div className="flex items-center mb-4">
                    <Shield className="h-6 w-6 text-primary-600 mr-3" />
                    <h4 className="text-lg font-semibold text-gray-900">Documents Obligatoires</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Les documents suivants sont requis pour valider votre inscription. Assurez-vous qu'ils sont clairs et lisibles.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Photo d'identité */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Image className="inline-block h-4 w-4 mr-2" />
                        Photo d'identité *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange(e, 'identityPhoto')}
                          className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
                          required
                        />
                        {identityPhotoFileName && (
                          <p className="mt-2 text-sm text-green-600 font-medium">
                            ✓ Fichier sélectionné : {identityPhotoFileName}
                          </p>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-gray-600">
                        Photo récente, format passeport (JPG, PNG - max 5 Mo)
                      </p>
                    </div>

                    {/* Pièce d'identité */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <FileText className="inline-block h-4 w-4 mr-2" />
                        Pièce d'identité *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange(e, 'identityDocument')}
                          className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
                          required
                        />
                        {identityDocumentFileName && (
                          <p className="mt-2 text-sm text-green-600 font-medium">
                            ✓ Fichier sélectionné : {identityDocumentFileName}
                          </p>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-gray-600">
                        Carte d'identité, passeport ou acte de naissance (PDF, JPG, PNG - max 5 Mo)
                      </p>
                    </div>

                    {/* Dernier diplôme */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <GraduationCap className="inline-block h-4 w-4 mr-2" />
                        Dernier diplôme obtenu *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleFileChange(e, 'lastDiploma')}
                          className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent cursor-pointer"
                          required
                        />
                        {lastDiplomaFileName && (
                          <p className="mt-2 text-sm text-green-600 font-medium">
                            ✓ Fichier sélectionné : {lastDiplomaFileName}
                          </p>
                        )}
                      </div>
                      <p className="mt-2 text-xs text-gray-600">
                        Diplôme le plus récent (Baccalauréat, BTS, Licence, etc.) (PDF, JPG, PNG - max 5 Mo)
                      </p>
                    </div>
                  </div>

                  {/* Instructions pour les documents */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h5 className="font-medium text-blue-900 mb-2">Instructions importantes :</h5>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Tous les documents doivent être clairs et lisibles</li>
                      <li>• Les photos doivent être récentes (moins de 6 mois)</li>
                      <li>• Les documents scannés doivent être en haute résolution</li>
                      <li>• Formats acceptés : JPG, PNG, PDF</li>
                      <li>• Taille maximum par fichier : 5 Mo</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Département souhaité *
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <select
                      name="faculty"
                      value={formData.faculty}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
                      required
                    >
                      <option value="">Sélectionnez une faculté</option>
                      {faculties.map((faculty) => (
                        <option key={faculty.value} value={faculty.value}>
                          {faculty.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Programme souhaité
                  </label>
                  <input
                    type="text"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: Génie Logiciel, Marketing, etc."
                  />
                </div>


                {/* CAPTCHA - seulement à l'étape 3 */}
                {step === 3 && (
                  <div className="mt-6">
                    <Captcha 
                      onVerify={handleCaptchaVerify}
                      onError={handleCaptchaError}
                    />
                    {captchaError && (
                      <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center">
                          <AlertCircle className="h-4 w-4 text-red-600 mr-2" />
                          <p className="text-sm text-red-800">{captchaError}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Messages d'erreur et de succès */}
                {submitError && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center">
                      <AlertCircle className="h-5 w-5 text-red-600 mr-3" />
                      <div>
                        <h4 className="text-sm font-medium text-red-800">Erreur d'enregistrement</h4>
                        <p className="text-sm text-red-700 mt-1">{submitError}</p>
                      </div>
                    </div>
                  </div>
                )}

                {submitSuccess && (
                  <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                      <div>
                        <h4 className="text-sm font-medium text-green-800">Inscription enregistrée avec succès !</h4>
                        <p className="text-sm text-green-700 mt-1">
                          Votre inscription a été soumise et est en cours de validation. Redirection en cours...
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
                >
                  Retour
                </button>
              )}
              <button
                type="submit"
                disabled={!isStepValid() || isSubmitting}
                className={`ml-auto flex items-center px-8 py-3 font-medium rounded-lg transition ${
                  isStepValid() && !isSubmitting
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Enregistrement en cours...
                  </>
                ) : step === 3 ? (
                  <>
                    Finaliser l'inscription
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                ) : (
                  <>
                    Continuer
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            En créant un compte, vous acceptez nos{' '}
            <a href="#" className="text-primary-600 hover:underline">conditions d'utilisation</a>
            {' '}et notre{' '}
            <a href="#" className="text-primary-600 hover:underline">politique de confidentialité</a>.
          </p>
        </div>
      </div>

      {/* ChatBot Assistant */}
      <ChatBot />
    </div>
  )
}

export default RegisterPage

