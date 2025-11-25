import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import EmailNotification from '../../components/EmailNotification'
import AccountCreatedModal from '../../components/AccountCreatedModal'
import { useNotifications } from '../../components/SimpleNotificationSystem'
import { 
  downloadRegistrationDocument, 
  downloadAllDocuments, 
  downloadDocumentsAsZip,
  getDocumentIcon,
  getDocumentDisplayName,
  isDocumentAvailable,
  formatFileSize
} from '../../utils/fileDownload'
import {
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  FileText,
  Mail,
  Phone,
  Calendar,
  User,
  GraduationCap,
  Download,
  Search,
  Filter,
  Image
} from 'lucide-react'

function AdminRegistrations() {
  const navigate = useNavigate()
  const { success, error, info, download, user } = useNotifications()
  const [registrations, setRegistrations] = useState([])
  const [filteredRegistrations, setFilteredRegistrations] = useState([])
  const [selectedRegistration, setSelectedRegistration] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [showEmailNotification, setShowEmailNotification] = useState(false)
  const [emailNotificationData, setEmailNotificationData] = useState(null)
  const [accountCreatedData, setAccountCreatedData] = useState(null)
  const [showAccountCreatedModal, setShowAccountCreatedModal] = useState(false)

  // Données d'exemple (en production, ceci viendrait d'une API)
  const mockRegistrations = [
    {
      id: 'REG-1704067200000',
      firstName: 'Aminata',
      lastName: 'Diallo',
      email: 'aminata.diallo@email.com',
      phone: '+224 612 345 678',
      dateOfBirth: '2000-05-15',
      address: 'Quartier Télico',
      city: 'Mamou',
      country: 'Guinée',
      studentType: 'boursier',
      scholarshipNumber: 'BOURSE2025-001',
      faculty: 'informatique',
      program: 'Génie Logiciel',
      status: 'pending',
      submissionDate: '2024-01-01T10:30:00Z',
      documents: {
        scholarshipDocument: 'bourse_aminata.pdf',
        paymentReceipt: null,
        identityPhoto: 'photo_aminata.jpg',
        identityDocument: 'cni_aminata.pdf',
        lastDiploma: 'bac_aminata.pdf'
      }
    },
    {
      id: 'REG-1704067200001',
      firstName: 'Mohamed',
      lastName: 'Camara',
      email: 'mohamed.camara@email.com',
      phone: '+224 623 456 789',
      dateOfBirth: '1999-08-22',
      address: 'Quartier Centre',
      city: 'Mamou',
      country: 'Guinée',
      studentType: 'prive',
      scholarshipNumber: null,
      faculty: 'instrumentation',
      program: 'Instrumentation Industrielle',
      status: 'approved',
      submissionDate: '2024-01-02T14:15:00Z',
      documents: {
        scholarshipDocument: null,
        paymentReceipt: 'paiement_mohamed.pdf',
        identityPhoto: 'photo_mohamed.jpg',
        identityDocument: 'passeport_mohamed.pdf',
        lastDiploma: 'bts_mohamed.pdf'
      }
    },
    {
      id: 'REG-1704067200002',
      firstName: 'Fatoumata',
      lastName: 'Bah',
      email: 'fatoumata.bah@email.com',
      phone: '+224 634 567 890',
      dateOfBirth: '2001-03-10',
      address: 'Quartier Nord',
      city: 'Mamou',
      country: 'Guinée',
      studentType: 'boursier',
      scholarshipNumber: 'BOURSE2025-002',
      faculty: 'biochimie',
      program: 'Analyses Biologiques',
      status: 'rejected',
      submissionDate: '2024-01-03T09:45:00Z',
      documents: {
        scholarshipDocument: 'bourse_fatoumata.pdf',
        paymentReceipt: null,
        identityPhoto: 'photo_fatoumata.jpg',
        identityDocument: 'cni_fatoumata.pdf',
        lastDiploma: 'licence_fatoumata.pdf'
      }
    },
    {
      id: 'REG-1704067200003',
      firstName: 'Ibrahima',
      lastName: 'Sow',
      email: 'ibrahima.sow@email.com',
      phone: '+224 645 678 901',
      dateOfBirth: '2002-07-18',
      address: 'Quartier Sud',
      city: 'Mamou',
      country: 'Guinée',
      studentType: 'prive',
      scholarshipNumber: null,
      faculty: 'informatique',
      program: 'Réseaux et Télécommunications',
      status: 'pending',
      submissionDate: '2024-01-04T11:20:00Z',
      documents: {
        scholarshipDocument: null,
        paymentReceipt: 'paiement_ibrahima.pdf',
        identityPhoto: 'photo_ibrahima.jpg',
        identityDocument: 'cni_ibrahima.pdf',
        lastDiploma: 'bac_ibrahima.pdf'
      }
    },
    {
      id: 'REG-1704067200004',
      firstName: 'Mariama',
      lastName: 'Keita',
      email: 'mariama.keita@email.com',
      phone: '+224 656 789 012',
      dateOfBirth: '2001-12-05',
      address: 'Quartier Est',
      city: 'Mamou',
      country: 'Guinée',
      studentType: 'boursier',
      scholarshipNumber: 'BOURSE2025-003',
      faculty: 'biochimie',
      program: 'Biologie Moléculaire',
      status: 'pending',
      submissionDate: '2024-01-05T08:45:00Z',
      documents: {
        scholarshipDocument: 'bourse_mariama.pdf',
        paymentReceipt: null,
        identityPhoto: 'photo_mariama.jpg',
        identityDocument: 'cni_mariama.pdf',
        lastDiploma: 'licence_mariama.pdf'
      }
    },
    {
      id: 'REG-1704067200005',
      firstName: 'Ousmane',
      lastName: 'Diallo',
      email: 'ousmane.diallo@email.com',
      phone: '+224 667 890 123',
      dateOfBirth: '2000-09-12',
      address: 'Quartier Ouest',
      city: 'Mamou',
      country: 'Guinée',
      studentType: 'prive',
      scholarshipNumber: null,
      faculty: 'instrumentation',
      program: 'Automatisme Industriel',
      status: 'pending',
      submissionDate: '2024-01-06T15:30:00Z',
      documents: {
        scholarshipDocument: null,
        paymentReceipt: 'paiement_ousmane.pdf',
        identityPhoto: 'photo_ousmane.jpg',
        identityDocument: 'cni_ousmane.pdf',
        lastDiploma: 'bts_ousmane.pdf'
      }
    },
    {
      id: 'REG-1704067200006',
      firstName: 'Aissatou',
      lastName: 'Barry',
      email: 'aissatou.barry@email.com',
      phone: '+224 678 901 234',
      dateOfBirth: '2002-04-25',
      address: 'Quartier Central',
      city: 'Mamou',
      country: 'Guinée',
      studentType: 'boursier',
      scholarshipNumber: 'BOURSE2025-004',
      faculty: 'informatique',
      program: 'Développement d\'Applications',
      status: 'pending',
      submissionDate: '2024-01-07T13:15:00Z',
      documents: {
        scholarshipDocument: 'bourse_aissatou.pdf',
        paymentReceipt: null,
        identityPhoto: 'photo_aissatou.jpg',
        identityDocument: 'cni_aissatou.pdf',
        lastDiploma: 'bac_aissatou.pdf'
      }
    }
  ]

  useEffect(() => {
    // Charger les données depuis localStorage
    const loadRegistrations = () => {
      try {
        const storedRegistrations = JSON.parse(localStorage.getItem('allRegistrations') || '[]')
        // Combiner avec les données mock pour la démo
        const allRegistrations = [...storedRegistrations, ...mockRegistrations]
        setRegistrations(allRegistrations)
        setFilteredRegistrations(allRegistrations)
        setLoading(false)
      } catch (error) {
        console.error('Erreur lors du chargement des inscriptions:', error)
        // Fallback sur les données mock
        setRegistrations(mockRegistrations)
        setFilteredRegistrations(mockRegistrations)
        setLoading(false)
      }
    }
    
    setTimeout(loadRegistrations, 1000)
  }, [])

  useEffect(() => {
    let filtered = registrations

    // Filtrage par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(reg => 
        reg.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.id.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtrage par statut
    if (statusFilter !== 'all') {
      filtered = filtered.filter(reg => reg.status === statusFilter)
    }

    setFilteredRegistrations(filtered)
  }, [registrations, searchTerm, statusFilter])

  const handleStatusChange = (registrationId, newStatus) => {
    console.log('handleStatusChange appelé:', { registrationId, newStatus })
    
    const updatedRegistration = registrations.find(reg => reg.id === registrationId)
    
    const updatedRegistrations = registrations.map(reg => 
      reg.id === registrationId 
        ? { ...reg, status: newStatus, validationDate: new Date().toISOString() }
        : reg
    )
    
    setRegistrations(updatedRegistrations)
    setFilteredRegistrations(updatedRegistrations)
    
    // Si l'inscription est approuvée, créer le compte utilisateur
    if (newStatus === 'approved' && updatedRegistration) {
      createUserAccount(updatedRegistration)
    }
    
    // Sauvegarder dans localStorage
    try {
      localStorage.setItem('allRegistrations', JSON.stringify(updatedRegistrations))
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error)
    }
    
    // Fermer le modal de détails
    setSelectedRegistration(null)
    
    // Afficher la notification email
    if (updatedRegistration) {
      setEmailNotificationData({
        ...updatedRegistration,
        status: newStatus
      })
      setShowEmailNotification(true)
    }
    
    // En production, ceci ferait un appel API pour mettre à jour le statut
    console.log(`Statut changé pour ${registrationId}: ${newStatus}`)
  }

  const createUserAccount = (registrationData) => {
    try {
      console.log('=== CRÉATION DE COMPTE UTILISATEUR ===')
      console.log('Données d\'inscription:', registrationData)
      
      // Récupérer les utilisateurs existants
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      console.log('Utilisateurs existants avant création:', existingUsers.length)
      
      // Vérifier si l'utilisateur existe déjà
      const userExists = existingUsers.find(user => user.email === registrationData.email)
      
      if (!userExists) {
        // Créer le nouvel utilisateur
        const newUser = {
          id: `user-${Date.now()}`,
          email: registrationData.email,
          password: 'demo123', // Mot de passe par défaut
          firstName: registrationData.firstName,
          lastName: registrationData.lastName,
          role: 'student',
          registrationId: registrationData.registrationId || registrationData.id,
          faculty: registrationData.faculty,
          program: registrationData.program,
          studentType: registrationData.studentType,
          phone: registrationData.phone,
          address: registrationData.address,
          city: registrationData.city,
          country: registrationData.country,
          dateOfBirth: registrationData.dateOfBirth,
          status: 'active',
          createdAt: new Date().toISOString(),
          lastLogin: null
        }
        
        // Ajouter l'utilisateur à la liste
        existingUsers.push(newUser)
        
        // Sauvegarder dans localStorage
        localStorage.setItem('users', JSON.stringify(existingUsers))
        console.log('Utilisateurs sauvegardés dans localStorage:', existingUsers.length)
        
        console.log('Compte utilisateur créé avec succès:', newUser)
        console.log('Tous les utilisateurs après création:', existingUsers)
        
        // Déclencher un événement personnalisé pour notifier les autres composants
        console.log('Déclenchement de l\'événement userCreated...')
        window.dispatchEvent(new CustomEvent('userCreated', { 
          detail: { user: newUser, allUsers: existingUsers } 
        }))
        console.log('Événement userCreated déclenché avec succès')
        
        // Notification de succès
        user(`Compte créé avec succès pour ${registrationData.firstName} ${registrationData.lastName}`, {
          title: 'Compte utilisateur créé',
          details: `Email: ${registrationData.email} • Mot de passe: demo123`
        })
        
        // Afficher le modal de création de compte
        setAccountCreatedData(newUser)
        setShowAccountCreatedModal(true)
      } else {
        console.log('Utilisateur existe déjà:', registrationData.email)
        error(`Un compte existe déjà pour ${registrationData.email}`, {
          title: 'Compte existant'
        })
      }
    } catch (err) {
      console.error('Erreur lors de la création du compte:', err)
      error('Erreur lors de la création du compte utilisateur', {
        title: 'Erreur de création'
      })
    }
  }

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return { color: 'text-yellow-600', bgColor: 'bg-yellow-100', label: 'En Attente' }
      case 'approved':
        return { color: 'text-green-600', bgColor: 'bg-green-100', label: 'Approuvée' }
      case 'rejected':
        return { color: 'text-red-600', bgColor: 'bg-red-100', label: 'Refusée' }
      default:
        return { color: 'text-gray-600', bgColor: 'bg-gray-100', label: 'Inconnu' }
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

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleDownloadDocument = (documentData, documentType) => {
    try {
      console.log('Tentative de téléchargement:', { documentData, documentType })
      
      // Vérifier si les données base64 sont disponibles
      if (!documentData.data) {
        // Créer un fichier factice avec les métadonnées
        const mockContent = `Document: ${documentData.name}
Type: ${documentData.type}
Taille: ${formatFileSize(documentData.size)}
Date de modification: ${new Date(documentData.lastModified).toLocaleString()}

Note: Ce fichier n'est pas stocké localement.
Contactez l'étudiant pour obtenir le document original.`
        
        const blob = new Blob([mockContent], { type: 'text/plain' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${documentData.name}_info.txt`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        
        info(`Informations du document téléchargées`, {
          title: 'Document non disponible',
          details: `Fichier: ${documentData.name} - Contactez l'étudiant pour le document original`
        })
        return
      }
      
      downloadRegistrationDocument(documentData, documentType)
      download(`Document téléchargé avec succès`, {
        title: 'Téléchargement réussi',
        details: `Fichier: ${documentData.name}`
      })
    } catch (err) {
      console.error('Erreur de téléchargement:', err)
      error(`Erreur lors du téléchargement: ${err.message}`, {
        title: 'Échec du téléchargement'
      })
    }
  }

  const handleDownloadAllDocuments = (registrationData) => {
    try {
      const downloadedFiles = downloadAllDocuments(registrationData)
      if (downloadedFiles.length > 0) {
        success(`${downloadedFiles.length} document(s) téléchargé(s) avec succès!`, {
          title: 'Téléchargement multiple réussi',
          details: `Fichiers: ${downloadedFiles.join(', ')}`
        })
      } else {
        info('Aucun document disponible pour le téléchargement', {
          title: 'Aucun document'
        })
      }
    } catch (err) {
      error(`Erreur lors du téléchargement: ${err.message}`, {
        title: 'Échec du téléchargement multiple'
      })
    }
  }

  const handleDownloadAsZip = (registrationData) => {
    try {
      const count = downloadDocumentsAsZip(registrationData)
      info(`${count} document(s) en cours de téléchargement...`, {
        title: 'Téléchargement ZIP',
        details: 'Les fichiers seront téléchargés séquentiellement'
      })
    } catch (err) {
      error(`Erreur lors du téléchargement: ${err.message}`, {
        title: 'Échec du téléchargement ZIP'
      })
    }
  }

  const stats = {
    total: registrations.length,
    pending: registrations.filter(r => r.status === 'pending').length,
    approved: registrations.filter(r => r.status === 'approved').length,
    rejected: registrations.filter(r => r.status === 'rejected').length
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Inscriptions</h1>
            <p className="text-gray-600">Validez et gérez les demandes d'inscription des étudiants</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">En Attente</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Approuvées</p>
                <p className="text-2xl font-bold text-gray-900">{stats.approved}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <XCircle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Refusées</p>
                <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, email ou ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="approved">Approuvées</option>
                <option value="rejected">Refusées</option>
              </select>
            </div>
          </div>
        </div>

        {/* Registrations Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Étudiant
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Département
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRegistrations.map((registration) => {
                  const statusInfo = getStatusInfo(registration.status)
                  return (
                    <tr key={registration.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {registration.firstName} {registration.lastName}
                          </div>
                          <div className="text-sm text-gray-500">{registration.email}</div>
                          <div className="text-xs text-gray-400">ID: {registration.id}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {getFacultyLabel(registration.faculty)}
                        </div>
                        <div className="text-sm text-gray-500">{registration.program}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          registration.studentType === 'boursier' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {registration.studentType === 'boursier' ? 'Boursier' : 'Privé'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(registration.submissionDate).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusInfo.bgColor} ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => {
                            console.log('Bouton œil cliqué pour:', registration.id)
                            setSelectedRegistration(registration)
                          }}
                          className="text-primary-600 hover:text-primary-900 mr-3"
                          title="Voir les détails"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        {registration.status === 'pending' && (
                          <>
                            <button
                              onClick={() => {
                                console.log('Bouton approuver cliqué pour:', registration.id)
                                handleStatusChange(registration.id, 'approved')
                              }}
                              className="text-green-600 hover:text-green-900 mr-2"
                              title="Approuver"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => {
                                console.log('Bouton refuser cliqué pour:', registration.id)
                                handleStatusChange(registration.id, 'rejected')
                              }}
                              className="text-red-600 hover:text-red-900"
                              title="Refuser"
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Registration Details Modal */}
        {selectedRegistration && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Détails de l'inscription - {selectedRegistration.firstName} {selectedRegistration.lastName}
                  </h3>
                  <button
                    onClick={() => setSelectedRegistration(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Personal Information */}
                <div>
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Informations Personnelles</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Nom complet</p>
                        <p className="font-medium">{selectedRegistration.firstName} {selectedRegistration.lastName}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-medium">{selectedRegistration.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Téléphone</p>
                        <p className="font-medium">{selectedRegistration.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Date de naissance</p>
                        <p className="font-medium">
                          {new Date(selectedRegistration.dateOfBirth).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-gray-600">Adresse</p>
                    <p className="font-medium">
                      {selectedRegistration.address}, {selectedRegistration.city}, {selectedRegistration.country}
                    </p>
                  </div>
                </div>

                {/* Academic Information */}
                <div>
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Informations Académiques</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <GraduationCap className="h-5 w-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm text-gray-600">Département</p>
                        <p className="font-medium">{getFacultyLabel(selectedRegistration.faculty)}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Programme</p>
                      <p className="font-medium">{selectedRegistration.program}</p>
                    </div>
                  </div>
                </div>

                {/* Financial Information */}
                <div>
                  <h4 className="text-md font-semibold text-gray-900 mb-3">Informations Financières</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Type d'inscription</p>
                      <p className="font-medium">
                        {selectedRegistration.studentType === 'boursier' ? 'Boursier de l\'État' : 'Inscription Privée'}
                      </p>
                    </div>
                    {selectedRegistration.studentType === 'boursier' && selectedRegistration.scholarshipNumber && (
                      <div>
                        <p className="text-sm text-gray-600">Numéro de bourse</p>
                        <p className="font-medium">{selectedRegistration.scholarshipNumber}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-md font-semibold text-gray-900">Documents</h4>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDownloadAllDocuments(selectedRegistration)}
                        className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                        title="Télécharger tous les documents"
                      >
                        <Download className="h-3 w-3 inline mr-1" />
                        Tous
                      </button>
                      <button
                        onClick={() => handleDownloadAsZip(selectedRegistration)}
                        className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition"
                        title="Télécharger en ZIP"
                      >
                        <Download className="h-3 w-3 inline mr-1" />
                        ZIP
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {/* Documents obligatoires */}
                    {selectedRegistration.documents.identityPhoto && (
                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center flex-1">
                          <span className="text-lg mr-3">{getDocumentIcon('identityPhoto')}</span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-purple-900">
                              {getDocumentDisplayName('identityPhoto')}
                            </div>
                            <div className="text-xs text-purple-700">
                              {selectedRegistration.documents.identityPhoto.name} • {formatFileSize(selectedRegistration.documents.identityPhoto.size)}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleDownloadDocument(selectedRegistration.documents.identityPhoto, 'identityPhoto')}
                          className="text-purple-600 hover:text-purple-800 p-1"
                          title="Télécharger la photo d'identité"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    {selectedRegistration.documents.identityDocument && (
                      <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
                        <div className="flex items-center flex-1">
                          <span className="text-lg mr-3">{getDocumentIcon('identityDocument')}</span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-indigo-900">
                              {getDocumentDisplayName('identityDocument')}
                            </div>
                            <div className="text-xs text-indigo-700">
                              {selectedRegistration.documents.identityDocument.name} • {formatFileSize(selectedRegistration.documents.identityDocument.size)}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleDownloadDocument(selectedRegistration.documents.identityDocument, 'identityDocument')}
                          className="text-indigo-600 hover:text-indigo-800 p-1"
                          title="Télécharger la pièce d'identité"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    {selectedRegistration.documents.lastDiploma && (
                      <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                        <div className="flex items-center flex-1">
                          <span className="text-lg mr-3">{getDocumentIcon('lastDiploma')}</span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-orange-900">
                              {getDocumentDisplayName('lastDiploma')}
                            </div>
                            <div className="text-xs text-orange-700">
                              {selectedRegistration.documents.lastDiploma.name} • {formatFileSize(selectedRegistration.documents.lastDiploma.size)}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleDownloadDocument(selectedRegistration.documents.lastDiploma, 'lastDiploma')}
                          className="text-orange-600 hover:text-orange-800 p-1"
                          title="Télécharger le diplôme"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    
                    {/* Documents conditionnels */}
                    {selectedRegistration.documents.scholarshipDocument && (
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center flex-1">
                          <span className="text-lg mr-3">{getDocumentIcon('scholarshipDocument')}</span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-blue-900">
                              {getDocumentDisplayName('scholarshipDocument')}
                            </div>
                            <div className="text-xs text-blue-700">
                              {selectedRegistration.documents.scholarshipDocument.name} • {formatFileSize(selectedRegistration.documents.scholarshipDocument.size)}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleDownloadDocument(selectedRegistration.documents.scholarshipDocument, 'scholarshipDocument')}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Télécharger le document de bourse"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                    {selectedRegistration.documents.paymentReceipt && (
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center flex-1">
                          <span className="text-lg mr-3">{getDocumentIcon('paymentReceipt')}</span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-green-900">
                              {getDocumentDisplayName('paymentReceipt')}
                            </div>
                            <div className="text-xs text-green-700">
                              {selectedRegistration.documents.paymentReceipt.name} • {formatFileSize(selectedRegistration.documents.paymentReceipt.size)}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleDownloadDocument(selectedRegistration.documents.paymentReceipt, 'paymentReceipt')}
                          className="text-green-600 hover:text-green-800 p-1"
                          title="Télécharger la quittance de paiement"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                {selectedRegistration.status === 'pending' && (
                  <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => {
                        handleStatusChange(selectedRegistration.id, 'rejected')
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      Refuser l'inscription
                    </button>
                    <button
                      onClick={() => {
                        handleStatusChange(selectedRegistration.id, 'approved')
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      Approuver l'inscription
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Email Notification Modal */}
        {showEmailNotification && emailNotificationData && (
          <EmailNotification
            registrationData={emailNotificationData}
            status={emailNotificationData.status}
            onClose={() => {
              setShowEmailNotification(false)
              setEmailNotificationData(null)
            }}
          />
        )}

        {/* Account Created Modal */}
        {showAccountCreatedModal && accountCreatedData && (
          <AccountCreatedModal
            isOpen={showAccountCreatedModal}
            onClose={() => {
              setShowAccountCreatedModal(false)
              setAccountCreatedData(null)
            }}
            userData={accountCreatedData}
          />
        )}
      </div>
    </AdminLayout>
  )
}

export default AdminRegistrations
