import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, BookOpen, Users, Award, ArrowRight, CheckCircle, Globe, Building2, TrendingUp, Star, Quote, ChevronLeft, ChevronRight, Calendar, MapPin, Phone, Mail, Facebook, Linkedin } from 'lucide-react'
import PublicHeader from '../components/PublicHeader'
import ChatBot from '../components/ChatBot'
import LocationSection from '../components/LocationSection'

function HomePage() {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)

  const stats = [
    { label: 'Étudiants', value: '2,000+', icon: Users },
    { label: 'Programmes', value: '24', icon: BookOpen },
    { label: 'Départements', value: '6', icon: Building2 },
    { label: 'Taux d\'emploi', value: '85%', icon: TrendingUp },
  ]

  const newsSlides = [
    {
      id: 1,
      title: 'Journée Portes Ouvertes 2025',
      date: '15 Mars 2025',
      location: 'Campus Principal IST-Mamou',
      image: '🏫',
      description: 'Découvrez nos 6 départements, rencontrez les professeurs et visitez nos laboratoires ultramodernes.',
      category: 'Événement',
      color: 'from-blue-600 to-blue-800'
    },
    {
      id: 2,
      title: 'Hackathon IST 2025 - Prix 5M GNF',
      date: '20-22 Avril 2025',
      location: 'Département Génie Informatique',
      image: '💻',
      description: 'Compétition de programmation intensive. Thème : Solutions technologiques pour l\'Afrique.',
      category: 'Compétition',
      color: 'from-yellow-600 to-orange-600'
    },
    {
      id: 3,
      title: 'Remise des Diplômes Promotion 2024',
      date: '10 Juillet 2025',
      location: 'Amphithéâtre Central',
      image: '🎓',
      description: 'Cérémonie officielle de remise des diplômes. Plus de 380 diplômés honorés.',
      category: 'Cérémonie',
      color: 'from-purple-600 to-purple-800'
    },
    {
      id: 4,
      title: 'Conférence Énergies Renouvelables',
      date: '5 Mai 2025',
      location: 'Département Énergétique',
      image: '⚡',
      description: 'Experts internationaux sur l\'avenir des énergies renouvelables en Guinée.',
      category: 'Conférence',
      color: 'from-green-600 to-green-800'
    },
    {
      id: 5,
      title: 'Partenariat avec l\'Université de Lyon',
      date: '1er Mars 2025',
      location: 'Direction Générale',
      image: '🤝',
      description: 'Accord de coopération pour des échanges d\'étudiants et de professeurs.',
      category: 'Partenariat',
      color: 'from-indigo-600 to-indigo-800'
    }
  ]

  const totalSlides = newsSlides.length

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  // Auto-défilement toutes les 5 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(timer)
  }, [currentSlide])

  const features = [
    {
      title: 'Excellence Académique',
      description: 'Des programmes reconnus internationalement avec des standards d\'enseignement de classe mondiale.',
      icon: Award
    },
    {
      title: 'Innovation & Recherche',
      description: 'Des laboratoires de pointe et des projets de recherche révolutionnaires dans tous les domaines.',
      icon: TrendingUp
    },
    {
      title: 'Campus International',
      description: 'Une communauté diverse avec des étudiants et professeurs de plus de 45 pays.',
      icon: Globe
    },
    {
      title: 'Opportunités de Carrière',
      description: 'Un réseau d\'anciens élèves influents et des partenariats avec les plus grandes entreprises.',
      icon: Building2
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader currentPage="home" />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <img src="/logo-ist.svg" alt="IST-Mamou" className="h-24" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Institut Supérieur de Technologie - Mamou
            </h1>
            <p className="text-xl sm:text-2xl text-primary-100 max-w-3xl mx-auto mb-10">
              Façonnez votre avenir avec l'excellence académique. Rejoignez une communauté d'innovateurs, de penseurs et de leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/register')}
                className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-primary-700 bg-white hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl"
              >
                S'inscrire maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={() => navigate('/faculties')}
                className="inline-flex items-center px-8 py-4 border-2 border-white text-lg font-medium rounded-lg text-white hover:bg-white hover:text-primary-700 transition-all"
              >
                Découvrir nos facultés
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="text-center">
                  <div className="flex justify-center mb-3">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* News Carousel Section */}
      <div className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Actualités & Événements
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Restez informé des dernières nouvelles de l'IST-Mamou
            </p>
          </div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Slides */}
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {newsSlides.map((slide) => (
                  <div key={slide.id} className="w-full flex-shrink-0">
                    <div className={`bg-gradient-to-br ${slide.color} text-white p-6 sm:p-8 lg:p-12 min-h-[400px] sm:min-h-[450px] flex flex-col justify-between`}>
                      <div>
                        <div className="flex items-start justify-between mb-4 sm:mb-6">
                          <span className="inline-block bg-white bg-opacity-20 backdrop-blur-sm px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                            {slide.category}
                          </span>
                          <div className="text-4xl sm:text-5xl lg:text-6xl">{slide.image}</div>
                        </div>

                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
                          {slide.title}
                        </h3>

                        <p className="text-base sm:text-lg lg:text-xl text-white text-opacity-90 mb-4 sm:mb-6">
                          {slide.description}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center text-sm sm:text-base">
                          <Calendar className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                          {slide.date}
                        </div>
                        <div className="flex items-center text-sm sm:text-base">
                          <MapPin className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                          {slide.location}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 p-2 sm:p-3 rounded-full shadow-lg transition-all hover:scale-110"
              aria-label="Précédent"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 p-2 sm:p-3 rounded-full shadow-lg transition-all hover:scale-110"
              aria-label="Suivant"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            {/* Dots Navigation */}
            <div className="flex justify-center mt-4 sm:mt-6 space-x-2">
              {newsSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 sm:h-3 rounded-full transition-all ${
                    index === currentSlide 
                      ? 'w-6 sm:w-8 bg-primary-600' 
                      : 'w-2 sm:w-3 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Aller à la diapositive ${index + 1}`}
                />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-6 sm:mt-8">
              <button
                onClick={() => navigate('/news')}
                className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition text-sm sm:text-base"
              >
                Voir toutes les actualités
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir notre université ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous offrons bien plus qu'une éducation - nous préparons la prochaine génération de leaders mondiaux.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-100 text-primary-600">
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Ce que disent nos étudiants
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez les témoignages de ceux qui vivent l'expérience IST au quotidien.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Aminata Diallo',
                program: 'Génie Logiciel, 3ème année',
                image: '👩‍💻',
                text: 'L\'IST m\'a permis de développer mes compétences en programmation et de travailler sur des projets concrets. Les professeurs sont passionnés et toujours disponibles.',
                rating: 5
              },
              {
                name: 'Mohamed Camara',
                program: 'Commerce International, 2ème année',
                image: '👨‍💼',
                text: 'Le campus international et la qualité de l\'enseignement m\'ont préparé pour ma carrière. J\'ai déjà reçu plusieurs offres de stage grâce au réseau IST.',
                rating: 5
              },
              {
                name: 'Fatoumata Bah',
                program: 'Médecine, 4ème année',
                image: '👩‍⚕️',
                text: 'Les infrastructures médicales et les opportunités de recherche sont exceptionnelles. Je me sens privilégiée de faire partie de cette institution.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 relative">
                <Quote className="absolute top-4 right-4 h-8 w-8 text-primary-100" />
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">{testimonial.image}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.program}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à commencer votre parcours ?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Rejoignez des milliers d'étudiants qui transforment leur avenir avec nous.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-lg text-primary-700 bg-white hover:bg-gray-50 transition-all shadow-lg"
            >
              Créer un compte étudiant
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button
              onClick={() => navigate('/login')}
              className="inline-flex items-center px-8 py-4 border-2 border-white text-lg font-medium rounded-lg text-white hover:bg-white hover:text-primary-700 transition-all"
            >
              Se connecter
            </button>
          </div>
        </div>
      </div>

      {/* Location Section */}
      <LocationSection />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center mb-4">
                <img src="/logo-ist.svg" alt="IST-Mamou" className="h-10 brightness-200" />
              </div>
              <p className="text-gray-400 text-sm">
                Institut Supérieur de Technologie - Mamou
              </p>
              <p className="text-gray-400 text-sm mt-1">
                Excellence académique depuis 1985
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Liens rapides</h3>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => navigate('/about')} className="hover:text-white transition">À propos</button></li>
                <li><button onClick={() => navigate('/faculties')} className="hover:text-white transition">Départements</button></li>
                <li><button onClick={() => navigate('/news')} className="hover:text-white transition">Actualités</button></li>
                <li><button onClick={() => navigate('/verify-diploma')} className="hover:text-white transition">Vérifier Diplôme</button></li>
                <li><button onClick={() => navigate('/register')} className="hover:text-white transition">Inscription</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start">
                  <Phone className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <a href="tel:+224627997235" className="hover:text-white transition">+224 627 99 72 35</a>
                </li>
                <li className="flex items-start">
                  <Mail className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <a href="mailto:contact@ist-mamou.edu.gn" className="hover:text-white transition">contact@ist-mamou.edu.gn</a>
                </li>
                <li className="flex items-start">
                  <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Télico, Mamou, Guinée</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Suivez-nous</h3>
              <div className="flex space-x-4">
                <a
                  href="https://www.facebook.com/istmamou.edu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full transition"
                  aria-label="Facebook IST-Mamou"
                  title="Suivez-nous sur Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/istmamou"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 bg-gray-800 hover:bg-blue-700 rounded-full transition"
                  aria-label="LinkedIn IST-Mamou"
                  title="Suivez-nous sur LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
              <p className="text-xs text-gray-500 mt-4">
                Restez connecté avec notre communauté
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Institut Supérieur de Technologie - Mamou. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      {/* ChatBot Assistant */}
      <ChatBot />
    </div>
  )
}

export default HomePage

