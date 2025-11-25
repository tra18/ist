import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Layout from '../../components/Layout'
import {
  Award,
  Users,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  Star,
  TrendingUp,
  TrendingDown,
  Minus,
  Save,
  X
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

function TeacherGrading() {
  const { user } = useAuth()
  const [assignments, setAssignments] = useState([])
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [showGradingModal, setShowGradingModal] = useState(false)
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [loading, setLoading] = useState(true)

  // Données d'exemple
  const mockAssignments = [
    {
      id: 1,
      title: 'Projet Algorithmes de Tri',
      courseName: 'Algorithmes Avancés',
      courseCode: 'CS301',
      maxPoints: 100,
      dueDate: '2024-12-20T23:59:00',
      totalSubmissions: 25,
      gradedSubmissions: 18,
      averageGrade: 78.5
    },
    {
      id: 2,
      title: 'TP Base de Données',
      courseName: 'Base de Données',
      courseCode: 'CS302',
      maxPoints: 50,
      dueDate: '2024-12-18T16:00:00',
      totalSubmissions: 20,
      gradedSubmissions: 15,
      averageGrade: 82.3
    }
  ]

  const mockSubmissions = [
    {
      id: 1,
      assignmentId: 1,
      studentId: 'STU001',
      studentName: 'Aminata Diallo',
      studentEmail: 'aminata.diallo@student.ist-mamou.edu.gn',
      submittedAt: '2024-12-19T14:30:00',
      grade: 85,
      maxGrade: 100,
      status: 'graded',
      feedback: 'Excellent travail ! Code bien structuré et analyse approfondie.',
      attachments: ['rapport.pdf', 'code.zip'],
      lateSubmission: false
    },
    {
      id: 2,
      assignmentId: 1,
      studentId: 'STU002',
      studentName: 'Mohamed Camara',
      studentEmail: 'mohamed.camara@student.ist-mamou.edu.gn',
      submittedAt: '2024-12-20T22:45:00',
      grade: null,
      maxGrade: 100,
      status: 'submitted',
      feedback: '',
      attachments: ['projet.pdf', 'source_code.zip'],
      lateSubmission: false
    },
    {
      id: 3,
      assignmentId: 1,
      studentId: 'STU003',
      studentName: 'Fatoumata Bah',
      studentEmail: 'fatoumata.bah@student.ist-mamou.edu.gn',
      submittedAt: '2024-12-21T08:15:00',
      grade: 72,
      maxGrade: 100,
      status: 'graded',
      feedback: 'Bon travail mais quelques erreurs dans l\'implémentation.',
      attachments: ['rapport.pdf'],
      lateSubmission: true
    }
  ]

  const [gradingData, setGradingData] = useState({
    grade: '',
    feedback: ''
  })

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      setAssignments(mockAssignments)
      setSubmissions(mockSubmissions)
      setLoading(false)
    }, 1000)
  }, [])

  const handleAssignmentSelect = (assignment) => {
    setSelectedAssignment(assignment)
    const assignmentSubmissions = submissions.filter(sub => sub.assignmentId === assignment.id)
    setSubmissions(assignmentSubmissions)
  }

  const handleGradeSubmission = (submission) => {
    setSelectedSubmission(submission)
    setGradingData({
      grade: submission.grade ? submission.grade.toString() : '',
      feedback: submission.feedback || ''
    })
    setShowGradingModal(true)
  }

  const handleGradingSubmit = (e) => {
    e.preventDefault()
    
    if (selectedSubmission) {
      const updatedSubmission = {
        ...selectedSubmission,
        grade: parseFloat(gradingData.grade),
        feedback: gradingData.feedback,
        status: 'graded',
        gradedAt: new Date().toISOString()
      }

      setSubmissions(prev => prev.map(sub => 
        sub.id === selectedSubmission.id ? updatedSubmission : sub
      ))

      // Mettre à jour les statistiques de l'assignment
      setAssignments(prev => prev.map(assignment => {
        if (assignment.id === selectedAssignment.id) {
          const gradedCount = submissions.filter(sub => 
            sub.assignmentId === assignment.id && sub.status === 'graded'
          ).length + 1
          
          const totalGrades = submissions
            .filter(sub => sub.assignmentId === assignment.id && sub.grade !== null)
            .reduce((sum, sub) => sum + sub.grade, 0) + parseFloat(gradingData.grade)
          
          return {
            ...assignment,
            gradedSubmissions: gradedCount,
            averageGrade: totalGrades / gradedCount
          }
        }
        return assignment
      }))
    }

    setShowGradingModal(false)
    setSelectedSubmission(null)
    setGradingData({ grade: '', feedback: '' })
  }

  const getStatusInfo = (status) => {
    switch (status) {
      case 'graded': return { label: 'Noté', color: 'bg-green-100 text-green-800', icon: CheckCircle }
      case 'submitted': return { label: 'Soumis', color: 'bg-blue-100 text-blue-800', icon: Clock }
      case 'late': return { label: 'En retard', color: 'bg-red-100 text-red-800', icon: AlertCircle }
      default: return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle }
    }
  }

  const getGradeColor = (grade, maxGrade) => {
    const percentage = (grade / maxGrade) * 100
    if (percentage >= 80) return 'text-green-600'
    if (percentage >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getGradeLabel = (grade, maxGrade) => {
    const percentage = (grade / maxGrade) * 100
    if (percentage >= 80) return 'Excellent'
    if (percentage >= 70) return 'Bien'
    if (percentage >= 60) return 'Assez bien'
    if (percentage >= 50) return 'Passable'
    return 'Insuffisant'
  }

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         submission.studentEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || submission.status === filterStatus
    return matchesSearch && matchesStatus
  })

  // Données pour les graphiques
  const gradeDistribution = submissions
    .filter(sub => sub.grade !== null)
    .reduce((acc, sub) => {
      const range = Math.floor(sub.grade / 10) * 10
      const key = `${range}-${range + 9}`
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

  const chartData = Object.entries(gradeDistribution).map(([range, count]) => ({
    range,
    count
  }))

  const statusData = [
    { name: 'Notés', value: submissions.filter(s => s.status === 'graded').length, color: '#10B981' },
    { name: 'En attente', value: submissions.filter(s => s.status === 'submitted').length, color: '#3B82F6' },
    { name: 'En retard', value: submissions.filter(s => s.lateSubmission).length, color: '#EF4444' }
  ]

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
            <h1 className="text-2xl font-bold text-gray-900">Notation des Étudiants</h1>
            <p className="text-gray-600">Évaluez et notez les travaux de vos étudiants</p>
          </div>
        </div>

        {/* Assignment Selection */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sélectionner un devoir</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assignments.map(assignment => (
              <div
                key={assignment.id}
                onClick={() => handleAssignmentSelect(assignment)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                  selectedAssignment?.id === assignment.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h4 className="font-semibold text-gray-900 mb-2">{assignment.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{assignment.courseName} ({assignment.courseCode})</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Soumissions:</span>
                    <span className="font-medium">{assignment.totalSubmissions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Notées:</span>
                    <span className="font-medium">{assignment.gradedSubmissions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Moyenne:</span>
                    <span className="font-medium">{assignment.averageGrade.toFixed(1)}/100</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedAssignment && (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Soumissions</p>
                    <p className="text-2xl font-bold text-gray-900">{selectedAssignment.totalSubmissions}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Notées</p>
                    <p className="text-2xl font-bold text-gray-900">{selectedAssignment.gradedSubmissions}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <Award className="h-8 w-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Moyenne</p>
                    <p className="text-2xl font-bold text-gray-900">{selectedAssignment.averageGrade.toFixed(1)}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <Clock className="h-8 w-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">En Attente</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {selectedAssignment.totalSubmissions - selectedAssignment.gradedSubmissions}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribution des Notes</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Statut des Soumissions</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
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
                      placeholder="Rechercher un étudiant..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="sm:w-48">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="all">Tous les statuts</option>
                    <option value="graded">Notés</option>
                    <option value="submitted">En attente</option>
                    <option value="late">En retard</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Submissions List */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Étudiant
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date de soumission
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Note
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
                    {filteredSubmissions.map((submission) => {
                      const statusInfo = getStatusInfo(submission.status)
                      return (
                        <tr key={submission.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{submission.studentName}</div>
                              <div className="text-sm text-gray-500">{submission.studentEmail}</div>
                              {submission.lateSubmission && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 mt-1">
                                  <AlertCircle className="h-3 w-3 mr-1" />
                                  En retard
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {new Date(submission.submittedAt).toLocaleDateString('fr-FR', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {submission.grade !== null ? (
                              <div>
                                <div className={`text-sm font-medium ${getGradeColor(submission.grade, submission.maxGrade)}`}>
                                  {submission.grade}/{submission.maxGrade}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {getGradeLabel(submission.grade, submission.maxGrade)}
                                </div>
                              </div>
                            ) : (
                              <span className="text-sm text-gray-500">Non noté</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${statusInfo.color}`}>
                              <statusInfo.icon className="h-3 w-3 mr-1" />
                              {statusInfo.label}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleGradeSubmission(submission)}
                                className="text-primary-600 hover:text-primary-900"
                                title="Noter"
                              >
                                <Award className="h-4 w-4" />
                              </button>
                              <button
                                className="text-gray-600 hover:text-gray-900"
                                title="Voir les fichiers"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button
                                className="text-gray-600 hover:text-gray-900"
                                title="Télécharger"
                              >
                                <Download className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Grading Modal */}
        {showGradingModal && selectedSubmission && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Noter: {selectedSubmission.studentName}
                  </h3>
                  <button
                    onClick={() => {
                      setShowGradingModal(false)
                      setSelectedSubmission(null)
                      setGradingData({ grade: '', feedback: '' })
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleGradingSubmit} className="p-6 space-y-6">
                {/* Student Info */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Informations de l'étudiant</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Nom:</span>
                      <span className="ml-2 font-medium">{selectedSubmission.studentName}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <span className="ml-2 font-medium">{selectedSubmission.studentEmail}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Soumis le:</span>
                      <span className="ml-2 font-medium">
                        {new Date(selectedSubmission.submittedAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Fichiers:</span>
                      <span className="ml-2 font-medium">{selectedSubmission.attachments.length}</span>
                    </div>
                  </div>
                </div>

                {/* Grade Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note (sur {selectedSubmission.maxGrade}) *
                  </label>
                  <input
                    type="number"
                    value={gradingData.grade}
                    onChange={(e) => setGradingData(prev => ({ ...prev, grade: e.target.value }))}
                    min="0"
                    max={selectedSubmission.maxGrade}
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Feedback */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Commentaires et feedback
                  </label>
                  <textarea
                    value={gradingData.feedback}
                    onChange={(e) => setGradingData(prev => ({ ...prev, feedback: e.target.value }))}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Donnez des commentaires constructifs à l'étudiant..."
                  />
                </div>

                {/* Attachments */}
                {selectedSubmission.attachments.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fichiers soumis
                    </label>
                    <div className="space-y-2">
                      {selectedSubmission.attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                          <div className="flex items-center">
                            <FileText className="h-4 w-4 text-gray-600 mr-2" />
                            <span className="text-sm text-gray-700">{file}</span>
                          </div>
                          <button
                            type="button"
                            className="text-primary-600 hover:text-primary-800"
                          >
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowGradingModal(false)
                      setSelectedSubmission(null)
                      setGradingData({ grade: '', feedback: '' })
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition flex items-center"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Enregistrer la note
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default TeacherGrading

