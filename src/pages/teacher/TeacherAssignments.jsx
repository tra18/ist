import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Layout from '../../components/Layout'
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Clock,
  Users,
  Download,
  Upload,
  Eye,
  CheckCircle,
  AlertCircle,
  Search,
  Filter,
  Save,
  X,
  BookOpen
} from 'lucide-react'

function TeacherAssignments() {
  const { user } = useAuth()
  const [assignments, setAssignments] = useState([])
  const [courses, setCourses] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCourse, setFilterCourse] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [loading, setLoading] = useState(true)

  // Données d'exemple
  const mockCourses = [
    { id: 1, name: 'Algorithmes Avancés', code: 'CS301' },
    { id: 2, name: 'Base de Données', code: 'CS302' },
    { id: 3, name: 'Réseaux', code: 'CS303' }
  ]

  const mockAssignments = [
    {
      id: 1,
      title: 'Projet Algorithmes de Tri',
      description: 'Implémentez et comparez différents algorithmes de tri (tri à bulles, tri rapide, tri par fusion)',
      courseId: 1,
      courseName: 'Algorithmes Avancés',
      courseCode: 'CS301',
      dueDate: '2024-12-20T23:59:00',
      maxPoints: 100,
      type: 'project',
      status: 'active',
      submissions: 25,
      totalStudents: 28,
      createdAt: '2024-12-01',
      instructions: 'Rendu en format PDF avec code source et rapport d\'analyse',
      attachments: ['instructions.pdf', 'exemple_code.java']
    },
    {
      id: 2,
      title: 'TP Base de Données - Requêtes SQL',
      description: 'Créer des requêtes SQL complexes sur la base de données fournie',
      courseId: 2,
      courseName: 'Base de Données',
      courseCode: 'CS302',
      dueDate: '2024-12-18T16:00:00',
      maxPoints: 50,
      type: 'homework',
      status: 'active',
      submissions: 20,
      totalStudents: 23,
      createdAt: '2024-12-05',
      instructions: 'Utiliser MySQL Workbench pour les requêtes',
      attachments: ['database_schema.sql', 'sample_data.sql']
    },
    {
      id: 3,
      title: 'Examen Réseaux - Partie Pratique',
      description: 'Configuration de routeurs et analyse de trafic réseau',
      courseId: 3,
      courseName: 'Réseaux',
      courseCode: 'CS303',
      dueDate: '2024-12-15T12:00:00',
      maxPoints: 80,
      type: 'exam',
      status: 'completed',
      submissions: 30,
      totalStudents: 30,
      createdAt: '2024-11-28',
      instructions: 'Examen en laboratoire avec accès à Packet Tracer',
      attachments: ['exam_instructions.pdf']
    }
  ]

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    courseId: '',
    dueDate: '',
    maxPoints: '',
    type: 'homework',
    instructions: '',
    attachments: []
  })

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      setCourses(mockCourses)
      setAssignments(mockAssignments)
      setLoading(false)
    }, 1000)
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const selectedCourse = courses.find(course => course.id === parseInt(formData.courseId))
    
    const newAssignment = {
      id: Date.now(),
      ...formData,
      courseName: selectedCourse?.name || '',
      courseCode: selectedCourse?.code || '',
      maxPoints: parseInt(formData.maxPoints),
      status: 'active',
      submissions: 0,
      totalStudents: 0, // En production, récupérer depuis la base de données
      createdAt: new Date().toISOString().split('T')[0],
      attachments: formData.attachments
    }

    if (showEditModal && selectedAssignment) {
      setAssignments(prev => prev.map(assignment => 
        assignment.id === selectedAssignment.id ? { ...newAssignment, id: selectedAssignment.id } : assignment
      ))
    } else {
      setAssignments(prev => [newAssignment, ...prev])
    }

    resetForm()
    setShowAddModal(false)
    setShowEditModal(false)
    setSelectedAssignment(null)
  }

  const handleEdit = (assignment) => {
    setSelectedAssignment(assignment)
    setFormData({
      title: assignment.title,
      description: assignment.description,
      courseId: assignment.courseId.toString(),
      dueDate: assignment.dueDate.split('T')[0] + 'T' + assignment.dueDate.split('T')[1].substring(0, 5),
      maxPoints: assignment.maxPoints.toString(),
      type: assignment.type,
      instructions: assignment.instructions,
      attachments: assignment.attachments
    })
    setShowEditModal(true)
  }

  const handleDelete = (assignmentId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce devoir ?')) {
      setAssignments(prev => prev.filter(assignment => assignment.id !== assignmentId))
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      courseId: '',
      dueDate: '',
      maxPoints: '',
      type: 'homework',
      instructions: '',
      attachments: []
    })
  }

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.courseName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = filterCourse === 'all' || assignment.courseId.toString() === filterCourse
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus
    return matchesSearch && matchesCourse && matchesStatus
  })

  const getTypeInfo = (type) => {
    switch (type) {
      case 'homework': return { label: 'Devoir', color: 'bg-blue-100 text-blue-800', icon: FileText }
      case 'project': return { label: 'Projet', color: 'bg-green-100 text-green-800', icon: BookOpen }
      case 'exam': return { label: 'Examen', color: 'bg-red-100 text-red-800', icon: Calendar }
      default: return { label: 'Autre', color: 'bg-gray-100 text-gray-800', icon: FileText }
    }
  }

  const getStatusInfo = (status) => {
    switch (status) {
      case 'active': return { label: 'Actif', color: 'bg-green-100 text-green-800', icon: CheckCircle }
      case 'completed': return { label: 'Terminé', color: 'bg-gray-100 text-gray-800', icon: CheckCircle }
      case 'draft': return { label: 'Brouillon', color: 'bg-yellow-100 text-yellow-800', icon: AlertCircle }
      default: return { label: 'Inconnu', color: 'bg-gray-100 text-gray-800', icon: AlertCircle }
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

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString()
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
            <h1 className="text-2xl font-bold text-gray-900">Devoirs et Projets</h1>
            <p className="text-gray-600">Gérez les devoirs, projets et examens de vos cours</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouveau Devoir
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Devoirs</p>
                <p className="text-2xl font-bold text-gray-900">{assignments.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Actifs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {assignments.filter(a => a.status === 'active').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Soumissions</p>
                <p className="text-2xl font-bold text-gray-900">
                  {assignments.reduce((sum, a) => sum + a.submissions, 0)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">En Retard</p>
                <p className="text-2xl font-bold text-gray-900">
                  {assignments.filter(a => isOverdue(a.dueDate) && a.status === 'active').length}
                </p>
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
                  placeholder="Rechercher un devoir..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les cours</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id.toString()}>
                    {course.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:w-48">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actif</option>
                <option value="completed">Terminé</option>
                <option value="draft">Brouillon</option>
              </select>
            </div>
          </div>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {filteredAssignments.map((assignment) => {
            const typeInfo = getTypeInfo(assignment.type)
            const statusInfo = getStatusInfo(assignment.status)
            const overdue = isOverdue(assignment.dueDate)
            
            return (
              <div key={assignment.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <typeInfo.icon className="h-5 w-5 text-primary-600 mr-2" />
                      <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                      <span className={`ml-3 px-2 py-1 text-xs font-medium rounded-full ${typeInfo.color}`}>
                        {typeInfo.label}
                      </span>
                      <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${statusInfo.color}`}>
                        {statusInfo.label}
                      </span>
                      {overdue && (
                        <span className="ml-2 px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                          En retard
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2">{assignment.description}</p>
                    <div className="flex items-center text-sm text-gray-500 space-x-4">
                      <span className="flex items-center">
                        <BookOpen className="h-4 w-4 mr-1" />
                        {assignment.courseName} ({assignment.courseCode})
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Échéance: {formatDate(assignment.dueDate)}
                      </span>
                      <span className="flex items-center">
                        <FileText className="h-4 w-4 mr-1" />
                        {assignment.maxPoints} points
                      </span>
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {assignment.submissions}/{assignment.totalStudents} soumissions
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(assignment)}
                      className="text-primary-600 hover:text-primary-900 p-2"
                      title="Modifier"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(assignment.id)}
                      className="text-red-600 hover:text-red-900 p-2"
                      title="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Taux de soumission</span>
                    <span>{Math.round((assignment.submissions / assignment.totalStudents) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full" 
                      style={{ width: `${(assignment.submissions / assignment.totalStudents) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Instructions and Attachments */}
                {assignment.instructions && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Instructions:</h4>
                    <p className="text-sm text-gray-600">{assignment.instructions}</p>
                  </div>
                )}

                {assignment.attachments && assignment.attachments.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Fichiers joints:</h4>
                    <div className="flex flex-wrap gap-2">
                      {assignment.attachments.map((file, index) => (
                        <div key={index} className="flex items-center bg-gray-100 rounded-lg px-3 py-1">
                          <FileText className="h-4 w-4 text-gray-600 mr-2" />
                          <span className="text-sm text-gray-700">{file}</span>
                          <button className="ml-2 text-primary-600 hover:text-primary-800">
                            <Download className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button className="btn-secondary flex items-center text-sm">
                    <Eye className="h-4 w-4 mr-2" />
                    Voir les soumissions
                  </button>
                  <button className="btn-primary flex items-center text-sm">
                    <Download className="h-4 w-4 mr-2" />
                    Télécharger tout
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Add/Edit Assignment Modal */}
        {(showAddModal || showEditModal) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {showEditModal ? 'Modifier le devoir' : 'Nouveau devoir'}
                  </h3>
                  <button
                    onClick={() => {
                      setShowAddModal(false)
                      setShowEditModal(false)
                      setSelectedAssignment(null)
                      resetForm()
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Titre du devoir *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cours *
                    </label>
                    <select
                      name="courseId"
                      value={formData.courseId}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="">Sélectionner un cours</option>
                      {courses.map(course => (
                        <option key={course.id} value={course.id}>
                          {course.name} ({course.code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date d'échéance *
                    </label>
                    <input
                      type="datetime-local"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Points maximum *
                    </label>
                    <input
                      type="number"
                      name="maxPoints"
                      value={formData.maxPoints}
                      onChange={handleInputChange}
                      min="1"
                      max="1000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="homework">Devoir</option>
                      <option value="project">Projet</option>
                      <option value="exam">Examen</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instructions détaillées
                  </label>
                  <textarea
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Instructions spécifiques pour les étudiants..."
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false)
                      setShowEditModal(false)
                      setSelectedAssignment(null)
                      resetForm()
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
                    {showEditModal ? 'Modifier' : 'Créer'}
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

export default TeacherAssignments

