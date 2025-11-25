import { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { useNotifications } from '../../components/SimpleNotificationSystem'
import { Users, X } from 'lucide-react'

function AdminUsersReplacement() {
  console.log('AdminUsersReplacement component loaded')
  
  const { success, error } = useNotifications()
  const [users, setUsers] = useState([])
  const [showAddTeacherModal, setShowAddTeacherModal] = useState(false)
  const [newTeacher, setNewTeacher] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: ''
  })
  
  console.log('AdminUsersReplacement state:', { 
    users: users.length, 
    showAddTeacherModal 
  })

  const loadUsers = () => {
    try {
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]')
      setUsers(storedUsers)
      console.log('Users loaded:', storedUsers.length)
    } catch (error) {
      console.error('Error loading users:', error)
      setUsers([])
    }
  }

  const createTeacher = () => {
    try {
      if (!newTeacher.firstName || !newTeacher.lastName || !newTeacher.email || !newTeacher.department) {
        error('Veuillez remplir tous les champs obligatoires')
        return
      }

      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      const emailExists = existingUsers.find(user => user.email === newTeacher.email)
      
      if (emailExists) {
        error('Un utilisateur avec cet email existe déjà')
        return
      }

      const teacher = {
        id: `teacher-${Date.now()}`,
        email: newTeacher.email,
        password: 'demo123',
        firstName: newTeacher.firstName,
        lastName: newTeacher.lastName,
        role: 'teacher',
        department: newTeacher.department,
        title: 'Professeur',
        employeeId: `EMP-${Date.now()}`,
        phone: '+224 600 000 000',
        address: 'Mamou',
        city: 'Mamou',
        country: 'Guinée',
        status: 'active',
        createdAt: new Date().toISOString(),
        lastLogin: null
      }

      existingUsers.push(teacher)
      localStorage.setItem('users', JSON.stringify(existingUsers))
      loadUsers()

      setShowAddTeacherModal(false)
      setNewTeacher({
        firstName: '',
        lastName: '',
        email: '',
        department: ''
      })

      success(`Enseignant créé avec succès: ${teacher.firstName} ${teacher.lastName}`)

    } catch (error) {
      console.error('Erreur lors de la création de l\'enseignant:', error)
      error('Erreur lors de la création de l\'enseignant')
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gestion des Utilisateurs</h1>
            <p className="text-gray-600">Version de remplacement - Test</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Users className="h-4 w-4" />
              <span>{users.length} utilisateur(s)</span>
            </div>
            <button
              onClick={() => {
                alert('Bouton enseignant cliqué !')
                console.log('Bouton enseignant cliqué')
                setShowAddTeacherModal(true)
              }}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              + Ajouter Enseignant
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Liste des Utilisateurs</h2>
          {users.length === 0 ? (
            <p className="text-gray-500">Aucun utilisateur trouvé</p>
          ) : (
            <div className="space-y-2">
              {users.map((user) => (
                <div key={user.id} className="flex justify-between items-center p-3 border rounded">
                  <div>
                    <span className="font-medium">{user.firstName} {user.lastName}</span>
                    <span className="text-gray-500 ml-2">({user.email})</span>
                    <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                      {user.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Ajouter Enseignant */}
        {showAddTeacherModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Ajouter un Enseignant</h3>
                <button
                  onClick={() => setShowAddTeacherModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    value={newTeacher.firstName}
                    onChange={(e) => setNewTeacher({...newTeacher, firstName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Prénom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom *
                  </label>
                  <input
                    type="text"
                    value={newTeacher.lastName}
                    onChange={(e) => setNewTeacher({...newTeacher, lastName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nom"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={newTeacher.email}
                    onChange={(e) => setNewTeacher({...newTeacher, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="enseignant@istm.gn"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Département *
                  </label>
                  <select
                    value={newTeacher.department}
                    onChange={(e) => setNewTeacher({...newTeacher, department: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sélectionner</option>
                    <option value="informatique">Informatique</option>
                    <option value="biochimie">Biochimie</option>
                    <option value="instrumentation">Instrumentation</option>
                    <option value="mathematiques">Mathématiques</option>
                    <option value="physique">Physique</option>
                    <option value="chimie">Chimie</option>
                  </select>
                </div>

                <div className="bg-blue-50 p-3 rounded-md">
                  <p className="text-sm text-blue-800">
                    <strong>Mot de passe par défaut :</strong> demo123
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowAddTeacherModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={createTeacher}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  Créer l'Enseignant
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AdminUsersReplacement

