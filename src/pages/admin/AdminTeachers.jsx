import { useState } from 'react'
import { 
  GraduationCap, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  Mail,
  Phone,
  Calendar,
  Building,
  Award,
  BookOpen,
  Users,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react'

// Données de démonstration
const mockTeachers = [
  {
    id: 1,
    name: 'Prof. Jean Martin',
    email: 'jean.martin@university.com',
    phone: '+41 22 379 11 11',
    employeeId: 'EMP2024001',
    department: 'Informatique',
    title: 'Professeur Associé',
    hireDate: '2010-09-01',
    status: 'Actif',
    courses: 3,
    students: 135,
    averageRating: 4.7,
    office: 'Bureau A-205',
    officeHours: 'Lun 14:00-16:00, Mer 10:00-12:00',
    research: 'Algorithmes distribués et systèmes parallèles',
    publications: 28,
    lastLogin: '2024-02-14'
  },
  {
    id: 2,
    name: 'Prof. Sophie Bernard',
    email: 'sophie.bernard@university.com',
    phone: '+41 22 379 22 22',
    employeeId: 'EMP2024002',
    department: 'Informatique',
    title: 'Professeure Assistante',
    hireDate: '2018-09-01',
    status: 'Actif',
    courses: 2,
    students: 90,
    averageRating: 4.5,
    office: 'Bureau A-210',
    officeHours: 'Mar 14:00-16:00, Jeu 10:00-12:00',
    research: 'Bases de données et systèmes d\'information',
    publications: 15,
    lastLogin: '2024-02-13'
  },
  {
    id: 3,
    name: 'Prof. Pierre Dubois',
    email: 'pierre.dubois@university.com',
    phone: '+41 22 379 33 33',
    employeeId: 'EMP2024003',
    department: 'Réseaux',
    title: 'Professeur Titulaire',
    hireDate: '2005-09-01',
    status: 'Actif',
    courses: 1,
    students: 52,
    averageRating: 4.8,
    office: 'Bureau B-105',
    officeHours: 'Ven 14:00-16:00',
    research: 'Réseaux informatiques et sécurité',
    publications: 42,
    lastLogin: '2024-02-14'
  },
  {
    id: 4,
    name: 'Prof. Marie Leclerc',
    email: 'marie.leclerc@university.com',
    phone: '+41 22 379 44 44',
    employeeId: 'EMP2024004',
    department: 'Programmation',
    title: 'Professeure Associée',
    hireDate: '2012-09-01',
    status: 'En congé',
    courses: 0,
    students: 0,
    averageRating: 4.6,
    office: 'Bureau C-201',
    officeHours: 'Non disponible',
    research: 'Programmation web et applications mobiles',
    publications: 22,
    lastLogin: '2024-01-15'
  },
  {
    id: 5,
    name: 'Prof. Thomas Moreau',
    email: 'thomas.moreau@university.com',
    phone: '+41 22 379 55 55',
    employeeId: 'EMP2024005',
    department: 'IA',
    title: 'Professeur Assistant',
    hireDate: '2020-09-01',
    status: 'Actif',
    courses: 1,
    students: 45,
    averageRating: 4.4,
    office: 'Bureau D-301',
    officeHours: 'Lun 10:00-12:00, Mer 14:00-16:00',
    research: 'Intelligence artificielle et machine learning',
    publications: 8,
    lastLogin: '2024-02-12'
  }
]

function AdminTeachers() {
  const [teachers, setTeachers] = useState(mockTeachers)
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const departments = ['all', 'Informatique', 'Réseaux', 'Programmation', 'IA', 'Mathématiques', 'Physique']
  const statuses = ['all', 'Actif', 'En congé', 'Retraité', 'Suspendu']

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.employeeId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = departmentFilter === 'all' || teacher.department === departmentFilter
    const matchesStatus = statusFilter === 'all' || teacher.status === statusFilter
    
    return matchesSearch && matchesDepartment && matchesStatus
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Actif': return 'bg-green-100 text-green-800'
      case 'En congé': return 'bg-yellow-100 text-yellow-800'
      case 'Retraité': return 'bg-blue-100 text-blue-800'
      case 'Suspendu': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Actif': return <CheckCircle className="h-4 w-4" />
      case 'En congé': return <AlertCircle className="h-4 w-4" />
      case 'Retraité': return <Award className="h-4 w-4" />
      case 'Suspendu': return <X className="h-4 w-4" />
      default: return <GraduationCap className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Gestion des enseignants</h1>
            <p className="text-purple-100 mt-1">
              {filteredTeachers.length} enseignants • {teachers.filter(t => t.status === 'Actif').length} actifs
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouvel enseignant
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <GraduationCap className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{teachers.length}</div>
              <div className="text-sm text-gray-500">Total enseignants</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{teachers.filter(t => t.status === 'Actif').length}</div>
              <div className="text-sm text-gray-500">Actifs</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {teachers.reduce((sum, teacher) => sum + teacher.students, 0)}
              </div>
              <div className="text-sm text-gray-500">Étudiants</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {teachers.reduce((sum, teacher) => sum + teacher.courses, 0)}
              </div>
              <div className="text-sm text-gray-500">Cours actifs</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher un enseignant..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {departments.map(department => (
                  <option key={department} value={department}>
                    {department === 'all' ? 'Tous les départements' : department}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'Tous les statuts' : status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Teachers Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Enseignant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Département
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Étudiants
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Évaluation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <GraduationCap className="h-5 w-5 text-purple-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{teacher.name}</div>
                        <div className="text-sm text-gray-500">{teacher.email}</div>
                        <div className="text-xs text-gray-400">ID: {teacher.employeeId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{teacher.department}</div>
                    <div className="text-sm text-gray-500">{teacher.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(teacher.status)}`}>
                      {getStatusIcon(teacher.status)}
                      <span className="ml-1">{teacher.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{teacher.courses}</div>
                    <div className="text-sm text-gray-500">cours actifs</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{teacher.students}</div>
                    <div className="text-sm text-gray-500">étudiants</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900">{teacher.averageRating}</div>
                      <div className="ml-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-xs ${
                              i < Math.floor(teacher.averageRating) ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedTeacher(teacher)}
                        className="text-primary-600 hover:text-primary-900"
                        title="Voir détails"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="text-yellow-600 hover:text-yellow-900" title="Modifier">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900" title="Supprimer">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Teacher Details Modal */}
      {selectedTeacher && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 bg-purple-100 rounded-full flex items-center justify-center">
                    <GraduationCap className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedTeacher.name}</h2>
                    <p className="text-gray-600">{selectedTeacher.title} • {selectedTeacher.department}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTeacher(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations de contact</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedTeacher.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedTeacher.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Building className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedTeacher.office}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedTeacher.officeHours}</span>
                    </div>
                  </div>
                </div>

                {/* Academic Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations académiques</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <GraduationCap className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedTeacher.title}</span>
                    </div>
                    <div className="flex items-center">
                      <Building className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedTeacher.department}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">
                        Embauché le {new Date(selectedTeacher.hireDate).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedTeacher.publications} publications</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Research */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Domaine de recherche</h3>
                <p className="text-gray-600">{selectedTeacher.research}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedTeacher.courses}</div>
                  <div className="text-sm text-gray-500">Cours actifs</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedTeacher.students}</div>
                  <div className="text-sm text-gray-500">Étudiants</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedTeacher.averageRating}</div>
                  <div className="text-sm text-gray-500">Évaluation</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedTeacher.publications}</div>
                  <div className="text-sm text-gray-500">Publications</div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedTeacher(null)}
                className="btn-secondary"
              >
                Fermer
              </button>
              <button className="btn-primary">
                Modifier le profil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminTeachers

