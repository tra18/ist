import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNotifications } from '../../components/SimpleNotificationSystem'
import jsPDF from 'jspdf'
import { 
  Award, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Download, 
  Filter,
  Eye,
  FileText,
  Calendar,
  BookOpen,
  Target,
  BarChart3,
  X,
  Star,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

// Données de démonstration
const mockGrades = [
  {
    id: 1,
    course: 'Algorithmes Avancés',
    code: 'CS301',
    instructor: 'Prof. Jean Martin',
    semester: 'Printemps 2024',
    grades: [
      { type: 'TP1', name: 'Algorithmes de tri', grade: 17.5, maxGrade: 20, weight: 0.2, date: '2024-01-15' },
      { type: 'TP2', name: 'Algorithmes de graphes', grade: 16.0, maxGrade: 20, weight: 0.2, date: '2024-01-25' },
      { type: 'Exam', name: 'Examen partiel', grade: 15.5, maxGrade: 20, weight: 0.3, date: '2024-02-10' },
      { type: 'Project', name: 'Projet final', grade: 18.0, maxGrade: 20, weight: 0.3, date: '2024-02-28' }
    ],
    average: 16.75,
    credits: 6,
    status: 'Terminé'
  },
  {
    id: 2,
    course: 'Base de Données',
    code: 'CS302',
    instructor: 'Prof. Sophie Bernard',
    semester: 'Printemps 2024',
    grades: [
      { type: 'TP1', name: 'Modélisation ER', grade: 14.5, maxGrade: 20, weight: 0.25, date: '2024-01-20' },
      { type: 'TP2', name: 'Requêtes SQL', grade: 13.0, maxGrade: 20, weight: 0.25, date: '2024-02-05' },
      { type: 'Exam', name: 'Examen final', grade: 14.5, maxGrade: 20, weight: 0.5, date: '2024-02-25' }
    ],
    average: 14.0,
    credits: 5,
    status: 'Terminé'
  },
  {
    id: 3,
    course: 'Réseaux Informatiques',
    code: 'CS303',
    instructor: 'Prof. Pierre Dubois',
    semester: 'Printemps 2024',
    grades: [
      { type: 'Lab', name: 'Configuration réseau', grade: 19.0, maxGrade: 20, weight: 0.3, date: '2024-01-30' },
      { type: 'Lab', name: 'Diagnostic réseau', grade: 17.5, maxGrade: 20, weight: 0.3, date: '2024-02-15' },
      { type: 'Exam', name: 'Examen final', grade: 17.5, maxGrade: 20, weight: 0.4, date: '2024-03-01' }
    ],
    average: 18.0,
    credits: 4,
    status: 'Terminé'
  },
  {
    id: 4,
    course: 'Programmation Web',
    code: 'CS304',
    instructor: 'Prof. Marie Leclerc',
    semester: 'Printemps 2024',
    grades: [
      { type: 'TP1', name: 'HTML/CSS', grade: 16.5, maxGrade: 20, weight: 0.2, date: '2024-02-01' },
      { type: 'TP2', name: 'JavaScript', grade: 15.0, maxGrade: 20, weight: 0.2, date: '2024-02-15' },
      { type: 'Project', name: 'Application web', grade: 18.5, maxGrade: 20, weight: 0.4, date: '2024-03-05' }
    ],
    average: 16.67,
    credits: 5,
    status: 'En cours'
  },
  {
    id: 5,
    course: 'Intelligence Artificielle',
    code: 'CS305',
    instructor: 'Prof. Thomas Moreau',
    semester: 'Printemps 2024',
    grades: [
      { type: 'TP1', name: 'Algorithmes génétiques', grade: 17.0, maxGrade: 20, weight: 0.3, date: '2024-02-10' }
    ],
    average: 17.0,
    credits: 6,
    status: 'En cours'
  }
]

function StudentGrades() {
  const { user } = useAuth()
  const { success, error, info } = useNotifications()
  const [grades, setGrades] = useState(mockGrades)
  const [selectedSemester, setSelectedSemester] = useState('all')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [filter, setFilter] = useState('all')

  const semesters = ['all', 'Printemps 2024', 'Automne 2023', 'Printemps 2023']

  const filteredGrades = grades.filter(grade => {
    const semesterMatch = selectedSemester === 'all' || grade.semester === selectedSemester
    const statusMatch = filter === 'all' || grade.status === filter
    return semesterMatch && statusMatch
  })

  const overallAverage = filteredGrades.length > 0 
    ? filteredGrades.reduce((sum, grade) => sum + grade.average, 0) / filteredGrades.length 
    : 0

  const totalCredits = filteredGrades.reduce((sum, grade) => sum + grade.credits, 0)

  const generateGradeReport = () => {
    const doc = new jsPDF()
    
    // Couleurs
    const primaryColor = [0, 102, 204] // Bleu IST
    const secondaryColor = [51, 51, 51] // Gris foncé
    const lightGray = [240, 240, 240]
    const greenColor = [34, 197, 94] // Vert pour les bonnes notes
    const redColor = [239, 68, 68] // Rouge pour les mauvaises notes
    
    // En-tête
    doc.setFillColor(...primaryColor)
    doc.rect(0, 0, 210, 25, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('INSTITUT SUPÉRIEUR DE TECHNOLOGIE', 105, 10, { align: 'center' })
    
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Mamou, Guinée', 105, 17, { align: 'center' })
    
    // Titre
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    doc.text('RELEVÉ DE NOTES', 105, 35, { align: 'center' })
    
    // Informations étudiant
    let yPos = 50
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('INFORMATIONS ÉTUDIANT', 105, yPos, { align: 'center' })
    
    yPos += 15
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`Étudiant: ${user?.name || 'Étudiant'}`, 20, yPos)
    doc.text(`ID Étudiant: ${user?.studentId || 'STU2024001'}`, 120, yPos)
    yPos += 8
    doc.text(`Programme: ${user?.program || 'Informatique'}`, 20, yPos)
    doc.text(`Année: ${user?.year || '3ème année'}`, 120, yPos)
    
    // Tableau des notes
    yPos += 20
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('NOTES - ANNÉE ACADÉMIQUE 2024-2025', 105, yPos, { align: 'center' })
    
    // En-tête du tableau
    yPos += 15
    doc.setFillColor(...lightGray)
    doc.rect(20, yPos - 5, 170, 8, 'F')
    
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text('Matière', 25, yPos)
    doc.text('Code', 80, yPos)
    doc.text('Note', 110, yPos)
    doc.text('Crédits', 140, yPos)
    doc.text('Statut', 170, yPos)
    
    yPos += 8
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    
    filteredGrades.forEach((course, index) => {
      if (yPos > 250) {
        doc.addPage()
        yPos = 20
      }
      
      // Couleur de fond alternée
      if (index % 2 === 0) {
        doc.setFillColor(250, 250, 250)
        doc.rect(20, yPos - 3, 170, 6, 'F')
      }
      
      doc.setTextColor(...secondaryColor)
      doc.text(course.course.substring(0, 20), 25, yPos)
      doc.text(course.code, 80, yPos)
      doc.text(`${course.average}/20`, 110, yPos)
      doc.text(course.credits.toString(), 140, yPos)
      
      // Couleur du statut
      if (course.status === 'Validé' || course.status === 'En cours') {
        doc.setTextColor(...greenColor)
      } else {
        doc.setTextColor(...redColor)
      }
      doc.text(course.status, 170, yPos)
      
      yPos += 6
    })
    
    // Résumé
    yPos += 10
    doc.setFillColor(...primaryColor)
    doc.rect(20, yPos - 5, 170, 20, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('RÉSUMÉ ACADÉMIQUE', 105, yPos, { align: 'center' })
    
    yPos += 8
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`MOYENNE GÉNÉRALE: ${overallAverage.toFixed(2)}/20`, 50, yPos)
    doc.text(`CRÉDITS TOTAUX: ${totalCredits}`, 130, yPos)
    yPos += 6
    doc.text(`STATUT: ${overallAverage >= 10 ? 'Admis(e)' : 'En cours'}`, 50, yPos)
    
    // Signature
    yPos += 20
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(9)
    doc.text('Ce relevé est délivré à la demande de l\'intéressé(e).', 105, yPos, { align: 'center' })
    
    yPos += 15
    doc.text(`Mamou, le ${new Date().toLocaleDateString('fr-FR')}`, 105, yPos, { align: 'center' })
    
    yPos += 20
    doc.setFontSize(10)
    doc.text('Signature du Directeur des Études', 105, yPos, { align: 'center' })
    doc.line(80, yPos + 5, 130, yPos + 5)
    
    // Télécharger le PDF
    doc.save(`Releve_notes_${user?.studentId || 'STU2024001'}.pdf`)
    
    success('Relevé de notes téléchargé avec succès', {
      title: 'Téléchargement réussi',
      details: `Fichier: Releve_notes_${user?.studentId || 'STU2024001'}.pdf`
    })
  }

  const gradeEvolution = filteredGrades.map(grade => ({
    course: grade.course.substring(0, 10) + '...',
    average: grade.average
  }))

  const gradeDistribution = [
    { range: '16-20', count: 3, color: '#10b981' },
    { range: '14-15.9', count: 1, color: '#3b82f6' },
    { range: '12-13.9', count: 0, color: '#f59e0b' },
    { range: '0-11.9', count: 0, color: '#ef4444' }
  ]

  const getGradeColor = (grade) => {
    if (grade >= 16) return 'text-green-600 bg-green-100'
    if (grade >= 14) return 'text-blue-600 bg-blue-100'
    if (grade >= 12) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getGradeIcon = (grade) => {
    if (grade >= 16) return <TrendingUp className="h-4 w-4" />
    if (grade >= 14) return <Minus className="h-4 w-4" />
    return <TrendingDown className="h-4 w-4" />
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Mes notes</h1>
            <p className="text-green-100 mt-1">
              {filteredGrades.length} cours • {totalCredits} crédits
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{overallAverage.toFixed(2)}</div>
            <div className="text-green-100">Moyenne générale</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Award className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{overallAverage.toFixed(2)}</div>
              <div className="text-sm text-gray-500">Moyenne générale</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{filteredGrades.length}</div>
              <div className="text-sm text-gray-500">Cours évalués</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{totalCredits}</div>
              <div className="text-sm text-gray-500">Crédits obtenus</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <BarChart3 className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">
                {gradeDistribution.reduce((sum, item) => sum + item.count, 0)}
              </div>
              <div className="text-sm text-gray-500">Évaluations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Evolution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Évolution des notes</h3>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={gradeEvolution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="course" />
                <YAxis domain={[0, 20]} />
                <Tooltip formatter={(value) => [`${value.toFixed(1)}/20`, 'Note']} />
                <Line type="monotone" dataKey="average" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grade Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Distribution des notes</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {semesters.map(semester => (
                  <option key={semester} value={semester}>
                    {semester === 'all' ? 'Tous les semestres' : semester}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les cours</option>
                <option value="Terminé">Cours terminés</option>
                <option value="En cours">Cours en cours</option>
              </select>
            </div>
          </div>
          
          <button 
            onClick={generateGradeReport}
            className="flex items-center text-primary-600 hover:text-primary-700"
          >
            <Download className="h-5 w-5 mr-2" />
            Télécharger le relevé
          </button>
        </div>
      </div>

      {/* Grades List */}
      <div className="space-y-4">
        {filteredGrades.map((course) => (
          <div key={course.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{course.course}</h3>
                <p className="text-sm text-gray-500">{course.code} • {course.instructor}</p>
                <p className="text-sm text-gray-600">{course.semester} • {course.credits} crédits</p>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getGradeColor(course.average)}`}>
                  {getGradeIcon(course.average)}
                  <span className="ml-1">{course.average.toFixed(2)}/20</span>
                </div>
                <div className="mt-2">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    course.status === 'Terminé' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {course.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {course.grades.map((grade, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      grade.type === 'Exam' ? 'bg-red-100 text-red-800' :
                      grade.type === 'Project' ? 'bg-purple-100 text-purple-800' :
                      grade.type === 'TP1' || grade.type === 'TP2' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {grade.type}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{grade.name}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(grade.date).toLocaleDateString('fr-FR')} • 
                        Poids: {(grade.weight * 100).toFixed(0)}%
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${getGradeColor(grade.grade).split(' ')[0]}`}>
                      {grade.grade.toFixed(1)}/{grade.maxGrade}
                    </div>
                    <div className="text-sm text-gray-500">
                      {((grade.grade / grade.maxGrade) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-end">
              <button className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium">
                <Eye className="h-4 w-4 mr-1" />
                Voir détails
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedCourse.course}</h2>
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

            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{selectedCourse.average.toFixed(2)}</div>
                  <div className="text-sm text-gray-500">Moyenne du cours</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{selectedCourse.credits}</div>
                  <div className="text-sm text-gray-500">Crédits</div>
                </div>
              </div>

              <div className="space-y-3">
                {selectedCourse.grades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{grade.name}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(grade.date).toLocaleDateString('fr-FR')} • 
                        Poids: {(grade.weight * 100).toFixed(0)}%
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xl font-bold ${getGradeColor(grade.grade).split(' ')[0]}`}>
                        {grade.grade.toFixed(1)}/{grade.maxGrade}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentGrades
