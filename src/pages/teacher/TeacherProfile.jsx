import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  GraduationCap, 
  Edit3, 
  Save, 
  X,
  Camera,
  FileText,
  Award,
  BookOpen,
  Building,
  Briefcase,
  Globe
} from 'lucide-react'

function TeacherProfile() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || 'Prof. Jean Martin',
    email: user?.email || 'jean.martin@university.com',
    phone: '+41 22 379 11 11',
    address: 'Rue du Général-Dufour 24, 1211 Genève 4',
    birthDate: '1975-03-20',
    nationality: 'Suisse',
    department: user?.department || 'Informatique',
    title: user?.title || 'Professeur Associé',
    employeeId: user?.employeeId || 'EMP2024001',
    hireDate: '2010-09-01',
    office: 'Bureau A-205',
    officeHours: 'Lun 14:00-16:00, Mer 10:00-12:00',
    website: 'https://www.unige.ch/fapse/psychologie/jean-martin',
    research: 'Algorithmes distribués et systèmes parallèles'
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = () => {
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    setFormData({
      name: user?.name || 'Prof. Jean Martin',
      email: user?.email || 'jean.martin@university.com',
      phone: '+41 22 379 11 11',
      address: 'Rue du Général-Dufour 24, 1211 Genève 4',
      birthDate: '1975-03-20',
      nationality: 'Suisse',
      department: user?.department || 'Informatique',
      title: user?.title || 'Professeur Associé',
      employeeId: user?.employeeId || 'EMP2024001',
      hireDate: '2010-09-01',
      office: 'Bureau A-205',
      officeHours: 'Lun 14:00-16:00, Mer 10:00-12:00',
      website: 'https://www.unige.ch/fapse/psychologie/jean-martin',
      research: 'Algorithmes distribués et systèmes parallèles'
    })
  }

  const academicInfo = [
    { label: 'Département', value: formData.department, icon: Building },
    { label: 'Titre', value: formData.title, icon: Award },
    { label: 'Date d\'embauche', value: new Date(formData.hireDate).toLocaleDateString('fr-FR'), icon: Calendar },
    { label: 'Bureau', value: formData.office, icon: MapPin },
  ]

  const teachingStats = [
    { label: 'Cours actifs', value: '3', icon: BookOpen },
    { label: 'Étudiants', value: '135', icon: User },
    { label: 'Années d\'expérience', value: '14', icon: Award },
    { label: 'Publications', value: '28', icon: FileText },
  ]

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="h-20 w-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <GraduationCap className="h-10 w-10 text-white" />
              </div>
              <button className="absolute bottom-0 right-0 h-6 w-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Camera className="h-3 w-3 text-green-600" />
              </button>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{formData.name}</h1>
              <p className="text-green-100">{formData.title} • {formData.department}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200"
          >
            {isEditing ? (
              <>
                <X className="h-4 w-4 mr-2" />
                Annuler
              </>
            ) : (
              <>
                <Edit3 className="h-4 w-4 mr-2" />
                Modifier
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <User className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.name}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Mail className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.email}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Phone className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.phone}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
                {isEditing ? (
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{new Date(formData.birthDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.address}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nationalité</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Globe className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.nationality}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Site web</label>
                {isEditing ? (
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Globe className="h-5 w-5 text-gray-400 mr-3" />
                    <a href={formData.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
                      Site personnel
                    </a>
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Domaine de recherche</label>
                {isEditing ? (
                  <textarea
                    name="research"
                    value={formData.research}
                    onChange={handleInputChange}
                    rows={3}
                    className="input-field"
                  />
                ) : (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-900">{formData.research}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bureau</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="office"
                    value={formData.office}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Building className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.office}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Heures de bureau</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="officeHours"
                    value={formData.officeHours}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Ex: Lun 14:00-16:00, Mer 10:00-12:00"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.officeHours}</span>
                  </div>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={handleCancel}
                  className="btn-secondary"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Academic Information */}
        <div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations académiques</h3>
            <div className="space-y-4">
              {academicInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Icon className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{info.label}</div>
                      <div className="text-sm text-gray-600">{info.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Teaching Stats */}
          <div className="card p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiques d'enseignement</h3>
            <div className="space-y-4">
              {teachingStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Icon className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-sm text-gray-600">{stat.label}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900">{stat.value}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200">
                <BookOpen className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-medium text-blue-700">Gérer mes cours</span>
              </button>
              <button className="w-full flex items-center justify-center p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200">
                <User className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-medium text-green-700">Voir mes étudiants</span>
              </button>
              <button className="w-full flex items-center justify-center p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors duration-200">
                <FileText className="h-5 w-5 text-yellow-600 mr-2" />
                <span className="font-medium text-yellow-700">Publier des notes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeacherProfile

