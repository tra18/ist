import { useState } from 'react'
import { 
  BookOpen, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  Users,
  Calendar,
  Clock,
  MapPin,
  Award,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  X,
  GraduationCap,
  BarChart3
} from 'lucide-react'

// Données de démonstration
const mockCourses = [
  {
    id: 1,
    code: 'CS301',
    name: 'Algorithmes Avancés',
    description: 'Étude approfondie des algorithmes de tri, de recherche et de graphes.',
    instructor: 'Prof. Jean Martin',
    department: 'Informatique',
    semester: 'Printemps 2024',
    credits: 6,
    schedule: 'Lun 09:00-11:00, Mer 14:00-16:00',
    room: 'A101',
    enrolledStudents: 45,
    maxStudents: 50,
    status: 'Actif',
    averageGrade: 16.2,
    attendance: 87,
    capacity: 90,
    prerequisites: ['Algorithmes de base', 'Structures de données']
  },
  {
    id: 2,
    code: 'CS302',
    name: 'Base de Données',
    description: 'Concepts fondamentaux des bases de données relationnelles.',
    instructor: 'Prof. Sophie Bernard',
    department: 'Informatique',
    semester: 'Printemps 2024',
    credits: 5,
    schedule: 'Mar 10:00-12:00, Jeu 09:00-11:00',
    room: 'B205',
    enrolledStudents: 38,
    maxStudents: 40,
    status: 'Actif',
    averageGrade: 14.8,
    attendance: 92,
    capacity: 100,
    prerequisites: ['Informatique générale']
  },
  {
    id: 3,
    code: 'CS303',
    name: 'Réseaux Informatiques',
    description: 'Architecture des réseaux et protocoles de communication.',
    instructor: 'Prof. Pierre Dubois',
    department: 'Réseaux',
    semester: 'Printemps 2024',
    credits: 4,
    schedule: 'Ven 14:00-16:00',
    room: 'C301',
    enrolledStudents: 52,
    maxStudents: 60,
    status: 'Actif',
    averageGrade: 15.5,
    attendance: 89,
    capacity: 80,
    prerequisites: ['Systèmes d\'exploitation']
  },
  {
    id: 4,
    code: 'CS304',
    name: 'Programmation Web',
    description: 'Développement d\'applications web modernes.',
    instructor: 'Prof. Marie Leclerc',
    department: 'Programmation',
    semester: 'Printemps 2024',
    credits: 5,
    schedule: 'Mer 16:00-18:00, Ven 10:00-12:00',
    room: 'D402',
    enrolledStudents: 0,
    maxStudents: 45,
    status: 'Planifié',
    averageGrade: null,
    attendance: null,
    capacity: 90,
    prerequisites: ['Programmation de base', 'HTML/CSS']
  },
  {
    id: 5,
    code: 'CS305',
    name: 'Intelligence Artificielle',
    description: 'Introduction aux techniques d\'intelligence artificielle.',
    instructor: 'Prof. Thomas Moreau',
    department: 'IA',
    semester: 'Printemps 2024',
    credits: 6,
    schedule: 'Mar 14:00-16:00, Jeu 16:00-18:00',
    room: 'E501',
    enrolledStudents: 25,
    maxStudents: 30,
    status: 'Actif',
    averageGrade: 17.0,
    attendance: 94,
    capacity: 60,
    prerequisites: ['Mathématiques', 'Programmation']
  }
]

function AdminCourses() {
  const [courses, setCourses] = useState(mockCourses)
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const departments = ['all', 'Informatique', 'Réseaux', 'Programmation', 'IA', 'Mathématiques', 'Physique']
  const statuses = ['all', 'Actif', 'Planifié', 'Terminé', 'Suspendu']

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = departmentFilter === 'all' || course.department === departmentFilter
    const matchesStatus = statusFilter === 'all' || course.status === statusFilter
    
    return matchesSearch && matchesDepartment && matchesStatus
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Actif': return 'bg-green-100 text-green-800'
      case 'Planifié': return 'bg-blue-100 text-blue-800'
      case 'Terminé': return 'bg-gray-100 text-gray-800'
      case 'Suspendu': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Actif': return <CheckCircle className="h-4 w-4" />
      case 'Planifié': return <Calendar className="h-4 w-4" />
      case 'Terminé': return <Award className="h-4 w-4" />
      case 'Suspendu': return <X className="h-4 w-4" />
      default: return <BookOpen className="h-4 w-4" />
    }
  }

  const totalStudents = courses.reduce((sum, course) => sum + course.enrolledStudents, 0)
  const totalCapacity = courses.reduce((sum, course) => sum + course.maxStudents, 0)
  const averageGrade = courses.filter(c => c.averageGrade).length > 0 
    ? courses.filter(c => c.averageGrade).reduce((sum, course) => sum + course.averageGrade, 0) / courses.filter(c => c.averageGrade).length 
    : 0

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Gestion des cours</h1>
            <p className="text-blue-100 mt-1">
              {filteredCourses.length} cours • {totalStudents}/{totalCapacity} étudiants
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouveau cours
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{courses.length}</div>
              <div className="text-sm text-gray-500">Total cours</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{courses.filter(c => c.status === 'Actif').length}</div>
              <div className="text-sm text-gray-500">Cours actifs</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{totalStudents}</div>
              <div className="text-sm text-gray-500">Étudiants inscrits</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{averageGrade.toFixed(1)}</div>
              <div className="text-sm text-gray-500">Moyenne générale</div>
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
                placeholder="Rechercher un cours..."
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

      {/* Courses Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Enseignant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Inscription
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Moyenne
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Présence
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCourses.map((course) => (
                <tr key={course.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{course.name}</div>
                        <div className="text-sm text-gray-500">{course.code} • {course.credits} crédits</div>
                        <div className="text-xs text-gray-400">{course.department}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{course.instructor}</div>
                    <div className="text-sm text-gray-500">{course.semester}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                      {getStatusIcon(course.status)}
                      <span className="ml-1">{course.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{course.enrolledStudents}/{course.maxStudents}</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className={`h-2 rounded-full ${
                          course.enrolledStudents / course.maxStudents >= 0.9 ? 'bg-red-600' :
                          course.enrolledStudents / course.maxStudents >= 0.7 ? 'bg-yellow-600' : 'bg-green-600'
                        }`}
                        style={{ width: `${Math.min((course.enrolledStudents / course.maxStudents) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {course.averageGrade ? (
                      <>
                        <div className="text-sm font-medium text-gray-900">{course.averageGrade}/20</div>
                        <div className="text-sm text-gray-500">
                          {course.averageGrade >= 16 ? 'Excellent' :
                           course.averageGrade >= 14 ? 'Bien' :
                           course.averageGrade >= 12 ? 'Satisfaisant' : 'Insuffisant'}
                        </div>
                      </>
                    ) : (
                      <span className="text-sm text-gray-400">Non disponible</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {course.attendance ? (
                      <>
                        <div className="text-sm font-medium text-gray-900">{course.attendance}%</div>
                        <div className={`text-sm ${course.attendance >= 80 ? 'text-green-600' : 'text-red-600'}`}>
                          {course.attendance >= 80 ? 'Bon' : 'Faible'}
                        </div>
                      </>
                    ) : (
                      <span className="text-sm text-gray-400">Non disponible</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedCourse(course)}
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

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedCourse.name}</h2>
                    <p className="text-gray-600">{selectedCourse.code} • {selectedCourse.instructor}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Course Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations du cours</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Département:</span>
                      <span className="font-medium">{selectedCourse.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Semestre:</span>
                      <span className="font-medium">{selectedCourse.semester}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Crédits:</span>
                      <span className="font-medium">{selectedCourse.credits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Horaires:</span>
                      <span className="font-medium">{selectedCourse.schedule}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Salle:</span>
                      <span className="font-medium">{selectedCourse.room}</span>
                    </div>
                  </div>
                </div>

                {/* Prerequisites */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Prérequis</h3>
                  <div className="space-y-2">
                    {selectedCourse.prerequisites.map((prereq, index) => (
                      <div key={index} className="flex items-center">
                        <GraduationCap className="h-4 w-4 text-yellow-500 mr-2" />
                        <span className="text-gray-600">{prereq}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-600">{selectedCourse.description}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedCourse.enrolledStudents}</div>
                  <div className="text-sm text-gray-500">Étudiants inscrits</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedCourse.maxStudents}</div>
                  <div className="text-sm text-gray-500">Capacité max</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {selectedCourse.averageGrade ? selectedCourse.averageGrade : 'N/A'}
                  </div>
                  <div className="text-sm text-gray-500">Moyenne</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">
                    {selectedCourse.attendance ? `${selectedCourse.attendance}%` : 'N/A'}
                  </div>
                  <div className="text-sm text-gray-500">Présence</div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedCourse(null)}
                className="btn-secondary"
              >
                Fermer
              </button>
              <button className="btn-primary">
                Modifier le cours
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminCourses

