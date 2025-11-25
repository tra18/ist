import { useState } from 'react'
import { Plus, Edit, Trash2, Shield, Search, Award } from 'lucide-react'

function AdminDiplomas() {
  const [showModal, setShowModal] = useState(false)
  const [editingDiploma, setEditingDiploma] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [formData, setFormData] = useState({
    diplomaNumber: '',
    studentName: '',
    department: '',
    degreeType: '',
    graduationDate: '', // Format: YYYY-MM-DD
    grade: '',
    issueDate: '' // Format: YYYY-MM-DD
  })

  // Fonction pour formater la date en français pour l'affichage
  const formatDateToFrench = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    const options = { day: 'numeric', month: 'long', year: 'numeric' }
    return date.toLocaleDateString('fr-FR', options)
  }

  // Base de données des diplômes (en production, ceci serait dans Firebase/Firestore)
  const [diplomas, setDiplomas] = useState([
    {
      id: 1,
      diplomaNumber: 'IST2024001',
      studentName: 'Aminata Diallo',
      department: 'Génie Informatique',
      degreeType: 'Licence Professionnelle',
      graduationDate: '15 Juillet 2024',
      grade: 'Mention Très Bien',
      issueDate: '20 Juillet 2024',
      status: 'Actif'
    },
    {
      id: 2,
      diplomaNumber: 'IST2024002',
      studentName: 'Mohamed Camara',
      department: 'Instrumentation et Mesures Physiques',
      degreeType: 'DUT',
      graduationDate: '10 Juillet 2024',
      grade: 'Mention Bien',
      issueDate: '18 Juillet 2024',
      status: 'Actif'
    },
    {
      id: 3,
      diplomaNumber: 'IST2023045',
      studentName: 'Fatoumata Bah',
      department: 'Technique de Laboratoires Bio/Chimie',
      degreeType: 'Licence Professionnelle',
      graduationDate: '20 Juin 2023',
      grade: 'Mention Assez Bien',
      issueDate: '25 Juin 2023',
      status: 'Actif'
    }
  ])

  const departments = [
    'Génie Informatique',
    'Instrumentation et Mesures Physiques',
    'Technique de Laboratoires Bio/Chimie',
    'Technologie des Équipements Biomédicaux',
    'Énergétique',
    'Conception et Fabrication Mécanique'
  ]

  const degreeTypes = [
    'DUT (Diplôme Universitaire de Technologie)',
    'Licence Professionnelle',
    'Master',
    'Certificat Professionnel'
  ]

  const grades = [
    'Mention Très Bien',
    'Mention Bien',
    'Mention Assez Bien',
    'Mention Passable'
  ]

  const handleEdit = (diploma) => {
    setEditingDiploma(diploma)
    setFormData({
      diplomaNumber: diploma.diplomaNumber,
      studentName: diploma.studentName,
      department: diploma.department,
      degreeType: diploma.degreeType,
      graduationDate: diploma.graduationDate,
      grade: diploma.grade,
      issueDate: diploma.issueDate
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce diplôme de la base de données ?')) {
      setDiplomas(diplomas.filter(d => d.id !== id))
      alert('Diplôme supprimé. Il ne sera plus vérifiable sur le site public.')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingDiploma) {
      // Modifier diplôme existant
      setDiplomas(diplomas.map(d => 
        d.id === editingDiploma.id 
          ? { ...d, ...formData, status: 'Actif' }
          : d
      ))
      alert('Diplôme mis à jour avec succès !')
    } else {
      // Ajouter nouveau diplôme
      const newDiploma = {
        id: Date.now(),
        ...formData,
        status: 'Actif'
      }
      setDiplomas([...diplomas, newDiploma])
      alert('Diplôme enregistré ! Il est maintenant vérifiable sur le site public.')
    }
    
    setShowModal(false)
    setEditingDiploma(null)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      diplomaNumber: '',
      studentName: '',
      department: '',
      degreeType: '',
      graduationDate: '',
      grade: '',
      issueDate: ''
    })
  }

  const openNewModal = () => {
    setEditingDiploma(null)
    resetForm()
    setShowModal(true)
  }

  const filteredDiplomas = diplomas.filter(d => 
    d.diplomaNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Diplômes</h2>
          <p className="text-gray-600 mt-1">Base de données pour vérification publique d'authenticité</p>
        </div>
        <button
          onClick={openNewModal}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
        >
          <Plus className="h-5 w-5 mr-2" />
          Enregistrer un Diplôme
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-primary-600">{diplomas.length}</div>
          <div className="text-sm text-gray-600">Total Diplômes</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-green-600">
            {diplomas.filter(d => d.status === 'Actif').length}
          </div>
          <div className="text-sm text-gray-600">Diplômes Actifs</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-blue-600">
            {diplomas.filter(d => d.degreeType.includes('Licence')).length}
          </div>
          <div className="text-sm text-gray-600">Licences</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-2xl font-bold text-purple-600">
            {diplomas.filter(d => d.degreeType === 'DUT').length}
          </div>
          <div className="text-sm text-gray-600">DUT</div>
        </div>
      </div>

      {/* Barre de recherche */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            placeholder="Rechercher par numéro, nom ou département..."
          />
        </div>
      </div>

      {/* Liste des diplômes */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">N° Diplôme</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom Diplômé</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Département</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mention</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredDiplomas.map((diploma) => (
                <tr key={diploma.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 text-primary-600 mr-2" />
                      <span className="font-medium text-gray-900">{diploma.diplomaNumber}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{diploma.studentName}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{diploma.department}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-800">
                      {diploma.degreeType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{diploma.grade}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {diploma.graduationDate.includes('-') ? formatDateToFrench(diploma.graduationDate) : diploma.graduationDate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(diploma)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                        title="Modifier"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(diploma.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded transition"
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

        {filteredDiplomas.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Aucun diplôme trouvé
          </div>
        )}
      </div>

      {/* Modal Ajout/Modification */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full my-8">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 flex items-center">
                <Award className="h-6 w-6 text-primary-600 mr-2" />
                {editingDiploma ? 'Modifier le Diplôme' : 'Enregistrer un Nouveau Diplôme'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4">
                <p className="text-sm text-blue-700">
                  <strong>Important :</strong> Ce diplôme sera vérifiable par le public sur la page 
                  <strong> Vérifier un Diplôme</strong> du site web.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Numéro de Diplôme *
                  </label>
                  <input
                    type="text"
                    value={formData.diplomaNumber}
                    onChange={(e) => setFormData({...formData, diplomaNumber: e.target.value.toUpperCase()})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="IST2025001"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Format : IST + Année + Numéro</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom Complet du Diplômé *
                  </label>
                  <input
                    type="text"
                    value={formData.studentName}
                    onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Prénom Nom"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Département *
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Sélectionner le département</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de Diplôme *
                  </label>
                  <select
                    value={formData.degreeType}
                    onChange={(e) => setFormData({...formData, degreeType: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Sélectionner le type</option>
                    {degreeTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date d'Obtention du Diplôme *
                  </label>
                  <input
                    type="date"
                    value={formData.graduationDate}
                    onChange={(e) => setFormData({...formData, graduationDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Date de soutenance/examen final</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date d'Émission du Diplôme *
                  </label>
                  <input
                    type="date"
                    value={formData.issueDate}
                    onChange={(e) => setFormData({...formData, issueDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Date d'impression du document officiel</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mention Obtenue *
                </label>
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({...formData, grade: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  required
                >
                  <option value="">Sélectionner la mention</option>
                  {grades.map((grade) => (
                    <option key={grade} value={grade}>{grade}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingDiploma(null)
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
                  <Shield className="h-4 w-4 mr-2" />
                  {editingDiploma ? 'Mettre à Jour' : 'Enregistrer le Diplôme'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDiplomas

