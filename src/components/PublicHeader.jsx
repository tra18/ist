import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

function PublicHeader({ currentPage = 'home' }) {
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const menuItems = [
    { label: 'Accueil', path: '/', key: 'home' },
    { label: 'À propos', path: '/about', key: 'about' },
    { label: 'Direction', path: '/direction', key: 'direction' },
    { label: 'Départements', path: '/faculties', key: 'faculties' },
    { label: 'Campus', path: '/campus', key: 'campus' },
    { label: 'Emplacement', path: '/location', key: 'location' },
    { label: 'Actualités', path: '/news', key: 'news' },
    { label: 'Vérifier Diplôme', path: '/verify-diploma', key: 'verify' },
    { label: 'Connexion', path: '/login', key: 'login' }
  ]

  const handleNavigation = (path) => {
    navigate(path)
    setMobileMenuOpen(false)
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavigation('/')}>
            <img src="/logo-ist.svg" alt="IST-Mamou" className="h-10 sm:h-12" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-4 lg:space-x-6">
            {menuItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavigation(item.path)}
                className={`transition text-sm lg:text-base ${
                  currentPage === item.key
                    ? 'text-primary-600 font-medium'
                    : 'text-gray-600 hover:text-primary-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex space-x-3">
            <button
              onClick={() => handleNavigation('/register')}
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition"
            >
              S'inscrire
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-primary-600 transition"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="px-4 py-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavigation(item.path)}
                className={`w-full text-left px-4 py-3 rounded-lg transition ${
                  currentPage === item.key
                    ? 'bg-primary-50 text-primary-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavigation('/register')}
              className="w-full text-left px-4 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition"
            >
              S'inscrire
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}

export default PublicHeader

