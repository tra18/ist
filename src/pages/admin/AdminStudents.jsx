import { useState } from 'react'
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  Download, 
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  BookOpen,
  Award,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react'

// Données de démonstration
const mockStudents = [
  {
    id: 1,
    name: 'Marie Dupont',
    email: 'marie.dupont@university.com',
    phone: '+41 22 379 11 11',
    studentId: 'STU2024001',
    program: 'Informatique',
    year: '3ème année',
    enrollmentDate: '2021-09-01',
    status: 'Actif',
    averageGrade: 16.5,
    credits: 120,
    totalCredits: 180,
    attendance: 87,
    lastLogin: '2024-02-14',
    address: 'Rue du Général-Dufour 24, 1211 Genève 4',
    birthDate: '1998-05-15',
    nationality: 'Française'
  },
  {
    id: 2,
    name: 'Pierre Martin',
    email: 'pierre.martin@university.com',
    phone: '+41 22 379 22 22',
    studentId: 'STU2024002',
    program: 'Mathématiques',
    year: '2ème année',
    enrollmentDate: '2022-09-01',
    status: 'Actif',
    averageGrade: 14.2,
    credits: 80,
    totalCredits: 120,
    attendance: 92,
    lastLogin: '2024-02-13',
    address: 'Avenue de Champel 30, 1206 Genève',
    birthDate: '1999-08-22',
    nationality: 'Suisse'
  },
  {
    id: 3,
    name: 'Sophie Bernard',
    email: 'sophie.bernard@university.com',
    phone: '+41 22 379 33 33',
    studentId: 'STU2024003',
    program: 'Physique',
    year: '4ème année',
    enrollmentDate: '2020-09-01',
    status: 'Actif',
    averageGrade: 17.8,
    credits: 160,
    totalCredits: 180,
    attendance: 95,
    lastLogin: '2024-02-14',
    address: 'Rue de Carouge 45, 1205 Genève',
    birthDate: '1997-12-10',
    nationality: 'Française'
  },
  {
    id: 4,
    name: 'Thomas Dubois',
    email: 'thomas.dubois@university.com',
    phone: '+41 22 379 44 44',
    studentId: 'STU2024004',
    program: 'Économie',
    year: '1ère année',
    enrollmentDate: '2023-09-01',
    status: 'En probation',
    averageGrade: 11.5,
    credits: 40,
    totalCredits: 120,
    attendance: 65,
    lastLogin: '2024-02-10',
    address: 'Boulevard du Pont-d\'Arve 40, 1205 Genève',
    birthDate: '2000-03-18',
    nationality: 'Belge'
  },
  {
    id: 5,
    name: 'Emma Rodriguez',
    email: 'emma.rodriguez@university.com',
    phone: '+41 22 379 55 55',
    studentId: 'STU2024005',
    program: 'Biologie',
    year: '2ème année',
    enrollmentDate: '2022-09-01',
    status: 'Actif',
    averageGrade: 15.3,
    credits: 70,
    totalCredits: 120,
    attendance: 89,
    lastLogin: '2024-02-12',
    address: 'Rue de Lausanne 25, 1201 Genève',
    birthDate: '1999-11-05',
    nationality: 'Espagnole'
  }
]

function AdminStudents() {
  const [students, setStudents] = useState(mockStudents)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [programFilter, setProgramFilter] = useState('all')
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const programs = ['all', 'Informatique', 'Mathématiques', 'Physique', 'Économie', 'Biologie', 'Chimie']
  const statuses = ['all', 'Actif', 'En probation', 'Suspendu', 'Diplômé']

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || student.status === statusFilter
    const matchesProgram = programFilter === 'all' || student.program === programFilter
    
    return matchesSearch && matchesStatus && matchesProgram
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Actif': return 'bg-green-100 text-green-800'
      case 'En probation': return 'bg-yellow-100 text-yellow-800'
      case 'Suspendu': return 'bg-red-100 text-red-800'
      case 'Diplômé': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Actif': return <CheckCircle className="h-4 w-4" />
      case 'En probation': return <AlertCircle className="h-4 w-4" />
      case 'Suspendu': return <X className="h-4 w-4" />
      case 'Diplômé': return <Award className="h-4 w-4" />
      default: return <Users className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Gestion des étudiants</h1>
            <p className="text-blue-100 mt-1">
              {filteredStudents.length} étudiants • {students.filter(s => s.status === 'Actif').length} actifs
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouvel étudiant
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{students.length}</div>
              <div className="text-sm text-gray-500">Total étudiants</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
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
              <div className="text-2xl font-bold text-gray-900">{students.filter(s => s.status === 'Diplômé').length}</div>
              <div className="text-sm text-gray-500">Diplômés</div>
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
            
            <div className="flex items-center space-x-2">
              <select
                value={programFilter}
                onChange={(e) => setProgramFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {programs.map(program => (
                  <option key={program} value={program}>
                    {program === 'all' ? 'Tous les programmes' : program}
                  </option>
                ))}
              </select>
            </div>
            
            <button className="flex items-center text-primary-600 hover:text-primary-700">
              <Download className="h-5 w-5 mr-2" />
              Exporter
            </button>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Étudiant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Programme
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Moyenne
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Crédits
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
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-600">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        <div className="text-sm text-gray-500">{student.email}</div>
                        <div className="text-xs text-gray-400">ID: {student.studentId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.program}</div>
                    <div className="text-sm text-gray-500">{student.year}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                      {getStatusIcon(student.status)}
                      <span className="ml-1">{student.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{student.averageGrade}/20</div>
                    <div className="text-sm text-gray-500">
                      {student.averageGrade >= 16 ? 'Excellent' :
                       student.averageGrade >= 14 ? 'Bien' :
                       student.averageGrade >= 12 ? 'Satisfaisant' : 'Insuffisant'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.credits}/{student.totalCredits}</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-primary-600 h-2 rounded-full" 
                        style={{ width: `${(student.credits / student.totalCredits) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.attendance}%</div>
                    <div className={`text-sm ${student.attendance >= 80 ? 'text-green-600' : 'text-red-600'}`}>
                      {student.attendance >= 80 ? 'Bon' : 'Faible'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setSelectedStudent(student)}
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedStudent.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">
                        Né(e) le {new Date(selectedStudent.birthDate).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedStudent.nationality}</span>
                    </div>
                  </div>
                </div>

                {/* Academic Info */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations académiques</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <GraduationCap className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedStudent.program} • {selectedStudent.year}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">
                        Inscrit(e) depuis le {new Date(selectedStudent.enrollmentDate).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">{selectedStudent.credits}/{selectedStudent.totalCredits} crédits</span>
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-900">Moyenne: {selectedStudent.averageGrade}/20</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status and Performance */}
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
                  <div className="text-2xl font-bold text-gray-900">
                    {Math.round((selectedStudent.credits / selectedStudent.totalCredits) * 100)}%
                  </div>
                  <div className="text-sm text-gray-500">Progression</div>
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
                Modifier le profil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminStudents

