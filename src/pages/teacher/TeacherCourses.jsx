import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Layout from '../../components/Layout'
import { 
  BookOpen, 
  Plus, 
  Edit, 
  Trash2,
  Users, 
  Calendar, 
  Clock, 
  MapPin, 
  FileText, 
  Save,
  X,
  Search,
  Filter,
  Eye,
  Download
} from 'lucide-react'

function TeacherCourses() {
  console.log('TeacherCourses component loaded')
  
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSemester, setFilterSemester] = useState('all')
  const [loading, setLoading] = useState(true)
  
  console.log('TeacherCourses state initialized:', { 
    courses: courses.length, 
    loading, 
    user: user?.email 
  })

  // Données d'exemple simplifiées
  const mockCourses = [
    { id: 1, name: 'Algorithmes Avancés', code: 'CS301', students: 45, semester: 'Printemps 2024', room: 'A101', schedule: 'Lun 09:00-11:00' },
    { id: 2, name: 'Base de Données', code: 'CS302', students: 38, semester: 'Printemps 2024', room: 'B205', schedule: 'Mer 14:00-16:00' },
    { id: 3, name: 'Réseaux Informatiques', code: 'CS303', students: 52, semester: 'Printemps 2024', room: 'C301', schedule: 'Ven 10:00-12:00' }
  ]

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      setCourses(mockCourses)
      setLoading(false)
      console.log('Courses loaded:', mockCourses.length)
    }, 1000)
  }, [])

  const handleAddCourse = () => {
    console.log('Ajouter un cours')
    setShowAddModal(true)
  }

  const handleEditCourse = (course) => {
    console.log('Modifier le cours:', course.name)
    setSelectedCourse(course)
    setShowEditModal(true)
  }

  const handleDeleteCourse = (courseId) => {
    console.log('Supprimer le cours:', courseId)
    if (confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
      setCourses(courses.filter(course => course.id !== courseId))
    }
  }

  // Données d'exemple
const mockCourses = [
  {
    id: 1,
      name: 'Algorithmes Avancés',
    code: 'CS301',
      description: 'Étude approfondie des algorithmes de tri, de recherche et de graphes',
    semester: 'Printemps 2024',
    credits: 6,
      maxStudents: 30,
      enrolledStudents: 28,
      schedule: [
        { day: 'Lundi', time: '08:00-10:00', location: 'Salle A101', type: 'Cours' },
        { day: 'Mercredi', time: '10:00-12:00', location: 'Labo Informatique', type: 'TP' }
      ],
      status: 'active',
      createdAt: '2024-01-15'
  },
  {
    id: 2,
      name: 'Base de Données',
    code: 'CS302',
      description: 'Conception et gestion de bases de données relationnelles',
    semester: 'Printemps 2024',
    credits: 5,
      maxStudents: 25,
      enrolledStudents: 23,
      schedule: [
        { day: 'Mardi', time: '14:00-16:00', location: 'Salle B203', type: 'Cours' },
        { day: 'Jeudi', time: '16:00-18:00', location: 'Labo BD', type: 'TP' }
      ],
      status: 'active',
      createdAt: '2024-01-10'
    }
  ]

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    semester: '',
    credits: '',
    maxStudents: '',
    schedule: [{ day: '', time: '', location: '', type: 'Cours' }]
  })

  useEffect(() => {
    // Simuler le chargement des données
    setTimeout(() => {
      setCourses(mockCourses)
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

  const handleScheduleChange = (index, field, value) => {
    const newSchedule = [...formData.schedule]
    newSchedule[index][field] = value
    setFormData(prev => ({
      ...prev,
      schedule: newSchedule
    }))
  }

  const addScheduleSlot = () => {
    setFormData(prev => ({
      ...prev,
      schedule: [...prev.schedule, { day: '', time: '', location: '', type: 'Cours' }]
    }))
  }

  const removeScheduleSlot = (index) => {
    if (formData.schedule.length > 1) {
      const newSchedule = formData.schedule.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        schedule: newSchedule
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newCourse = {
      id: Date.now(),
      ...formData,
      credits: parseInt(formData.credits),
      maxStudents: parseInt(formData.maxStudents),
      enrolledStudents: 0,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    }

    if (showEditModal && selectedCourse) {
      setCourses(prev => prev.map(course => 
        course.id === selectedCourse.id ? { ...newCourse, id: selectedCourse.id } : course
      ))
    } else {
      setCourses(prev => [newCourse, ...prev])
    }

    resetForm()
    setShowAddModal(false)
    setShowEditModal(false)
    setSelectedCourse(null)
  }

  const handleEdit = (course) => {
    setSelectedCourse(course)
    setFormData({
      name: course.name,
      code: course.code,
      description: course.description,
      semester: course.semester,
      credits: course.credits.toString(),
      maxStudents: course.maxStudents.toString(),
      schedule: course.schedule
    })
    setShowEditModal(true)
  }

  const handleDelete = (courseId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
      setCourses(prev => prev.filter(course => course.id !== courseId))
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      description: '',
      semester: '',
      credits: '',
      maxStudents: '',
      schedule: [{ day: '', time: '', location: '', type: 'Cours' }]
    })
  }

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSemester = filterSemester === 'all' || course.semester === filterSemester
    return matchesSearch && matchesSemester
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Actif'
      case 'inactive': return 'Inactif'
      case 'completed': return 'Terminé'
      default: return 'Inconnu'
    }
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
            <h1 className="text-2xl font-bold text-gray-900">Mes Cours</h1>
            <p className="text-gray-600">Gérez vos cours et votre emploi du temps</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Nouveau Cours
          </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Cours</p>
                <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
            </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
              <Users className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Étudiants Inscrits</p>
                <p className="text-2xl font-bold text-gray-900">
                  {courses.reduce((sum, course) => sum + course.enrolledStudents, 0)}
                </p>
            </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
              <Calendar className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Cours Actifs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {courses.filter(course => course.status === 'active').length}
                </p>
            </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
              <Award className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Crédits Total</p>
                <p className="text-2xl font-bold text-gray-900">
                  {courses.reduce((sum, course) => sum + course.credits, 0)}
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
                placeholder="Rechercher un cours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
            <div className="sm:w-48">
              <select
                value={filterSemester}
                onChange={(e) => setFilterSemester(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">Tous les semestres</option>
                <option value="Printemps 2024">Printemps 2024</option>
                <option value="Automne 2024">Automne 2024</option>
                <option value="Printemps 2025">Printemps 2025</option>
              </select>
          </div>
        </div>
      </div>

        {/* Courses List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Semestre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Étudiants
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
        {filteredCourses.map((course) => (
                  <tr key={course.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
              <div>
                        <div className="text-sm font-medium text-gray-900">{course.name}</div>
                        <div className="text-sm text-gray-500">{course.code} • {course.credits} crédits</div>
                </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {course.semester}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {course.enrolledStudents}/{course.maxStudents}
              </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div 
                  className="bg-primary-600 h-2 rounded-full" 
                          style={{ width: `${(course.enrolledStudents / course.maxStudents) * 100}%` }}
                ></div>
              </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(course.status)}`}>
                        {getStatusLabel(course.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
              <button
                          onClick={() => handleEdit(course)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Modifier"
              >
                          <Edit className="h-4 w-4" />
              </button>
                        <button
                          onClick={() => handleDelete(course.id)}
                          className="text-red-600 hover:text-red-900"
                          title="Supprimer"
                        >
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

        {/* Add/Edit Course Modal */}
        {(showAddModal || showEditModal) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {showEditModal ? 'Modifier le cours' : 'Nouveau cours'}
                  </h3>
                <button
                    onClick={() => {
                      setShowAddModal(false)
                      setShowEditModal(false)
                      setSelectedCourse(null)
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
                      Nom du cours *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Code du cours *
                    </label>
                    <input
                      type="text"
                      name="code"
                      value={formData.code}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
              </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Semestre *
                    </label>
                    <select
                      name="semester"
                      value={formData.semester}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    >
                      <option value="">Sélectionner</option>
                      <option value="Printemps 2024">Printemps 2024</option>
                      <option value="Automne 2024">Automne 2024</option>
                      <option value="Printemps 2025">Printemps 2025</option>
                    </select>
                    </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Crédits *
                    </label>
                    <input
                      type="number"
                      name="credits"
                      value={formData.credits}
                      onChange={handleInputChange}
                      min="1"
                      max="10"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                    </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre max d'étudiants *
                    </label>
                    <input
                      type="number"
                      name="maxStudents"
                      value={formData.maxStudents}
                      onChange={handleInputChange}
                      min="1"
                      max="100"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Schedule */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="block text-sm font-medium text-gray-700">
                      Emploi du temps
                    </label>
                    <button
                      type="button"
                      onClick={addScheduleSlot}
                      className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                    >
                      + Ajouter un créneau
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {formData.schedule.map((slot, index) => (
                      <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border border-gray-200 rounded-lg">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Jour
                          </label>
                          <select
                            value={slot.day}
                            onChange={(e) => handleScheduleChange(index, 'day', e.target.value)}
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-primary-500"
                          >
                            <option value="">Sélectionner</option>
                            <option value="Lundi">Lundi</option>
                            <option value="Mardi">Mardi</option>
                            <option value="Mercredi">Mercredi</option>
                            <option value="Jeudi">Jeudi</option>
                            <option value="Vendredi">Vendredi</option>
                            <option value="Samedi">Samedi</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Heure
                          </label>
                          <input
                            type="text"
                            value={slot.time}
                            onChange={(e) => handleScheduleChange(index, 'time', e.target.value)}
                            placeholder="08:00-10:00"
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-primary-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Lieu
                          </label>
                          <input
                            type="text"
                            value={slot.location}
                            onChange={(e) => handleScheduleChange(index, 'location', e.target.value)}
                            placeholder="Salle A101"
                            className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-primary-500"
                          />
                      </div>
                        <div className="flex items-end space-x-2">
                          <div className="flex-1">
                            <label className="block text-xs font-medium text-gray-700 mb-1">
                              Type
                            </label>
                            <select
                              value={slot.type}
                              onChange={(e) => handleScheduleChange(index, 'type', e.target.value)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-primary-500"
                            >
                              <option value="Cours">Cours</option>
                              <option value="TP">TP</option>
                              <option value="TD">TD</option>
                              <option value="Examen">Examen</option>
                            </select>
                          </div>
                          {formData.schedule.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeScheduleSlot(index)}
                              className="text-red-600 hover:text-red-800 p-1"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
            </div>

                {/* Actions */}
                <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false)
                      setShowEditModal(false)
                      setSelectedCourse(null)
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

export default TeacherCourses