import { useState } from 'react'
import { 
  Users, 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  Award, 
  TrendingUp, 
  TrendingDown,
  Eye,
  MessageSquare,
  FileText,
  Calendar,
  CheckCircle,
  AlertCircle,
  X
} from 'lucide-react'

// Données de démonstration
const mockStudents = [
  {
    id: 1,
    name: 'Marie Dupont',
    email: 'marie.dupont@university.com',
    studentId: 'STU2024001',
    program: 'Informatique',
    year: '3ème année',
    courses: ['Algorithmes Avancés', 'Base de Données', 'Réseaux'],
    averageGrade: 16.5,
    attendance: 87,
    lastLogin: '2024-02-14',
    status: 'Actif',
    assignments: [
      { course: 'Algorithmes Avancés', assignment: 'TP1 - Algorithmes de tri', grade: 17.5, status: 'Corrigé' },
      { course: 'Base de Données', assignment: 'TP2 - Requêtes SQL', grade: null, status: 'En attente' },
      { course: 'Réseaux', assignment: 'Lab 3 - Configuration', grade: 19.0, status: 'Corrigé' }
    ]
  },
  {
    id: 2,
    name: 'Pierre Martin',
    email: 'pierre.martin@university.com',
    studentId: 'STU2024002',
    program: 'Informatique',
    year: '3ème année',
    courses: ['Algorithmes Avancés', 'Base de Données'],
    averageGrade: 14.2,
    attendance: 92,
    lastLogin: '2024-02-13',
    status: 'Actif',
    assignments: [
      { course: 'Algorithmes Avancés', assignment: 'TP1 - Algorithmes de tri', grade: 16.0, status: 'Corrigé' },
      { course: 'Base de Données', assignment: 'TP2 - Requêtes SQL', grade: 13.0, status: 'Corrigé' }
    ]
  },
  {
    id: 3,
    name: 'Sophie Bernard',
    email: 'sophie.bernard@university.com',
    studentId: 'STU2024003',
    program: 'Informatique',
    year: '3ème année',
    courses: ['Réseaux', 'Programmation Web'],
    averageGrade: 17.8,
    attendance: 95,
    lastLogin: '2024-02-14',
    status: 'Actif',
    assignments: [
      { course: 'Réseaux', assignment: 'Lab 3 - Configuration', grade: 17.5, status: 'Corrigé' },
      { course: 'Programmation Web', assignment: 'TP1 - HTML/CSS', grade: 18.5, status: 'Corrigé' }
    ]
  },
  {
    id: 4,
    name: 'Thomas Dubois',
    email: 'thomas.dubois@university.com',
    studentId: 'STU2024004',
    program: 'Informatique',
    year: '3ème année',
    courses: ['Algorithmes Avancés'],
    averageGrade: 11.5,
    attendance: 65,
    lastLogin: '2024-02-10',
    status: 'En probation',
    assignments: [
      { course: 'Algorithmes Avancés', assignment: 'TP1 - Algorithmes de tri', grade: 12.0, status: 'Corrigé' }
    ]
  }
]

function TeacherStudents() {
  const [students, setStudents] = useState(mockStudents)
  const [searchTerm, setSearchTerm] = useState('')
  const [courseFilter, setCourseFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedStudent, setSelectedStudent] = useState(null)

  const courses = ['all', 'Algorithmes Avancés', 'Base de Données', 'Réseaux', 'Programmation Web']
  const statuses = ['all', 'Actif', 'En probation', 'Suspendu']

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCourse = courseFilter === 'all' || student.courses.includes(courseFilter)
    const matchesStatus = statusFilter === 'all' || student.status === statusFilter
    
    return matchesSearch && matchesCourse && matchesStatus
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Actif': return 'bg-green-100 text-green-800'
      case 'En probation': return 'bg-yellow-100 text-yellow-800'
      case 'Suspendu': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Actif': return <CheckCircle className="h-4 w-4" />
      case 'En probation': return <AlertCircle className="h-4 w-4" />
      case 'Suspendu': return <X className="h-4 w-4" />
      default: return <Users className="h-4 w-4" />
    }
  }

  const getGradeIcon = (grade) => {
    if (grade >= 16) return <TrendingUp className="h-4 w-4 text-green-500" />
    if (grade >= 14) return <TrendingUp className="h-4 w-4 text-blue-500" />
    if (grade >= 12) return <TrendingDown className="h-4 w-4 text-yellow-500" />
    return <TrendingDown className="h-4 w-4 text-red-500" />
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mes étudiants</h1>
            <p className="text-green-100 mt-1">
              {filteredStudents.length} étudiants • {students.filter(s => s.status === 'Actif').length} actifs
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">
              {students.length > 0 ? (students.reduce((sum, s) => sum + s.averageGrade, 0) / students.length).toFixed(1) : '0.0'}
            </div>
            <div className="text-green-100">Moyenne générale</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{students.length}</div>
              <div className="text-sm text-gray-500">Total étudiants</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{students.filter(s => s.status === 'Actif').length}</div>
              <div className="text-sm text-gray-500">Actifs</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertCircle className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{students.filter(s => s.status === 'En probation').length}</div>
              <div className="text-sm text-gray-500">En probation</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.averageGrade, 0) / students.length) : 0}
              </div>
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
                placeholder="Rechercher un étudiant..."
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
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {courses.map(course => (
                  <option key={course} value={course}>
                    {course === 'all' ? 'Tous les cours' : course}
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

      {/* Students Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredStudents.map((student) => (
          <div key={student.id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-600">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                  <p className="text-sm text-gray-500">{student.studentId}</p>
                  <p className="text-sm text-gray-600">{student.program} • {student.year}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                  {getStatusIcon(student.status)}
                  <span className="ml-1">{student.status}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Moyenne générale</span>
                <div className="flex items-center space-x-1">
                  {getGradeIcon(student.averageGrade)}
                  <span className="text-sm font-medium text-gray-900">{student.averageGrade}/20</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Taux de présence</span>
                <span className="text-sm font-medium text-gray-900">{student.attendance}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Dernière connexion</span>
                <span className="text-sm text-gray-500">{student.lastLogin}</span>
              </div>
            </div>

            {/* Courses */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Cours suivis</h4>
              <div className="flex flex-wrap gap-1">
                {student.courses.map((course, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Recent Assignments */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Devoirs récents</h4>
              <div className="space-y-2">
                {student.assignments.slice(0, 2).map((assignment, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{assignment.assignment}</span>
                    <div className="flex items-center space-x-2">
                      {assignment.grade && (
                        <span className="font-medium text-gray-900">{assignment.grade}/20</span>
                      )}
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium ${
                        assignment.status === 'Corrigé' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {assignment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedStudent(student)}
                className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                <Eye className="h-4 w-4 mr-1" />
                Voir détails
              </button>
              
              <div className="flex space-x-2">
                <button className="flex items-center text-gray-600 hover:text-gray-700 text-sm">
                  <MessageSquare className="h-4 w-4 mr-1" />
                  Contacter
                </button>
                <button className="flex items-center text-gray-600 hover:text-gray-700 text-sm">
                  <FileText className="h-4 w-4 mr-1" />
                  Notes
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="h-16 w-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-medium text-primary-600">
                      {selectedStudent.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h2>
                    <p className="text-gray-600">{selectedStudent.studentId} • {selectedStudent.program}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedStudent.averageGrade}</div>
                  <div className="text-sm text-gray-500">Moyenne générale</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedStudent.attendance}%</div>
                  <div className="text-sm text-gray-500">Taux de présence</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{selectedStudent.courses.length}</div>
                  <div className="text-sm text-gray-500">Cours suivis</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Contact Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations de contact</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">Dernière connexion: {selectedStudent.lastLogin}</span>
                    </div>
                  </div>
                </div>

                {/* Courses */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Cours suivis</h3>
                  <div className="space-y-2">
                    {selectedStudent.courses.map((course, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-gray-900">{course}</span>
                        <button className="text-primary-600 hover:text-primary-700 text-sm">
                          Voir notes
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Assignments */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Devoirs et évaluations</h3>
                <div className="space-y-3">
                  {selectedStudent.assignments.map((assignment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{assignment.assignment}</div>
                        <div className="text-sm text-gray-600">{assignment.course}</div>
                      </div>
                      <div className="text-right">
                        {assignment.grade && (
                          <div className="text-lg font-bold text-gray-900">{assignment.grade}/20</div>
                        )}
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                          assignment.status === 'Corrigé' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {assignment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedStudent(null)}
                className="btn-secondary"
              >
                Fermer
              </button>
              <button className="btn-primary">
                Contacter l'étudiant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TeacherStudents

