import { useState } from 'react'
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  GraduationCap, 
  Filter,
  Search,
  Download,
  Eye,
  Star,
  TrendingUp,
  FileText,
  X,
  CheckCircle
} from 'lucide-react'

// Données de démonstration
const mockCourses = [
  {
    id: 1,
    code: 'CS301',
    name: 'Algorithmes Avancés',
    instructor: 'Prof. Jean Martin',
    credits: 6,
    semester: 'Printemps 2024',
    schedule: 'Lun 09:00-11:00, Mer 14:00-16:00',
    room: 'A101',
    enrolled: true,
    grade: 16.5,
    attendance: 85,
    description: 'Étude approfondie des algorithmes de tri, de recherche et de graphes.',
    prerequisites: ['Algorithmes de base', 'Structures de données'],
    objectives: [
      'Maîtriser les algorithmes de tri avancés',
      'Comprendre les algorithmes de graphes',
      'Analyser la complexité algorithmique'
    ],
    materials: [
      { name: 'Syllabus du cours', type: 'PDF', size: '2.3 MB' },
      { name: 'TP1 - Algorithmes de tri', type: 'PDF', size: '1.1 MB' },
      { name: 'Cours 1 - Introduction', type: 'Video', size: '45 min' }
    ]
  },
  {
    id: 2,
    code: 'CS302',
    name: 'Base de Données',
    instructor: 'Prof. Sophie Bernard',
    credits: 5,
    semester: 'Printemps 2024',
    schedule: 'Mar 10:00-12:00, Jeu 09:00-11:00',
    room: 'B205',
    enrolled: true,
    grade: 14.0,
    attendance: 92,
    description: 'Concepts fondamentaux des bases de données relationnelles.',
    prerequisites: ['Informatique générale'],
    objectives: [
      'Modéliser des bases de données',
      'Écrire des requêtes SQL',
      'Optimiser les performances'
    ],
    materials: [
      { name: 'Manuel SQL', type: 'PDF', size: '5.2 MB' },
      { name: 'TP2 - Requêtes complexes', type: 'PDF', size: '0.8 MB' }
    ]
  },
  {
    id: 3,
    code: 'CS303',
    name: 'Réseaux Informatiques',
    instructor: 'Prof. Pierre Dubois',
    credits: 4,
    semester: 'Printemps 2024',
    schedule: 'Ven 14:00-16:00',
    room: 'C301',
    enrolled: true,
    grade: 18.0,
    attendance: 100,
    description: 'Architecture des réseaux et protocoles de communication.',
    prerequisites: ['Systèmes d\'exploitation'],
    objectives: [
      'Comprendre l\'architecture TCP/IP',
      'Configurer des réseaux',
      'Diagnostiquer les problèmes réseau'
    ],
    materials: [
      { name: 'Guide réseaux', type: 'PDF', size: '3.1 MB' },
      { name: 'Lab 3 - Configuration', type: 'PDF', size: '1.5 MB' }
    ]
  },
  {
    id: 4,
    code: 'CS304',
    name: 'Intelligence Artificielle',
    instructor: 'Prof. Marie Leclerc',
    credits: 6,
    semester: 'Printemps 2024',
    schedule: 'Mer 16:00-18:00, Ven 10:00-12:00',
    room: 'D402',
    enrolled: false,
    description: 'Introduction aux techniques d\'intelligence artificielle.',
    prerequisites: ['Mathématiques', 'Programmation'],
    objectives: [
      'Comprendre les algorithmes d\'IA',
      'Implémenter des solutions d\'IA',
      'Évaluer les performances'
    ],
    materials: []
  }
]

function StudentCourses() {
  const [courses, setCourses] = useState(mockCourses)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const filteredCourses = courses.filter(course => {
    const matchesFilter = filter === 'all' || 
      (filter === 'enrolled' && course.enrolled) ||
      (filter === 'available' && !course.enrolled)
    
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const enrolledCourses = courses.filter(course => course.enrolled)
  const totalCredits = enrolledCourses.reduce((sum, course) => sum + course.credits, 0)
  const averageGrade = enrolledCourses.length > 0 
    ? enrolledCourses.reduce((sum, course) => sum + (course.grade || 0), 0) / enrolledCourses.length 
    : 0

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mes cours</h1>
            <p className="text-blue-100 mt-1">
              {enrolledCourses.length} cours inscrits • {totalCredits} crédits
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{averageGrade.toFixed(1)}</div>
            <div className="text-blue-100">Moyenne générale</div>
          </div>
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
              <div className="text-2xl font-bold text-gray-900">{enrolledCourses.length}</div>
              <div className="text-sm text-gray-500">Cours inscrits</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <GraduationCap className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{totalCredits}</div>
              <div className="text-sm text-gray-500">Crédits</div>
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
              <div className="text-sm text-gray-500">Moyenne</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {Math.round(enrolledCourses.reduce((sum, course) => sum + (course.attendance || 0), 0) / enrolledCourses.length)}%
              </div>
              <div className="text-sm text-gray-500">Présence</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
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
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Tous les cours</option>
              <option value="enrolled">Cours inscrits</option>
              <option value="available">Cours disponibles</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="card p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-semibold text-gray-900">{course.name}</h3>
                  {course.enrolled && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                      Inscrit
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500">{course.code} • {course.credits} crédits</p>
                <p className="text-sm text-gray-600">{course.instructor}</p>
              </div>
              <div className="text-right">
                {course.enrolled && course.grade && (
                  <div className="text-2xl font-bold text-green-600">{course.grade}/20</div>
                )}
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                {course.schedule}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="h-4 w-4 mr-2" />
                Salle {course.room}
              </div>
              {course.enrolled && course.attendance && (
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="h-4 w-4 mr-2" />
                  Présence: {course.attendance}%
                </div>
              )}
            </div>

            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{course.description}</p>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedCourse(course)}
                className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
              >
                <Eye className="h-4 w-4 mr-1" />
                Voir détails
              </button>
              
              <div className="flex space-x-2">
                {course.materials.length > 0 && (
                  <button className="flex items-center text-gray-600 hover:text-gray-700 text-sm">
                    <Download className="h-4 w-4 mr-1" />
                    Matériaux
                  </button>
                )}
                {!course.enrolled && (
                  <button className="btn-primary text-sm px-3 py-1">
                    S'inscrire
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedCourse.name}</h2>
                  <p className="text-gray-600">{selectedCourse.code} • {selectedCourse.instructor}</p>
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
              {/* Course Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Informations du cours</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Crédits:</span>
                      <span className="font-medium">{selectedCourse.credits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Semestre:</span>
                      <span className="font-medium">{selectedCourse.semester}</span>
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

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Prérequis</h3>
                  <div className="space-y-1">
                    {selectedCourse.prerequisites.map((prereq, index) => (
                      <div key={index} className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-2" />
                        <span className="text-gray-600">{prereq}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-600">{selectedCourse.description}</p>
              </div>

              {/* Objectives */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Objectifs d'apprentissage</h3>
                <ul className="space-y-2">
                  {selectedCourse.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Materials */}
              {selectedCourse.materials.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Matériaux du cours</h3>
                  <div className="space-y-2">
                    {selectedCourse.materials.map((material, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <div className="font-medium text-gray-900">{material.name}</div>
                            <div className="text-sm text-gray-500">{material.type} • {material.size}</div>
                          </div>
                        </div>
                        <button className="text-primary-600 hover:text-primary-700">
                          <Download className="h-5 w-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedCourse(null)}
                className="btn-secondary"
              >
                Fermer
              </button>
              {!selectedCourse.enrolled && (
                <button className="btn-primary">
                  S'inscrire au cours
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentCourses
