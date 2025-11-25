import { useNavigate } from 'react-router-dom'
import PublicHeader from '../components/PublicHeader'
import { 
  GraduationCap, 
  Award, 
  Target, 
  Eye, 
  Users, 
  Globe, 
  BookOpen,
  TrendingUp,
  Heart,
  Lightbulb,
  Shield,
  UserCheck,
  Facebook,
  Linkedin
} from 'lucide-react'

function AboutPage() {
  const navigate = useNavigate()

  const timeline = [
    { year: '1985', event: 'Fondation de l\'Institut Supérieur de Technologie avec 3 facultés et 250 étudiants' },
    { year: '1992', event: 'Ouverture des Facultés de Médecine et de Droit, expansion internationale' },
    { year: '2000', event: 'Accréditation internationale et partenariats avec 50+ universités mondiales' },
    { year: '2010', event: 'Nouveau campus ultramoderne et laboratoires de recherche avancés' },
    { year: '2015', event: 'Lancement de programmes en ligne et campus numérique' },
    { year: '2025', event: 'Plus de 12,500 étudiants, 8 facultés, et leader régional en innovation' }
  ]

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Nous encourageons la créativité et l\'innovation dans tous les domaines.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous visons l\'excellence académique et professionnelle en permanence.'
    },
    {
      icon: Heart,
      title: 'Intégrité',
      description: 'L\'honnêteté et l\'éthique guident toutes nos actions et décisions.'
    },
    {
      icon: Globe,
      title: 'Diversité',
      description: 'Nous célébrons la diversité culturelle et promouvons l\'inclusion.'
    },
    {
      icon: UserCheck,
      title: 'Collaboration',
      description: 'Le travail d\'équipe et les partenariats sont au cœur de notre réussite.'
    },
    {
      icon: Shield,
      title: 'Responsabilité',
      description: 'Nous prenons nos responsabilités envers nos étudiants et la société.'
    }
  ]

  const achievements = [
    { icon: Award, stat: 'Top 10', label: 'Universités africaines' },
    { icon: Users, stat: '95%', label: 'Taux d\'employabilité' },
    { icon: Globe, stat: '45+', label: 'Pays partenaires' },
    { icon: BookOpen, stat: '1,500+', label: 'Publications annuelles' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader currentPage="about" />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            À propos de l'IST
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            40 ans d'excellence académique, d'innovation et de leadership en Afrique de l'Ouest.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-100 text-primary-600">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="ml-4 text-3xl font-bold text-gray-900">Notre Mission</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Former la prochaine génération de leaders, innovateurs et professionnels qui transformeront l'Afrique et le monde grâce à l'excellence académique, la recherche de pointe et un engagement fort envers la société.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-100 text-primary-600">
                  <Eye className="h-6 w-6" />
                </div>
                <h2 className="ml-4 text-3xl font-bold text-gray-900">Notre Vision</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Devenir l'université de référence en Afrique de l'Ouest, reconnue mondialement pour l'excellence de son enseignement, la qualité de sa recherche et l'impact positif de ses diplômés sur le développement durable.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Notre Histoire
            </h2>
            <p className="text-xl text-gray-600">
              40 ans d'évolution et de croissance continue
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-200 hidden md:block"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-primary-100">
                      <h3 className="text-2xl font-bold text-primary-600 mb-2">{item.year}</h3>
                      <p className="text-gray-700">{item.event}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex md:w-2/12 justify-center">
                    <div className="h-4 w-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="hidden md:block md:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600">
              Les principes qui guident notre communauté universitaire
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
                  <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600">
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Nos Réalisations
            </h2>
            <p className="text-xl text-primary-100">
              Des chiffres qui témoignent de notre excellence
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <Icon className="h-12 w-12" />
                  </div>
                  <div className="text-4xl font-bold mb-2">{achievement.stat}</div>
                  <div className="text-primary-100">{achievement.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Rejoignez notre histoire
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Faites partie de la prochaine génération de leaders formés à l'IST.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 transition-all shadow-lg"
          >
            Postuler maintenant
            <TrendingUp className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left space-y-4 sm:space-y-0">
            <p className="text-sm">&copy; 2025 IST-Mamou. Tous droits réservés.</p>
            <div className="flex items-center space-x-4">
              <a href="tel:+224627997235" className="text-sm hover:text-white transition">+224 627 99 72 35</a>
              <span className="text-gray-600">|</span>
              <a href="https://www.facebook.com/istmamou.edu" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition" title="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/company/istmamou" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition" title="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AboutPage

