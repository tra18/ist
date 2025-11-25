import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Menu,
  X,
  User,
  LogOut,
  Settings,
  Bell,
  Search,
  GraduationCap,
  BookOpen,
  Users,
  BarChart3,
  Calendar,
  FileText,
  Award,
  Clock,
  Shield
} from 'lucide-react'

const navigationItems = {
  student: [
    { name: 'Tableau de bord', href: '/student', icon: BarChart3 },
    { name: 'Mon profil', href: '/student/profile', icon: User },
    { name: 'Mes cours', href: '/student/courses', icon: BookOpen },
    { name: 'Mes notes', href: '/student/grades', icon: Award },
    { name: 'Calendrier', href: '/student/calendar', icon: Calendar },
  ],
  teacher: [
    { name: 'Tableau de bord', href: '/teacher', icon: BarChart3 },
    { name: 'Mon profil', href: '/teacher/profile', icon: User },
    { name: 'Mes cours', href: '/teacher/courses', icon: BookOpen },
    { name: 'Mes étudiants', href: '/teacher/students', icon: Users },
    { name: 'Devoirs', href: '/teacher/assignments', icon: FileText },
    { name: 'Notation', href: '/teacher/grading', icon: Award },
  ],
  admin: [
    { name: 'Tableau de bord', href: '/admin', icon: BarChart3 },
    { name: 'Gestion des Inscriptions', href: '/admin/registrations', icon: Clock },
    { name: 'Gestion des Utilisateurs', href: '/admin/users', icon: Users },
    { name: 'Contrôle d\'Accès', href: '/admin/access-control', icon: Shield },
    { name: 'Diplômes', href: '/admin/diplomas', icon: Award },
    { name: 'Actualités', href: '/admin/news', icon: Calendar },
    { name: 'Témoignages', href: '/admin/testimonials', icon: GraduationCap },
    { name: 'Enseignants', href: '/admin/teachers', icon: User },
    { name: 'Cours', href: '/admin/courses', icon: BookOpen },
    { name: 'Rapports', href: '/admin/reports', icon: BarChart3 },
  ]
}

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = async () => {
    const result = await logout()
    if (result.success) {
      navigate('/login')
    }
  }

  const getRoleDisplayName = (role) => {
    switch (role) {
      case 'student': return 'Étudiant'
      case 'teacher': return 'Enseignant'
      case 'admin': return 'Administrateur'
      default: return role
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'student': return 'bg-blue-100 text-blue-800'
      case 'teacher': return 'bg-green-100 text-green-800'
      case 'admin': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-40 lg:hidden ${sidebarOpen ? '' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              type="button"
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>
          <SidebarContent user={user} location={location} />
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <SidebarContent user={user} location={location} />
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        {/* Top navigation */}
        <div className="sticky top-0 z-10 bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
            <div className="flex items-center">
              <button
                type="button"
                className="lg:hidden -ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-md text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-semibold text-gray-900">
                  {navigationItems[user?.role]?.find(item => item.href === location.pathname)?.name || 'Tableau de bord'}
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden sm:block">
                <div className="relative">
                  <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Notifications */}
              <button className="p-2 text-gray-400 hover:text-gray-500 relative">
                <Bell className="h-6 w-6" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100"
                >
                  <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-white">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                    <div className="text-xs text-gray-500">{getRoleDisplayName(user?.role)}</div>
                  </div>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                      <div className="text-xs text-gray-500">{user?.email}</div>
                    </div>
                    <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center">
                      <Settings className="h-4 w-4 mr-2" />
                      Paramètres
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function SidebarContent({ user, location }) {
  const navigate = useNavigate()
  const items = navigationItems[user?.role] || []

  return (
    <div className="flex flex-col h-0 flex-1 border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex items-center h-16 flex-shrink-0 px-4 border-b border-gray-200">
        <GraduationCap className="h-8 w-8 text-primary-600" />
        <span className="ml-2 text-xl font-bold text-gray-900">Université</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.href
          
          return (
            <button
              key={item.name}
              onClick={() => navigate(item.href)}
              className={`w-full sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon className="h-5 w-5 mr-3" />
              {item.name}
            </button>
          )
        })}
      </nav>

      {/* User info */}
      <div className="flex-shrink-0 border-t border-gray-200 p-4">
        <div className="flex items-center">
          <div className="h-10 w-10 bg-primary-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-white">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <div className="ml-3">
            <div className="text-sm font-medium text-gray-900">{user?.name}</div>
            <div className="text-xs text-gray-500">{user?.email}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Layout

