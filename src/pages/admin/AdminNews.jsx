import { useState } from 'react'
import { Plus, Edit, Trash2, Calendar, Tag, MapPin, Clock } from 'lucide-react'

function AdminNews() {
  const [showModal, setShowModal] = useState(false)
  const [editingNews, setEditingNews] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    date: '',
    time: '',
    location: '',
    description: '',
    image: '📰',
    tags: ''
  })

  // Données actuelles (en production, ceci viendrait de Firebase)
  const [newsList, setNewsList] = useState([
    {
      id: 1,
      category: 'Événement',
      title: 'Journée Portes Ouvertes 2025',
      date: '15 Mars 2025',
      time: '9h00 - 17h00',
      location: 'Campus Principal IST-Mamou',
      image: '🏫',
      description: 'Découvrez nos 6 départements, rencontrez les professeurs...',
      tags: 'Orientation, Inscription',
      status: 'Publié'
    },
    {
      id: 2,
      category: 'Compétition',
      title: 'Hackathon IST 2025',
      date: '20-22 Avril 2025',
      time: '48 heures',
      location: 'Département Génie Informatique',
      image: '💻',
      description: 'Prix de 5M GNF pour l\'équipe gagnante...',
      tags: 'Innovation, Prix',
      status: 'Publié'
    }
  ])

  const handleEdit = (news) => {
    setEditingNews(news)
    setFormData({
      title: news.title,
      category: news.category,
      date: news.date,
      time: news.time,
      location: news.location,
      description: news.description,
      image: news.image,
      tags: news.tags
    })
    setShowModal(true)
  }

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) {
      setNewsList(newsList.filter(news => news.id !== id))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (editingNews) {
      // Modifier actualité existante
      setNewsList(newsList.map(news => 
        news.id === editingNews.id 
          ? { ...news, ...formData, tags: formData.tags }
          : news
      ))
    } else {
      // Ajouter nouvelle actualité
      const newNews = {
        id: Date.now(),
        ...formData,
        status: 'Publié'
      }
      setNewsList([newNews, ...newsList])
    }
    
    setShowModal(false)
    setEditingNews(null)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      title: '',
      category: '',
      date: '',
      time: '',
      location: '',
      description: '',
      image: '📰',
      tags: ''
    })
  }

  const openNewModal = () => {
    setEditingNews(null)
    resetForm()
    setShowModal(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Actualités</h2>
          <p className="text-gray-600 mt-1">Créer, modifier ou supprimer des actualités</p>
        </div>
        <button
          onClick={openNewModal}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
        >
          <Plus className="h-5 w-5 mr-2" />
          Nouvelle Actualité
        </button>
      </div>

      {/* Liste des actualités */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Catégorie</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {newsList.map((news) => (
              <tr key={news.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{news.image}</span>
                    <div>
                      <div className="font-medium text-gray-900">{news.title}</div>
                      <div className="text-sm text-gray-500">{news.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-800">
                    {news.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{news.date}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs font-semibold rounded bg-green-100 text-green-800">
                    {news.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(news)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(news.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition"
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

      {/* Modal Ajout/Modification */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">
                {editingNews ? 'Modifier l\'Actualité' : 'Nouvelle Actualité'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Titre *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Sélectionner</option>
                    <option value="Événement">Événement</option>
                    <option value="Compétition">Compétition</option>
                    <option value="Cérémonie">Cérémonie</option>
                    <option value="Conférence">Conférence</option>
                    <option value="Atelier">Atelier</option>
                    <option value="Sport">Sport</option>
                    <option value="Actualité">Actualité</option>
                    <option value="Recherche">Recherche</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Heure</label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="9h00 - 17h00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Emoji/Icône</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="🏫"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lieu</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Campus Principal"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  rows="4"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (séparés par des virgules)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Innovation, Prix, Technologie"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    setEditingNews(null)
                    resetForm()
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  {editingNews ? 'Mettre à Jour' : 'Publier'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminNews

