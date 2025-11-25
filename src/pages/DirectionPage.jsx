import { useNavigate } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import { 
  User,
  Award,
  BookOpen,
  Users,
  Building2,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Shield
} from 'lucide-react'

function DirectionPage() {
  const navigate = useNavigate()

  const directorGeneral = {
    name: 'Dr. Mamadou Saliou DIALLO',
    title: 'Directeur Général',
    image: '👨‍💼',
    email: 'dg@ist-mamou.edu.gn',
    phone: '+224 627 99 72 35',
    bio: `Le Dr. Mamadou Saliou DIALLO est un éminent universitaire guinéen avec plus de 25 ans d'expérience dans l'enseignement supérieur et la recherche. Titulaire d'un Doctorat en Sciences de l'Ingénieur de l'Université de Technologie de Compiègne (France), il a consacré sa carrière à l'excellence académique et au développement des compétences techniques en Guinée.

Avant de prendre la direction de l'IST-Mamou en 2018, le Dr. DIALLO a occupé plusieurs postes de responsabilité dans des institutions académiques nationales et internationales. Son leadership visionnaire a permis à l'IST-Mamou de se positionner comme un établissement de référence en formation technique et technologique.

Sous sa direction, l'institut a connu une modernisation significative de ses infrastructures, l'introduction de nouveaux programmes alignés sur les besoins du marché, et le développement de partenariats stratégiques avec des universités internationales.`,
    achievements: [
      'Doctorat en Sciences de l\'Ingénieur (UTC, France)',
      'Master en Génie Électrique (ENSAM, France)',
      '25+ années d\'expérience académique',
      'Auteur de 45+ publications scientifiques',
      'Membre de l\'Académie des Sciences de Guinée'
    ]
  }

  const organigramme = [
    {
      position: 'Directeur Général',
      name: 'Dr. Mamadou Saliou DIALLO',
      icon: Building2,
      color: 'from-primary-600 to-primary-800',
      level: 1
    },
    {
      position: 'Directeur des Études',
      name: 'Dr. Aissatou BARRY',
      icon: BookOpen,
      color: 'from-blue-600 to-blue-800',
      level: 2
    },
    {
      position: 'Directeur Administratif et Financier',
      name: 'M. Ibrahima SOW',
      icon: Briefcase,
      color: 'from-green-600 to-green-800',
      level: 2
    },
    {
      position: 'Directeur de la Recherche',
      name: 'Prof. Mohamed CAMARA',
      icon: Award,
      color: 'from-purple-600 to-purple-800',
      level: 2
    },
    {
      position: 'Chef de Département - Génie Informatique',
      name: 'Dr. Thierno DIALLO',
      icon: User,
      color: 'from-indigo-600 to-indigo-800',
      level: 3
    },
    {
      position: 'Chef de Département - Instrumentation',
      name: 'Dr. Fatoumata BAH',
      icon: User,
      color: 'from-indigo-600 to-indigo-800',
      level: 3
    },
    {
      position: 'Chef de Département - Bio/Chimie',
      name: 'Dr. Alpha BALDÉ',
      icon: User,
      color: 'from-indigo-600 to-indigo-800',
      level: 3
    },
    {
      position: 'Chef Service Scolarité',
      name: 'Mme. Kadiatou DIALLO',
      icon: Users,
      color: 'from-teal-600 to-teal-800',
      level: 3
    },
    {
      position: 'Chef Service Bibliothèque',
      name: 'M. Ousmane SYLLA',
      icon: BookOpen,
      color: 'from-teal-600 to-teal-800',
      level: 3
    },
    {
      position: 'Chef Service Informatique',
      name: 'M. Mamadou KEITA',
      icon: Shield,
      color: 'from-teal-600 to-teal-800',
      level: 3
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader currentPage="direction" />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Building2 className="h-12 sm:h-16 w-12 sm:w-16 mx-auto mb-4 sm:mb-6" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4">
            Direction Générale
          </h1>
          <p className="text-lg sm:text-xl text-primary-100 max-w-3xl mx-auto">
            Leadership et Excellence au Service de la Formation
          </p>
        </div>
      </div>

      {/* Biographie du DG */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Photo Section */}
            <div className="md:w-1/3 bg-gradient-to-br from-primary-600 to-primary-800 p-8 flex flex-col items-center justify-center text-white">
              <div className="w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-full flex items-center justify-center text-6xl sm:text-7xl mb-6">
                {directorGeneral.image}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2">
                {directorGeneral.name}
              </h2>
              <p className="text-primary-100 text-lg mb-6">{directorGeneral.title}</p>
              
              <div className="space-y-3 w-full">
                <a 
                  href={`mailto:${directorGeneral.email}`}
                  className="flex items-center justify-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition text-sm"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  {directorGeneral.email}
                </a>
                <a 
                  href={`tel:${directorGeneral.phone}`}
                  className="flex items-center justify-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition text-sm"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  {directorGeneral.phone}
                </a>
              </div>
            </div>

            {/* Bio Section */}
            <div className="md:w-2/3 p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Biographie</h3>
              <div className="text-gray-700 space-y-4 leading-relaxed text-sm sm:text-base">
                {directorGeneral.bio.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Distinctions et Réalisations</h4>
                <ul className="space-y-3">
                  {directorGeneral.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start">
                      <div className="flex-shrink-0 h-6 w-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <Award className="h-3 w-3 text-primary-600" />
                      </div>
                      <span className="text-gray-700 text-sm sm:text-base">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organigramme */}
      <div className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Organigramme de la Direction
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Structure organisationnelle de l'IST-Mamou
            </p>
          </div>

          {/* Niveau 1 - DG */}
          <div className="flex justify-center mb-8">
            {organigramme.filter(p => p.level === 1).map((person, index) => {
              const Icon = person.icon
              return (
                <div key={index} className="w-full sm:w-80">
                  <div className={`bg-gradient-to-br ${person.color} text-white rounded-xl shadow-lg p-6 text-center`}>
                    <Icon className="h-12 w-12 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">{person.position}</h3>
                    <p className="text-white text-opacity-90">{person.name}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Connecting Line */}
          <div className="flex justify-center mb-8">
            <div className="w-1 h-12 bg-gray-300"></div>
          </div>

          {/* Niveau 2 - Directeurs */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {organigramme.filter(p => p.level === 2).map((person, index) => {
              const Icon = person.icon
              return (
                <div key={index}>
                  <div className={`bg-gradient-to-br ${person.color} text-white rounded-xl shadow-lg p-6 text-center h-full`}>
                    <Icon className="h-10 w-10 mx-auto mb-3" />
                    <h4 className="font-bold mb-2 text-sm sm:text-base">{person.position}</h4>
                    <p className="text-white text-opacity-90 text-sm">{person.name}</p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Connecting Line */}
          <div className="flex justify-center mb-8">
            <div className="w-1 h-12 bg-gray-300"></div>
          </div>

          {/* Niveau 3 - Chefs de Département et Services */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {organigramme.filter(p => p.level === 3).map((person, index) => {
              const Icon = person.icon
              return (
                <div key={index}>
                  <div className={`bg-gradient-to-br ${person.color} text-white rounded-lg shadow p-4 text-center`}>
                    <Icon className="h-8 w-8 mx-auto mb-2" />
                    <h5 className="font-semibold mb-1 text-xs sm:text-sm">{person.position}</h5>
                    <p className="text-white text-opacity-90 text-xs">{person.name}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
            Contactez la Direction
          </h2>
          <p className="text-lg sm:text-xl text-primary-100 mb-6 sm:mb-8">
            Notre équipe est à votre écoute pour toute question ou suggestion
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:dg@ist-mamou.edu.gn"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-medium rounded-lg text-primary-700 bg-white hover:bg-gray-50 transition-all shadow-lg"
            >
              <Mail className="mr-2 h-5 w-5" />
              Envoyer un Email
            </a>
            <a
              href="tel:+224627997235"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-base sm:text-lg font-medium rounded-lg text-white hover:bg-white hover:text-primary-700 transition-all"
            >
              <Phone className="mr-2 h-5 w-5" />
              Appeler
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">&copy; 2025 IST-Mamou. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}

export default DirectionPage


