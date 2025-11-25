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
  Search,
  Eye,
  X
} from 'lucide-react'

function TeacherCoursesSimple() {
  console.log('TeacherCoursesSimple component loaded')
  
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [newCourse, setNewCourse] = useState({
    name: '',
    code: '',
    description: '',
    semester: 'Printemps 2024',
    room: '',
    schedule: '',
    students: 0
  })
  
  console.log('TeacherCoursesSimple state initialized:', { 
    courses: courses.length, 
    loading, 
    user: user?.email 
  })

  // Données d'exemple
  const mockCourses = [
    { 
      id: 1, 
      name: 'Algorithmes Avancés', 
      code: 'CS301', 
      students: 45, 
      semester: 'Printemps 2024', 
      room: 'A101', 
      schedule: 'Lun 09:00-11:00',
      description: 'Étude approfondie des algorithmes de tri, de recherche et de graphes'
    },
    { 
      id: 2, 
      name: 'Base de Données', 
      code: 'CS302', 
      students: 38, 
      semester: 'Printemps 2024', 
      room: 'B205', 
      schedule: 'Mer 14:00-16:00',
      description: 'Conception et gestion de bases de données relationnelles'
    },
    { 
      id: 3, 
      name: 'Réseaux Informatiques', 
      code: 'CS303', 
      students: 52, 
      semester: 'Printemps 2024', 
      room: 'C301', 
      schedule: 'Ven 10:00-12:00',
      description: 'Architecture et protocoles des réseaux informatiques'
    }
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
    console.log('Bouton Ajouter un cours cliqué')
    console.log('Ouverture du modal d\'ajout')
    setShowAddModal(true)
  }

  const handleEditCourse = (course) => {
    console.log('Modifier le cours:', course.name)
    alert(`Modification du cours: ${course.name}`)
  }

  const handleDeleteCourse = (courseId) => {
    console.log('Supprimer le cours:', courseId)
    if (confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
      setCourses(courses.filter(course => course.id !== courseId))
    }
  }

  // Fonction pour générer automatiquement le code du cours
  const generateCourseCode = (courseName) => {
    if (!courseName) return ''
    
    // Prendre les premières lettres de chaque mot
    const words = courseName.split(' ')
    let code = ''
    
    if (words.length === 1) {
      // Un seul mot : prendre les 3 premières lettres
      code = words[0].substring(0, 3).toUpperCase()
    } else {
      // Plusieurs mots : prendre la première lettre de chaque mot
      code = words.map(word => word.charAt(0)).join('').toUpperCase()
    }
    
    // Ajouter un numéro séquentiel pour éviter les doublons
    const existingCodes = courses.map(course => course.code)
    let finalCode = code
    let counter = 1
    
    while (existingCodes.includes(finalCode)) {
      finalCode = `${code}${counter}`
      counter++
    }
    
    return finalCode
  }

  const handleCreateCourse = () => {
    console.log('Création du cours:', newCourse)
    
    // Validation des champs requis
    if (!newCourse.name || !newCourse.description) {
      alert('Veuillez remplir tous les champs obligatoires')
      return
    }

    // Générer automatiquement le code du cours
    const generatedCode = generateCourseCode(newCourse.name)
    console.log('Code généré automatiquement:', generatedCode)

    // Créer le nouveau cours
    const course = {
      id: Date.now(),
      name: newCourse.name,
      code: generatedCode,
      description: newCourse.description,
      semester: newCourse.semester,
      room: newCourse.room,
      schedule: newCourse.schedule,
      students: newCourse.students
    }

    // Ajouter à la liste
    setCourses([...courses, course])
    
    // Fermer le modal et réinitialiser le formulaire
    setShowAddModal(false)
    setNewCourse({
      name: '',
      code: '',
      description: '',
      semester: 'Printemps 2024',
      room: '',
      schedule: '',
      students: 0
    })

    console.log('Cours créé avec succès:', course.name)
    alert(`Cours "${course.name}" créé avec succès !`)
  }

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <Layout>
        <div className="p-6">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Chargement des cours...</p>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mes Cours</h1>
            <p className="text-gray-600">Gérez vos cours et planifications</p>
          </div>
          <button 
            onClick={handleAddCourse}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Ajouter un cours
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un cours..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Courses List */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Mes Cours ({filteredCourses.length})
            </h2>
            
            {filteredCourses.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Aucun cours trouvé</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredCourses.map((course) => (
                  <div key={course.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-4">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <BookOpen className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">{course.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{course.description}</p>
                          <div className="flex items-center space-x-6 text-sm text-gray-500">
                            <div className="flex items-center">
                              <span className="font-medium">Code:</span>
                              <span className="ml-1">{course.code}</span>
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-1" />
                              <span>{course.students} étudiants</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              <span>{course.semester}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span>{course.room}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{course.schedule}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEditCourse(course)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                          title="Modifier le cours"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          title="Supprimer le cours"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button
                          className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                          title="Voir les détails"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Success Message */}
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <h3 className="font-medium text-green-800">✅ Page Mes Cours Fonctionnelle</h3>
          <p className="text-sm text-green-600 mt-1">
            Cette page se charge correctement. La navigation vers /teacher/courses fonctionne maintenant !
          </p>
        </div>

        {/* Modal Ajouter un Cours */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Ajouter un Cours</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom du cours *
                  </label>
                  <input
                    type="text"
                    value={newCourse.name}
                    onChange={(e) => {
                      setNewCourse({...newCourse, name: e.target.value})
                      console.log('Nom du cours changé:', e.target.value)
                      console.log('Code généré:', generateCourseCode(e.target.value))
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Algorithmes Avancés"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Code du cours (généré automatiquement)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={generateCourseCode(newCourse.name)}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-600 pr-10"
                      placeholder="Le code sera généré automatiquement"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Généré automatiquement"></div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Le code est généré automatiquement à partir du nom du cours
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Description du cours..."
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Salle
                    </label>
                    <input
                      type="text"
                      value={newCourse.room}
                      onChange={(e) => setNewCourse({...newCourse, room: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ex: A101"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Horaire
                    </label>
                    <input
                      type="text"
                      value={newCourse.schedule}
                      onChange={(e) => setNewCourse({...newCourse, schedule: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ex: Lun 09:00-11:00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre d'étudiants
                  </label>
                  <input
                    type="number"
                    value={newCourse.students}
                    onChange={(e) => setNewCourse({...newCourse, students: parseInt(e.target.value) || 0})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleCreateCourse}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Créer le Cours
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default TeacherCoursesSimple
