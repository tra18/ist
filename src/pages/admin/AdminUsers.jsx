import { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { useNotifications } from '../../components/SimpleNotificationSystem'
import {
  Users,
  Search,
  Filter,
  Eye,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  Shield,
  MoreVertical,
  Edit,
  Trash2,
  Key,
  X
} from 'lucide-react'

function AdminUsers() {
  console.log('AdminUsers component loaded')
  
  const { success, error, info, user } = useNotifications()
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)
  const [showAddTeacherModal, setShowAddTeacherModal] = useState(false)
  const [newTeacher, setNewTeacher] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    title: '',
    phone: '',
    address: ''
  })
  
  console.log('AdminUsers state initialized:', { 
    users: users.length, 
    loading, 
    showAddTeacherModal 
  })

  useEffect(() => {
    loadUsers()
    
    // Écouter les changements dans localStorage pour rafraîchir automatiquement
    const handleStorageChange = () => {
      loadUsers()
    }
    
    // Écouter l'événement personnalisé de création d'utilisateur
    const handleUserCreated = (event) => {
      console.log('=== ÉVÉNEMENT USERCREATED DÉTECTÉ ===')
      console.log('Détails de l\'événement:', event.detail)
      console.log('Nouvel utilisateur:', event.detail?.user)
      console.log('Tous les utilisateurs:', event.detail?.allUsers)
      
      loadUsers()
      
      // Notification pour informer l'admin
      if (event.detail && event.detail.user) {
        success(`Nouvel utilisateur ajouté: ${event.detail.user.firstName} ${event.detail.user.lastName}`, {
          title: 'Utilisateur créé',
          details: `Email: ${event.detail.user.email} • Rôle: ${event.detail.user.role}`
        })
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('userCreated', handleUserCreated)
    
    // Rafraîchir toutes les 3 secondes pour détecter les changements
    const interval = setInterval(loadUsers, 3000)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('userCreated', handleUserCreated)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, roleFilter, statusFilter])

  const loadUsers = () => {
    try {
      console.log('=== CHARGEMENT DES UTILISATEURS ===')
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]')
      console.log('Utilisateurs trouvés dans localStorage:', storedUsers.length)
      console.log('Détails des utilisateurs:', storedUsers)
      setUsers(storedUsers)
      setLoading(false)
      console.log('Utilisateurs chargés avec succès')
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error)
      setLoading(false)
    }
  }

  const refreshUsers = () => {
    setLoading(true)
    loadUsers()
    success('Liste des utilisateurs actualisée', {
      title: 'Actualisation réussie'
    })
  }

  const createTeacher = () => {
    console.log('createTeacher appelée')
    console.log('newTeacher:', newTeacher)
    
    try {
      // Validation des champs requis
      if (!newTeacher.firstName || !newTeacher.lastName || !newTeacher.email || !newTeacher.department) {
        console.log('Validation échouée - champs manquants')
        error('Veuillez remplir tous les champs obligatoires', {
          title: 'Champs manquants'
        })
        return
      }

      console.log('Validation réussie')

      // Vérifier si l'email existe déjà
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      console.log('Utilisateurs existants:', existingUsers.length)
      
      const emailExists = existingUsers.find(user => user.email === newTeacher.email)
      
      if (emailExists) {
        console.log('Email existe déjà')
        error('Un utilisateur avec cet email existe déjà', {
          title: 'Email existant'
        })
        return
      }

      console.log('Email unique, création de l\'enseignant')

      // Créer le nouvel enseignant
      const teacher = {
        id: `teacher-${Date.now()}`,
        email: newTeacher.email,
        password: 'demo123', // Mot de passe par défaut
        firstName: newTeacher.firstName,
        lastName: newTeacher.lastName,
        role: 'teacher',
        department: newTeacher.department,
        title: newTeacher.title || 'Professeur',
        employeeId: `EMP-${Date.now()}`,
        phone: newTeacher.phone || '+224 600 000 000',
        address: newTeacher.address || 'Mamou',
        city: 'Mamou',
        country: 'Guinée',
        status: 'active',
        createdAt: new Date().toISOString(),
        lastLogin: null
      }

      console.log('Enseignant créé:', teacher)

      // Ajouter à la liste
      existingUsers.push(teacher)
      console.log('Enseignant ajouté à la liste')

      // Sauvegarder
      localStorage.setItem('users', JSON.stringify(existingUsers))
      console.log('Sauvegardé dans localStorage')

      // Rafraîchir la liste
      loadUsers()
      console.log('Liste rafraîchie')

      // Fermer le modal et réinitialiser le formulaire
      setShowAddTeacherModal(false)
      setNewTeacher({
        firstName: '',
        lastName: '',
        email: '',
        department: '',
        title: '',
        phone: '',
        address: ''
      })
      console.log('Modal fermé et formulaire réinitialisé')

      // Notification de succès
      success(`Enseignant créé avec succès: ${teacher.firstName} ${teacher.lastName}`, {
        title: 'Enseignant ajouté',
        details: `Email: ${teacher.email} • Mot de passe: demo123`
      })
      console.log('Notification de succès affichée')

      // Déclencher l'événement pour notifier les autres composants
      window.dispatchEvent(new CustomEvent('userCreated', { 
        detail: { user: teacher, allUsers: existingUsers } 
      }))
      console.log('Événement userCreated déclenché')

    } catch (error) {
      console.error('Erreur lors de la création de l\'enseignant:', error)
      error('Erreur lors de la création de l\'enseignant', {
        title: 'Erreur'
      })
    }
  }

  const filterUsers = () => {
    let filtered = users

    // Filtrage par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.faculty?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtrage par rôle
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter)
    }

    // Filtrage par statut
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter)
    }

    setFilteredUsers(filtered)
  }

  const handleStatusChange = (userId, newStatus) => {
    const userToUpdate = users.find(user => user.id === userId)
    if (!userToUpdate) {
      error('Utilisateur non trouvé', {
        title: 'Erreur'
      })
      return
    }

    const updatedUsers = users.map(user =>
      user.id === userId
        ? { ...user, status: newStatus, updatedAt: new Date().toISOString() }
        : user
    )
    
    setUsers(updatedUsers)
    
    try {
      localStorage.setItem('users', JSON.stringify(updatedUsers))
      const statusLabels = {
        'active': 'Actif',
        'inactive': 'Inactif',
        'blocked': 'Bloqué'
      }
      success(`Statut de ${userToUpdate.firstName} ${userToUpdate.lastName} changé en "${statusLabels[newStatus] || newStatus}"`, {
        title: 'Statut mis à jour',
        details: `Email: ${userToUpdate.email}`
      })
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error)
      error('Erreur lors de la mise à jour du statut', {
        title: 'Erreur de sauvegarde'
      })
    }
  }

  const resetPassword = (userId) => {
    console.log('resetPassword appelé pour userId:', userId)
    console.log('Utilisateurs disponibles:', users)
    
    const userToUpdate = users.find(user => user.id === userId)
    console.log('Utilisateur trouvé:', userToUpdate)
    
    if (!userToUpdate) {
      console.log('Utilisateur non trouvé pour userId:', userId)
      error('Utilisateur non trouvé', {
        title: 'Erreur'
      })
      return
    }

    const updatedUsers = users.map(user =>
      user.id === userId
        ? { ...user, password: 'demo123', updatedAt: new Date().toISOString() }
        : user
    )
    
    console.log('Utilisateurs mis à jour:', updatedUsers)
    setUsers(updatedUsers)
    
    try {
      localStorage.setItem('users', JSON.stringify(updatedUsers))
      console.log('Utilisateurs sauvegardés dans localStorage')
      success('Mot de passe réinitialisé à "demo123"', {
        title: 'Réinitialisation réussie',
        details: `Utilisateur: ${userToUpdate.email}`
      })
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error)
      error('Erreur lors de la réinitialisation du mot de passe', {
        title: 'Erreur de sauvegarde'
      })
    }
  }

  const deleteUser = (userId) => {
    const userToDelete = users.find(user => user.id === userId)
    if (!userToDelete) {
      error('Utilisateur non trouvé', {
        title: 'Erreur'
      })
      return
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur ${userToDelete.firstName} ${userToDelete.lastName} ?`)) {
      const updatedUsers = users.filter(user => user.id !== userId)
      setUsers(updatedUsers)
      
      try {
        localStorage.setItem('users', JSON.stringify(updatedUsers))
        success(`Utilisateur ${userToDelete.firstName} ${userToDelete.lastName} supprimé avec succès`, {
          title: 'Suppression réussie',
          details: `Email: ${userToDelete.email}`
        })
      } catch (error) {
        console.error('Erreur lors de la sauvegarde:', error)
        error('Erreur lors de la suppression de l\'utilisateur', {
          title: 'Erreur de sauvegarde'
        })
      }
    }
  }

  const clearAllData = () => {
    if (confirm('Êtes-vous sûr de vouloir supprimer TOUTES les inscriptions et TOUS les utilisateurs (sauf l\'administrateur général) ? Cette action est irréversible !')) {
      try {
        // Garder seulement l'administrateur général
        const adminUser = users.find(user => user.role === 'admin' && user.email === 'admin@istm.gn')
        const cleanedUsers = adminUser ? [adminUser] : []
        
        // Supprimer toutes les inscriptions
        localStorage.removeItem('allRegistrations')
        localStorage.removeItem('pendingRegistration')
        
        // Supprimer tous les utilisateurs sauf l'admin
        localStorage.setItem('users', JSON.stringify(cleanedUsers))
        
        // Mettre à jour l'état
        setUsers(cleanedUsers)
        
        success('Toutes les données ont été supprimées avec succès', {
          title: 'Nettoyage réussi',
          details: 'Seul l\'administrateur général a été conservé'
        })
      } catch (error) {
        console.error('Erreur lors du nettoyage:', error)
        error('Erreur lors du nettoyage des données', {
          title: 'Erreur de nettoyage'
        })
      }
    }
  }

  const getRoleInfo = (role) => {
    switch (role) {
      case 'admin':
        return { color: 'text-red-600', bgColor: 'bg-red-100', label: 'Administrateur' }
      case 'teacher':
        return { color: 'text-blue-600', bgColor: 'bg-blue-100', label: 'Enseignant' }
      case 'student':
        return { color: 'text-green-600', bgColor: 'bg-green-100', label: 'Étudiant' }
      default:
        return { color: 'text-gray-600', bgColor: 'bg-gray-100', label: 'Inconnu' }
    }
  }

  const getStatusInfo = (status) => {
    switch (status) {
      case 'active':
        return { color: 'text-green-600', bgColor: 'bg-green-100', label: 'Actif' }
      case 'inactive':
        return { color: 'text-red-600', bgColor: 'bg-red-100', label: 'Inactif' }
      case 'blocked':
        return { color: 'text-red-600', bgColor: 'bg-red-100', label: 'Bloqué' }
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

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </AdminLayout>
    )
  }

  console.log('AdminUsers rendering with state:', { 
    users: users.length, 
    loading, 
    showAddTeacherModal,
    filteredUsers: filteredUsers.length 
  })

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Utilisateurs</h1>
            <p className="text-gray-600">Gérez les comptes étudiants, enseignants et administrateurs</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Users className="h-4 w-4" />
              <span>{filteredUsers.length} utilisateur(s)</span>
            </div>
            <button
              onClick={() => {
                alert('Bouton enseignant cliqué !')
                console.log('Bouton enseignant cliqué')
                setShowAddTeacherModal(true)
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Ajouter Enseignant (Test)
            </button>
            <button
              onClick={refreshUsers}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              title="Actualiser la liste des utilisateurs"
            >
              Actualiser
            </button>
            <button
              onClick={() => {
                console.log('=== SYNCHRONISATION FORCÉE ===')
                console.log('Vérification localStorage...')
                const allUsers = JSON.parse(localStorage.getItem('users') || '[]')
                console.log('Utilisateurs dans localStorage:', allUsers.length)
                console.log('Détails:', allUsers)
                loadUsers()
                alert(`Synchronisation effectuée. ${allUsers.length} utilisateur(s) trouvé(s).`)
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
              title="Forcer la synchronisation"
            >
              Synchroniser
            </button>
            <button
              onClick={clearAllData}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
              title="Supprimer toutes les données (sauf l'admin)"
            >
              Nettoyer tout
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rechercher
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Nom, email, département..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rôle
              </label>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les rôles</option>
                <option value="student">Étudiants</option>
                <option value="teacher">Enseignants</option>
                <option value="admin">Administrateurs</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Statut
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actifs</option>
                <option value="inactive">Inactifs</option>
                <option value="blocked">Bloqués</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rôle
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Département
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Dernière connexion
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => {
                  const roleInfo = getRoleInfo(user.role)
                  const statusInfo = getStatusInfo(user.status)
                  
                  return (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                              <span className="text-sm font-medium text-primary-600">
                                {user.firstName[0]}{user.lastName[0]}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center">
                              <Mail className="h-3 w-3 mr-1" />
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusInfo.bgColor} ${statusInfo.color}`}>
                          {roleInfo.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user.faculty ? getFacultyLabel(user.faculty) : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusInfo.bgColor} ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('fr-FR') : 'Jamais'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="text-primary-600 hover:text-primary-900"
                            title="Voir les détails"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          
                          {user.status === 'active' ? (
                            <button
                              onClick={() => handleStatusChange(user.id, 'blocked')}
                              className="text-red-600 hover:text-red-900"
                              title="Bloquer l'utilisateur"
                            >
                              <UserX className="h-4 w-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleStatusChange(user.id, 'active')}
                              className="text-green-600 hover:text-green-900"
                              title="Activer l'utilisateur"
                            >
                              <UserCheck className="h-4 w-4" />
                            </button>
                          )}
                          
                          <button
                            onClick={() => {
                              console.log('Bouton réinitialiser mot de passe cliqué pour user:', user)
                              resetPassword(user.id)
                            }}
                            className="text-blue-600 hover:text-blue-900"
                            title="Réinitialiser le mot de passe"
                          >
                            <Key className="h-4 w-4" />
                          </button>
                          
                          <button
                            onClick={() => deleteUser(user.id)}
                            className="text-red-600 hover:text-red-900"
                            title="Supprimer l'utilisateur"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun utilisateur trouvé</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || roleFilter !== 'all' || statusFilter !== 'all'
                  ? 'Essayez de modifier vos critères de recherche.'
                  : 'Aucun utilisateur n\'a encore été créé.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Ajouter Enseignant - Version Complète */}
      {showAddTeacherModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Ajouter un Enseignant</h3>
              <button
                onClick={() => setShowAddTeacherModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Prénom *
                </label>
                <input
                  type="text"
                  value={newTeacher.firstName}
                  onChange={(e) => setNewTeacher({...newTeacher, firstName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Prénom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom *
                </label>
                <input
                  type="text"
                  value={newTeacher.lastName}
                  onChange={(e) => setNewTeacher({...newTeacher, lastName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nom"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={newTeacher.email}
                  onChange={(e) => setNewTeacher({...newTeacher, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="enseignant@istm.gn"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Département *
                </label>
                <select
                  value={newTeacher.department}
                  onChange={(e) => setNewTeacher({...newTeacher, department: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner</option>
                  <option value="informatique">Informatique</option>
                  <option value="biochimie">Biochimie</option>
                  <option value="instrumentation">Instrumentation</option>
                  <option value="mathematiques">Mathématiques</option>
                  <option value="physique">Physique</option>
                  <option value="chimie">Chimie</option>
                </select>
              </div>

              <div className="bg-blue-50 p-3 rounded-md">
                <p className="text-sm text-blue-800">
                  <strong>Mot de passe par défaut :</strong> demo123
                </p>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddTeacherModal(false)}
                className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  console.log('Bouton Créer l\'Enseignant cliqué')
                  createTeacher()
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Créer l'Enseignant
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

export default AdminUsers
