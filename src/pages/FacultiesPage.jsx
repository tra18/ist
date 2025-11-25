import { useNavigate } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import ChatBot from '../components/ChatBot'
import { 
  GraduationCap, 
  Code, 
  Building2, 
  Briefcase, 
  HeartPulse, 
  FlaskConical,
  PenTool,
  Scale,
  Calculator,
  ArrowRight,
  Users,
  BookOpen
} from 'lucide-react'

function FacultiesPage() {
  const navigate = useNavigate()

  const faculties = [
    {
      name: 'Génie Informatique',
      icon: Code,
      color: 'from-blue-500 to-blue-600',
      description: 'Formation complète en développement logiciel, réseaux, systèmes d\'information et nouvelles technologies.',
      programs: ['Développement Logiciel', 'Réseaux et Télécoms', 'Systèmes Embarqués', 'Base de Données'],
      students: '450+',
      professors: '25'
    },
    {
      name: 'Instrumentation et Mesures Physiques',
      icon: Building2,
      color: 'from-purple-500 to-purple-600',
      description: 'Maîtrise des instruments de mesure, capteurs et systèmes d\'acquisition de données pour l\'industrie.',
      programs: ['Capteurs et Mesures', 'Instrumentation Industrielle', 'Métrologie', 'Contrôle Qualité'],
      students: '280+',
      professors: '18'
    },
    {
      name: 'Technique de Laboratoires Bio/Chimie',
      icon: FlaskConical,
      color: 'from-green-500 to-green-600',
      description: 'Formation pratique en analyses biologiques et chimiques, contrôle qualité et recherche en laboratoire.',
      programs: ['Analyses Biologiques', 'Chimie Analytique', 'Biochimie', 'Contrôle Qualité'],
      students: '320+',
      professors: '22'
    },
    {
      name: 'Technologie des Équipements Biomédicaux',
      icon: HeartPulse,
      color: 'from-red-500 to-red-600',
      description: 'Expertise en maintenance et gestion des équipements médicaux de haute technologie.',
      programs: ['Imagerie Médicale', 'Maintenance Biomédicale', 'Électronique Médicale', 'Systèmes de Diagnostic'],
      students: '240+',
      professors: '20'
    },
    {
      name: 'Énergétique',
      icon: Calculator,
      color: 'from-orange-500 to-orange-600',
      description: 'Formation en systèmes énergétiques, énergies renouvelables et efficacité énergétique.',
      programs: ['Énergies Renouvelables', 'Thermique', 'Électrotechnique', 'Gestion Énergétique'],
      students: '310+',
      professors: '19'
    },
    {
      name: 'Conception et Fabrication Mécanique',
      icon: Briefcase,
      color: 'from-indigo-500 to-indigo-600',
      description: 'Maîtrise de la conception assistée par ordinateur, fabrication et maintenance industrielle.',
      programs: ['CAO/DAO', 'Usinage', 'Maintenance Industrielle', 'Méthodes de Fabrication'],
      students: '380+',
      professors: '24'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader currentPage="faculties" />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Nos Départements
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Explorez nos 6 départements d'excellence technique et trouvez la formation qui correspond à vos ambitions.
          </p>
        </div>
      </div>

      {/* Faculties Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {faculties.map((faculty) => {
            const Icon = faculty.icon
            return (
              <div
                key={faculty.name}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden border border-gray-100 transform hover:-translate-y-1"
              >
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${faculty.color} p-6 text-white`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Icon className="h-8 w-8 mr-3" />
                        <h3 className="text-2xl font-bold">{faculty.name}</h3>
                      </div>
                      <p className="text-sm opacity-90">{faculty.description}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <Users className="h-5 w-5 text-primary-600 mx-auto mb-1" />
                      <div className="text-lg font-bold text-gray-900">{faculty.students}</div>
                      <div className="text-xs text-gray-600">Étudiants</div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <BookOpen className="h-5 w-5 text-primary-600 mx-auto mb-1" />
                      <div className="text-lg font-bold text-gray-900">{faculty.professors}</div>
                      <div className="text-xs text-gray-600">Professeurs</div>
                    </div>
                  </div>

                  {/* Programs */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Programmes disponibles :</h4>
                    <div className="space-y-2">
                      {faculty.programs.map((program) => (
                        <div key={program} className="flex items-center text-sm text-gray-700">
                          <div className="h-1.5 w-1.5 bg-primary-600 rounded-full mr-2"></div>
                          {program}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => navigate('/register')}
                    className="mt-6 w-full flex items-center justify-center px-4 py-3 bg-primary-50 text-primary-700 font-medium rounded-lg hover:bg-primary-100 transition"
                  >
                    Postuler maintenant
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Vous avez trouvé votre voie ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Commencez votre inscription dès maintenant et rejoignez notre communauté d'excellence.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-gray-900 bg-white hover:bg-gray-100 transition-all shadow-lg"
          >
            Créer mon compte
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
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

export default FacultiesPage

