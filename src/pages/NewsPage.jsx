import { useNavigate } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import { 
  Calendar, 
  Trophy,
  Users,
  BookOpen,
  Megaphone,
  Clock,
  MapPin,
  ArrowRight,
  Tag
} from 'lucide-react'

function NewsPage() {
  const navigate = useNavigate()

  const news = [
    {
      id: 1,
      category: 'Événement',
      categoryColor: 'bg-blue-100 text-blue-800',
      title: 'Journée Portes Ouvertes 2025',
      date: '15 Mars 2025',
      time: '9h00 - 17h00',
      location: 'Campus Principal IST-Mamou',
      image: '🏫',
      description: 'Découvrez nos 6 départements, rencontrez les professeurs et visitez nos laboratoires ultramodernes. Inscriptions et démonstrations pratiques.',
      tags: ['Orientation', 'Inscription']
    },
    {
      id: 2,
      category: 'Compétition',
      categoryColor: 'bg-yellow-100 text-yellow-800',
      title: 'Hackathon IST 2025',
      date: '20-22 Avril 2025',
      time: '48 heures non-stop',
      location: 'Département Génie Informatique',
      image: '💻',
      description: 'Compétition de programmation intensive. Prix : 5,000,000 GNF pour l\'équipe gagnante. Thème : Solutions technologiques pour l\'Afrique.',
      tags: ['Innovation', 'Prix']
    },
    {
      id: 3,
      category: 'Cérémonie',
      categoryColor: 'bg-purple-100 text-purple-800',
      title: 'Remise des Diplômes Promotion 2024',
      date: '10 Juillet 2025',
      time: '10h00',
      location: 'Amphithéâtre Central',
      image: '🎓',
      description: 'Cérémonie officielle de remise des diplômes pour les lauréats de la promotion 2024. Plus de 380 diplômés honorés.',
      tags: ['Diplôme', 'Cérémonie']
    },
    {
      id: 4,
      category: 'Conférence',
      categoryColor: 'bg-green-100 text-green-800',
      title: 'Énergies Renouvelables en Guinée',
      date: '5 Mai 2025',
      time: '14h00 - 18h00',
      location: 'Département Énergétique',
      image: '⚡',
      description: 'Conférence avec des experts internationaux sur l\'avenir des énergies renouvelables en Guinée. Participation gratuite.',
      tags: ['Environnement', 'Recherche']
    },
    {
      id: 5,
      category: 'Atelier',
      categoryColor: 'bg-red-100 text-red-800',
      title: 'Formation IoT et Systèmes Embarqués',
      date: '12-16 Juin 2025',
      time: '9h00 - 16h00',
      location: 'Laboratoire Instrumentation',
      image: '🔧',
      description: 'Atelier pratique de 5 jours sur l\'Internet des Objets et les systèmes embarqués. Places limitées, inscription obligatoire.',
      tags: ['Formation', 'Technique']
    },
    {
      id: 6,
      category: 'Sport',
      categoryColor: 'bg-orange-100 text-orange-800',
      title: 'Tournoi Inter-Départements',
      date: '25-30 Avril 2025',
      time: 'Toute la journée',
      location: 'Complexe Sportif IST',
      image: '⚽',
      description: 'Grand tournoi de football inter-départements. Tous les étudiants sont invités à supporter leur équipe. Finale le 30 avril.',
      tags: ['Sport', 'Loisirs']
    },
    {
      id: 7,
      category: 'Actualité',
      categoryColor: 'bg-indigo-100 text-indigo-800',
      title: 'Nouveau Partenariat avec l\'Université de Lyon',
      date: '1er Mars 2025',
      time: '',
      location: '',
      image: '🤝',
      description: 'L\'IST-Mamou signe un accord de coopération avec l\'Université de Lyon pour des échanges d\'étudiants et de professeurs.',
      tags: ['Partenariat', 'International']
    },
    {
      id: 8,
      category: 'Recherche',
      categoryColor: 'bg-pink-100 text-pink-800',
      title: 'Publication: Traitement de l\'Eau en Milieu Rural',
      date: '15 Février 2025',
      time: '',
      location: 'Département Bio/Chimie',
      image: '🔬',
      description: 'Une équipe de chercheurs de l\'IST publie une étude innovante sur les systèmes de purification d\'eau low-cost pour zones rurales.',
      tags: ['Recherche', 'Innovation']
    }
  ]

  const upcomingEvents = news.filter(item => new Date(item.date) > new Date()).slice(0, 3)

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader currentPage="news" />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Megaphone className="h-12 sm:h-16 w-12 sm:w-16 mx-auto mb-4 sm:mb-6" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4">
            Actualités & Activités
          </h1>
          <p className="text-lg sm:text-xl text-primary-100 max-w-3xl mx-auto">
            Restez informé des derniers événements, actualités et activités de l'IST-Mamou
          </p>
        </div>
      </div>

      {/* Events à venir (Highlighted) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-xl shadow-xl p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
              <Calendar className="h-6 w-6 sm:h-7 sm:w-7 mr-2 text-primary-600" />
              Événements à Venir
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="border-2 border-primary-200 rounded-lg p-4 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${event.categoryColor}`}>
                    {event.category}
                  </span>
                  <div className="text-3xl">{event.image}</div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">{event.title}</h3>
                <div className="space-y-1 text-xs sm:text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                    {event.date}
                  </div>
                  {event.time && (
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                      {event.time}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All News */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 sm:mb-12">
          Toutes les Actualités
        </h2>

        <div className="grid gap-6 sm:gap-8">
          {news.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                {/* Image/Icon */}
                <div className="flex-shrink-0 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center p-6 sm:p-8 sm:w-48">
                  <div className="text-5xl sm:text-6xl">{item.image}</div>
                </div>

                {/* Content */}
                <div className="flex-1 p-4 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <span className={`text-xs font-semibold px-3 py-1 rounded ${item.categoryColor}`}>
                      {item.category}
                    </span>
                    <div className="flex items-center text-xs sm:text-sm text-gray-500">
                      <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                      {item.date}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 sm:gap-4 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-600">
                    {item.time && (
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        {item.time}
                      </div>
                    )}
                    {item.location && (
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                        {item.location}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, index) => (
                      <span key={index} className="inline-flex items-center text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
            Restez Connecté
          </h2>
          <p className="text-lg sm:text-xl text-primary-100 mb-6 sm:mb-8">
            Suivez-nous pour ne manquer aucune actualité de l'IST-Mamou
          </p>
          <button
            onClick={() => navigate('/register')}
            className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium rounded-lg text-primary-700 bg-white hover:bg-gray-50 transition-all shadow-lg"
          >
            Rejoindre l'IST
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 sm:py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm sm:text-base">&copy; 2025 Institut Supérieur de Technologie - Mamou. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}

export default NewsPage

