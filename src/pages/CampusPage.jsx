import { useNavigate } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import { 
  GraduationCap, 
  Building2, 
  BookOpen, 
  FlaskConical,
  Utensils,
  Dumbbell,
  Wifi,
  Monitor,
  Home,
  Trees,
  Camera,
  MapPin
} from 'lucide-react'

function CampusPage() {
  const navigate = useNavigate()

  const facilities = [
    {
      icon: Building2,
      title: 'Bâtiments modernes',
      description: '15 bâtiments académiques équipés de technologies de pointe',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BookOpen,
      title: 'Bibliothèque centrale',
      description: '500,000+ livres, accès numérique 24/7, espaces d\'étude collaboratifs',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: FlaskConical,
      title: 'Laboratoires',
      description: '50+ laboratoires de recherche avec équipements ultramodernes',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Utensils,
      title: 'Restaurants & Cafétérias',
      description: '8 restaurants, cuisine internationale, options végétariennes',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Dumbbell,
      title: 'Complexe sportif',
      description: 'Gymnase, piscine olympique, terrains de football et basket',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Wifi,
      title: 'Wi-Fi partout',
      description: 'Connexion haut débit gratuite sur tout le campus',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Monitor,
      title: 'Salles informatiques',
      description: '20 salles avec 1,000+ ordinateurs de dernière génération',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Home,
      title: 'Résidences étudiantes',
      description: '5,000 chambres confortables avec connexion internet',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: Trees,
      title: 'Espaces verts',
      description: '20 hectares de jardins et espaces de détente',
      color: 'from-teal-500 to-teal-600'
    }
  ]

  const gallery = [
    { title: 'Bibliothèque Centrale', emoji: '📚', description: 'Espace d\'étude moderne et lumineux' },
    { title: 'Amphithéâtre Principal', emoji: '🎓', description: 'Capacité de 1,000 places' },
    { title: 'Laboratoire Informatique', emoji: '💻', description: 'Équipements de pointe pour la recherche' },
    { title: 'Campus Principal', emoji: '🏛️', description: 'Vue aérienne du campus' },
    { title: 'Résidences Étudiantes', emoji: '🏘️', description: 'Logements confortables et modernes' },
    { title: 'Complexe Sportif', emoji: '⚽', description: 'Installations sportives complètes' },
    { title: 'Restaurant Universitaire', emoji: '🍽️', description: 'Cuisine variée et de qualité' },
    { title: 'Espaces Verts', emoji: '🌳', description: 'Jardins et zones de détente' },
    { title: 'Centre de Recherche', emoji: '🔬', description: 'Laboratoires de recherche avancés' }
  ]

  const campusStats = [
    { stat: '120 ha', label: 'Surface du campus' },
    { stat: '15', label: 'Bâtiments académiques' },
    { stat: '5,000', label: 'Lits en résidence' },
    { stat: '24/7', label: 'Accès bibliothèque' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader currentPage="campus" />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Camera className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Notre Campus
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Découvrez un environnement d'apprentissage moderne et inspirant au cœur de la ville.
          </p>
        </div>
      </div>

      {/* Campus Stats */}
      <div className="bg-white py-12 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {campusStats.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">{item.stat}</div>
                <div className="text-sm text-gray-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Facilities Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Nos Installations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des infrastructures de classe mondiale pour votre réussite académique et votre épanouissement personnel.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {facilities.map((facility, index) => {
              const Icon = facility.icon
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className={`bg-gradient-to-r ${facility.color} p-6 text-white`}>
                    <Icon className="h-12 w-12 mb-4" />
                    <h3 className="text-xl font-bold">{facility.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-700">{facility.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Galerie du Campus
            </h2>
            <p className="text-xl text-gray-600">
              Explorez notre campus en images
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {gallery.map((item, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all aspect-square cursor-pointer transform hover:scale-105"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                    {item.emoji}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                <div className="absolute inset-0 bg-primary-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Virtual Tour CTA */}
      <div className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MapPin className="h-16 w-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            Envie de visiter le campus ?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Contactez-nous pour organiser une visite guidée personnalisée ou participez à nos journées portes ouvertes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-primary-700 bg-white hover:bg-gray-50 transition-all shadow-lg"
            >
              S'inscrire pour une visite
            </button>
            <button
              onClick={() => navigate('/about')}
              className="inline-flex items-center px-8 py-4 border-2 border-white text-lg font-medium rounded-lg text-white hover:bg-white hover:text-primary-700 transition-all"
            >
              En savoir plus
            </button>
          </div>
        </div>
      </div>

      {/* Location Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Emplacement
            </h2>
            <p className="text-xl text-gray-600">
              Un campus facilement accessible au cœur de Conakry
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Adresse</h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-primary-600 mr-3 mt-1" />
                    <div>
                      <p className="font-medium">Institut Supérieur de Technologie</p>
                      <p>Avenue de la République</p>
                      <p>Conakry, Guinée</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Accès</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <div className="h-2 w-2 bg-primary-600 rounded-full mr-3"></div>
                    Arrêts de bus à proximité
                  </li>
                  <li className="flex items-center">
                    <div className="h-2 w-2 bg-primary-600 rounded-full mr-3"></div>
                    Parking gratuit pour étudiants
                  </li>
                  <li className="flex items-center">
                    <div className="h-2 w-2 bg-primary-600 rounded-full mr-3"></div>
                    Navettes universitaires gratuites
                  </li>
                  <li className="flex items-center">
                    <div className="h-2 w-2 bg-primary-600 rounded-full mr-3"></div>
                    À 15 min du centre-ville
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 Institut Supérieur de Technologie. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}

export default CampusPage

