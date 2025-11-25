import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Layout from '../../components/Layout'
import {
  Shield,
  User,
  Lock,
  Unlock,
  Search,
  Filter,
  Eye,
  AlertTriangle,
  CheckCircle,
  Clock,
  Ban,
  UserCheck,
  Users,
  GraduationCap,
  BookOpen,
  Calendar
} from 'lucide-react'

function AdminAccessControl() {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [teachers, setTeachers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)
  const [showUserModal, setShowUserModal] = useState(false)
  const [loading, setLoading] = useState(true)

  // Données d'exemple
  const mockStudents = [
    {
      id: 'STU001',
      name: 'Aminata Diallo',
      email: 'aminata.diallo@student.ist-mamou.edu.gn',
      department: 'Génie Informatique',
      year: '3ème année',
      status: 'active',
      lastLogin: '2024-12-15T10:30:00',
      registrationDate: '2022-09-15',
      accessBlocked: false,
      blockReason: '',
      blockedBy: '',
      blockedAt: null,
      courses: ['Algorithmes Avancés', 'Base de Données', 'Réseaux'],
      attendance: 85,
      grades: { average: 16.2, total: 8 }
    },
    {
      id: 'STU002',
      name: 'Mohamed Camara',
      email: 'mohamed.camara@student.ist-mamou.edu.gn',
      department: 'Instrumentation et Mesures Physiques',
      year: '2ème année',
      status: 'blocked',
      lastLogin: '2024-12-10T14:20:00',
      registrationDate: '2023-09-10',
      accessBlocked: true,
      blockReason: 'Non-paiement des frais de scolarité',
      blockedBy: 'Dr. Bah',
      blockedAt: '2024-12-12T09:00:00',
      courses: ['Instrumentation Industrielle', 'Métrologie'],
      attendance: 45,
      grades: { average: 12.8, total: 6 }
    },
    {
      id: 'STU003',
      name: 'Fatoumata Bah',
      email: 'fatoumata.bah@student.ist-mamou.edu.gn',
      department: 'Technique de Laboratoires Bio/Chimie',
      year: '4ème année',
      status: 'active',
      lastLogin: '2024-12-16T08:15:00',
      registrationDate: '2021-09-20',
      accessBlocked: false,
      blockReason: '',
      blockedBy: '',
      blockedAt: null,
      courses: ['Analyses Biologiques', 'Chimie Analytique'],
      attendance: 92,
      grades: { average: 17.5, total: 10 }
    }
  ]

  const mockTeachers = [
    {
      id: 'TCH001',
      name: 'Dr. Jean Diallo',
      email: 'jean.diallo@ist-mamou.edu.gn',
      department: 'Génie Informatique',
      position: 'Professeur',
      status: 'active',
      lastLogin: '2024-12-16T09:00:00',
      hireDate: '2020-09-01',
      accessBlocked: false,
      blockReason: '',
      blockedBy: '',
      blockedAt: null,
      courses: ['Algorithmes Avancés', 'Programmation'],
      students: 45
    },
    {
      id: 'TCH002',
      name: 'Dr. Marie Traoré',
      email: 'marie.traore@ist-mamou.edu.gn',
      department: 'Base de Données',
      position: 'Maître de Conférences',
      status: 'blocked',
      lastLogin: '2024-12-05T16:30:00',
      hireDate: '2018-09-01',
      accessBlocked: true,
      blockReason: 'Suspension disciplinaire',
      blockedBy: 'Direction Générale',
      blockedAt: '2024-12-08T10:00:00',
      courses: ['Base de Données', 'Systèmes d\'Information'],
      students: 0
    }
  ]

  const [blockForm, setBlockForm] = useState({
    reason: '',
    duration: 'permanent', // permanent, 7days, 30days, 90days
    notifyUser: true
  })

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      setStudents(mockStudents)
      setTeachers(mockTeachers)
      setLoading(false)
    }, 1000)
  }, [])

  const allUsers = [
    ...students.map(s => ({ ...s, role: 'student' })),
    ...teachers.map(t => ({ ...t, role: 'teacher' }))
  ]

  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || user.role === filterRole
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && !user.accessBlocked) ||
                         (filterStatus === 'blocked' && user.accessBlocked)
    return matchesSearch && matchesRole && matchesStatus
  })

  const handleBlockUser = (userId, userRole) => {
    if (window.confirm('Êtes-vous sûr de vouloir bloquer l\'accès de cet utilisateur ?')) {
      const updatedUser = {
        ...blockForm,
        accessBlocked: true,
        blockedBy: user.name,
        blockedAt: new Date().toISOString()
      }

      if (userRole === 'student') {
        setStudents(prev => prev.map(s => 
          s.id === userId ? { ...s, ...updatedUser } : s
        ))
      } else {
        setTeachers(prev => prev.map(t => 
          t.id === userId ? { ...t, ...updatedUser } : t
        ))
      }

      setShowUserModal(false)
      setSelectedUser(null)
      setBlockForm({ reason: '', duration: 'permanent', notifyUser: true })
    }
  }

  const handleUnblockUser = (userId, userRole) => {
    if (window.confirm('Êtes-vous sûr de vouloir débloquer l\'accès de cet utilisateur ?')) {
      const updatedUser = {
        accessBlocked: false,
        blockReason: '',
        blockedBy: '',
        blockedAt: null
      }

      if (userRole === 'student') {
        setStudents(prev => prev.map(s => 
          s.id === userId ? { ...s, ...updatedUser } : s
        ))
      } else {
        setTeachers(prev => prev.map(t => 
          t.id === userId ? { ...t, ...updatedUser } : t
        ))
      }
    }
  }

  const handleViewUser = (user) => {
    setSelectedUser(user)
    setShowUserModal(true)
  }

  const getStatusInfo = (user) => {
    if (user.accessBlocked) {
      return { 
        label: 'Bloqué', 
        color: 'bg-red-100 text-red-800', 
        icon: Ban 
      }
    }
    return { 
      label: 'Actif', 
      color: 'bg-green-100 text-green-800', 
      icon: CheckCircle 
    }
  }

  const getRoleInfo = (role) => {
    switch (role) {
      case 'student': return { label: 'Étudiant', color: 'bg-blue-100 text-blue-800', icon: GraduationCap }
      case 'teacher': return { label: 'Enseignant', color: 'bg-purple-100 text-purple-800', icon: BookOpen }
      default: return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: User }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const stats = {
    total: allUsers.length,
    active: allUsers.filter(u => !u.accessBlocked).length,
    blocked: allUsers.filter(u => u.accessBlocked).length,
    students: students.length,
    teachers: teachers.length
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Contrôle d'Accès</h1>
            <p className="text-gray-600">Gérez l'accès des étudiants et enseignants au système</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Utilisateurs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Accès Actif</p>
                <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Ban className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Accès Bloqué</p>
                <p className="text-2xl font-bold text-gray-900">{stats.blocked}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Étudiants</p>
                <p className="text-2xl font-bold text-gray-900">{stats.students}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Enseignants</p>
                <p className="text-2xl font-bold text-gray-900">{stats.teachers}</p>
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
                  placeholder="Rechercher un utilisateur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les rôles</option>
                <option value="student">Étudiants</option>
                <option value="teacher">Enseignants</option>
              </select>
            </div>
            <div className="sm:w-48">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Accès actif</option>
                <option value="blocked">Accès bloqué</option>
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
                    Dernière connexion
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
                {filteredUsers.map((user) => {
                  const statusInfo = getStatusInfo(user)
                  const roleInfo = getRoleInfo(user.role)
                  
                  return (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                          <div className="text-xs text-gray-400">ID: {user.id}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${roleInfo.color}`}>
                          <roleInfo.icon className="h-3 w-3 mr-1" />
                          {roleInfo.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {user.department}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(user.lastLogin)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${statusInfo.color}`}>
                          <statusInfo.icon className="h-3 w-3 mr-1" />
                          {statusInfo.label}
                        </span>
                        {user.accessBlocked && user.blockReason && (
                          <div className="text-xs text-red-600 mt-1">
                            {user.blockReason}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleViewUser(user)}
                            className="text-primary-600 hover:text-primary-900"
                            title="Voir détails"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          {user.accessBlocked ? (
                            <button
                              onClick={() => handleUnblockUser(user.id, user.role)}
                              className="text-green-600 hover:text-green-900"
                              title="Débloquer l'accès"
                            >
                              <Unlock className="h-4 w-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setSelectedUser(user)
                                setShowUserModal(true)
                              }}
                              className="text-red-600 hover:text-red-900"
                              title="Bloquer l'accès"
                            >
                              <Lock className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Details Modal */}
        {showUserModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedUser.accessBlocked ? 'Détails - Utilisateur Bloqué' : 'Bloquer l\'Accès'}
                  </h3>
                  <button
                    onClick={() => {
                      setShowUserModal(false)
                      setSelectedUser(null)
                      setBlockForm({ reason: '', duration: 'permanent', notifyUser: true })
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* User Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-4">Informations de l'utilisateur</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Nom:</span>
                      <span className="ml-2 font-medium">{selectedUser.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <span className="ml-2 font-medium">{selectedUser.email}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">ID:</span>
                      <span className="ml-2 font-medium">{selectedUser.id}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Département:</span>
                      <span className="ml-2 font-medium">{selectedUser.department}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Dernière connexion:</span>
                      <span className="ml-2 font-medium">{formatDate(selectedUser.lastLogin)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Statut:</span>
                      <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusInfo(selectedUser).color}`}>
                        {getStatusInfo(selectedUser).label}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Block Information (if blocked) */}
                {selectedUser.accessBlocked && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-medium text-red-900 mb-2">Informations de blocage</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-red-700 font-medium">Raison:</span>
                        <span className="ml-2 text-red-600">{selectedUser.blockReason}</span>
                      </div>
                      <div>
                        <span className="text-red-700 font-medium">Bloqué par:</span>
                        <span className="ml-2 text-red-600">{selectedUser.blockedBy}</span>
                      </div>
                      <div>
                        <span className="text-red-700 font-medium">Date de blocage:</span>
                        <span className="ml-2 text-red-600">{formatDate(selectedUser.blockedAt)}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Block Form (if not blocked) */}
                {!selectedUser.accessBlocked && (
                  <form onSubmit={(e) => {
                    e.preventDefault()
                    handleBlockUser(selectedUser.id, selectedUser.role)
                  }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Raison du blocage *
                      </label>
                      <select
                        value={blockForm.reason}
                        onChange={(e) => setBlockForm(prev => ({ ...prev, reason: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        required
                      >
                        <option value="">Sélectionner une raison</option>
                        <option value="Non-paiement des frais">Non-paiement des frais de scolarité</option>
                        <option value="Comportement inapproprié">Comportement inapproprié</option>
                        <option value="Violation des règles">Violation des règles académiques</option>
                        <option value="Suspension disciplinaire">Suspension disciplinaire</option>
                        <option value="Problème technique">Problème technique</option>
                        <option value="Autre">Autre (préciser dans les commentaires)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Durée du blocage
                      </label>
                      <select
                        value={blockForm.duration}
                        onChange={(e) => setBlockForm(prev => ({ ...prev, duration: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="permanent">Permanent</option>
                        <option value="7days">7 jours</option>
                        <option value="30days">30 jours</option>
                        <option value="90days">90 jours</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Commentaires additionnels
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Ajoutez des détails sur la raison du blocage..."
                      />
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="notifyUser"
                        checked={blockForm.notifyUser}
                        onChange={(e) => setBlockForm(prev => ({ ...prev, notifyUser: e.target.checked }))}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label htmlFor="notifyUser" className="ml-2 block text-sm text-gray-900">
                        Notifier l'utilisateur par email
                      </label>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => {
                          setShowUserModal(false)
                          setSelectedUser(null)
                          setBlockForm({ reason: '', duration: 'permanent', notifyUser: true })
                        }}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center"
                      >
                        <Ban className="h-4 w-4 mr-2" />
                        Bloquer l'accès
                      </button>
                    </div>
                  </form>
                )}

                {/* Unblock Button (if blocked) */}
                {selectedUser.accessBlocked && (
                  <div className="flex justify-end pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleUnblockUser(selectedUser.id, selectedUser.role)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center"
                    >
                      <Unlock className="h-4 w-4 mr-2" />
                      Débloquer l'accès
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default AdminAccessControl

