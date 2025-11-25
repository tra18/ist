import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  FileText,
  Calendar,
  DollarSign,
  Activity,
  UserPlus,
  Settings,
  Building
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts'

// Données de démonstration
const mockData = {
  stats: {
    totalStudents: 2847,
    totalTeachers: 156,
    activeCourses: 89,
    totalDepartments: 12,
    pendingApplications: 23,
    systemHealth: 98.5
  },
  enrollmentTrend: [
    { month: 'Jan', students: 2100, applications: 150 },
    { month: 'Fév', students: 2250, applications: 180 },
    { month: 'Mar', students: 2400, applications: 200 },
    { month: 'Avr', students: 2600, applications: 220 },
    { month: 'Mai', students: 2750, applications: 190 },
    { month: 'Juin', students: 2847, applications: 165 },
  ],
  departmentStats: [
    { name: 'Informatique', students: 450, teachers: 25, courses: 15 },
    { name: 'Mathématiques', students: 320, teachers: 18, courses: 12 },
    { name: 'Physique', students: 280, teachers: 16, courses: 10 },
    { name: 'Chimie', students: 250, teachers: 14, courses: 8 },
    { name: 'Biologie', students: 380, teachers: 20, courses: 14 },
    { name: 'Économie', students: 420, teachers: 22, courses: 16 },
  ],
  recentActivities: [
    { action: 'Nouvelle inscription', user: 'Marie Dupont', time: 'Il y a 2 heures', type: 'student' },
    { action: 'Nouveau cours créé', user: 'Prof. Jean Martin', time: 'Il y a 4 heures', type: 'course' },
    { action: 'Note publiée', user: 'Prof. Sophie Bernard', time: 'Il y a 6 heures', type: 'grade' },
    { action: 'Demande de congé', user: 'Prof. Pierre Dubois', time: 'Il y a 8 heures', type: 'leave' },
    { action: 'Mise à jour profil', user: 'Admin Système', time: 'Il y a 12 heures', type: 'admin' },
  ],
  systemAlerts: [
    { type: 'warning', message: 'Capacité serveur à 85%', time: 'Il y a 1 heure' },
    { type: 'info', message: 'Sauvegarde automatique terminée', time: 'Il y a 3 heures' },
    { type: 'success', message: 'Mise à jour système réussie', time: 'Il y a 6 heures' },
  ],
  budgetOverview: {
    total: 2500000,
    used: 1800000,
    remaining: 700000,
    categories: [
      { name: 'Salaires', amount: 1200000, percentage: 48 },
      { name: 'Équipement', amount: 300000, percentage: 12 },
      { name: 'Maintenance', amount: 200000, percentage: 8 },
      { name: 'Autres', amount: 100000, percentage: 4 },
    ]
  }
}

function AdminDashboard() {
  const { user } = useAuth()
  const [selectedPeriod, setSelectedPeriod] = useState('6m')

  const getActivityIcon = (type) => {
    switch (type) {
      case 'student': return <Users className="h-4 w-4 text-blue-500" />
      case 'course': return <BookOpen className="h-4 w-4 text-green-500" />
      case 'grade': return <TrendingUp className="h-4 w-4 text-purple-500" />
      case 'leave': return <Calendar className="h-4 w-4 text-yellow-500" />
      case 'admin': return <Settings className="h-4 w-4 text-gray-500" />
      default: return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning': return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'info': return <Activity className="h-4 w-4 text-blue-500" />
      case 'success': return <CheckCircle className="h-4 w-4 text-green-500" />
      default: return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Tableau de bord administratif</h1>
            <p className="text-purple-100 mt-1">
              Bienvenue, {user?.name} • {user?.department}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{mockData.stats.systemHealth}%</div>
            <div className="text-purple-100">Santé du système</div>
          </div>
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{mockData.stats.totalStudents.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Étudiants</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <GraduationCap className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{mockData.stats.totalTeachers}</div>
              <div className="text-sm text-gray-500">Enseignants</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{mockData.stats.activeCourses}</div>
              <div className="text-sm text-gray-500">Cours actifs</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Building className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{mockData.stats.totalDepartments}</div>
              <div className="text-sm text-gray-500">Départements</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <Clock className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{mockData.stats.pendingApplications}</div>
              <div className="text-sm text-gray-500">En attente</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-indigo-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">€{mockData.budgetOverview.remaining.toLocaleString()}</div>
              <div className="text-sm text-gray-500">Budget restant</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrollment Trend */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Évolution des inscriptions</h3>
            <div className="flex space-x-2">
              <button className={`px-3 py-1 text-xs rounded-full ${selectedPeriod === '6m' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}>
                6 mois
              </button>
              <button className={`px-3 py-1 text-xs rounded-full ${selectedPeriod === '1y' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}>
                1 an
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData.enrollmentTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="students" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
                <Area type="monotone" dataKey="applications" stackId="2" stroke="#10b981" fill="#10b981" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Stats */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Statistiques par département</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData.departmentStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#3b82f6" />
                <Bar dataKey="teachers" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Activités récentes</h3>
            <Activity className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockData.recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900">{activity.action}</div>
                  <div className="text-sm text-gray-600">{activity.user}</div>
                  <div className="text-xs text-gray-500">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Alerts */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Alertes système</h3>
            <AlertCircle className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockData.systemAlerts.map((alert, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0 mt-1">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-900">{alert.message}</div>
                  <div className="text-xs text-gray-500">{alert.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Overview */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Budget</h3>
            <DollarSign className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                €{mockData.budgetOverview.used.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">
                sur €{mockData.budgetOverview.total.toLocaleString()}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full" 
                style={{ width: `${(mockData.budgetOverview.used / mockData.budgetOverview.total) * 100}%` }}
              ></div>
            </div>
            <div className="space-y-2">
              {mockData.budgetOverview.categories.map((category, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">{category.name}</span>
                  <span className="text-sm font-medium text-gray-900">
                    €{category.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <button className="flex items-center justify-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200">
            <UserPlus className="h-6 w-6 text-blue-600 mr-3" />
            <span className="font-medium text-blue-700">Nouvel étudiant</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200">
            <GraduationCap className="h-6 w-6 text-green-600 mr-3" />
            <span className="font-medium text-green-700">Nouvel enseignant</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200">
            <BookOpen className="h-6 w-6 text-purple-600 mr-3" />
            <span className="font-medium text-purple-700">Nouveau cours</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors duration-200">
            <FileText className="h-6 w-6 text-yellow-600 mr-3" />
            <span className="font-medium text-yellow-700">Rapport</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-200">
            <Settings className="h-6 w-6 text-gray-600 mr-3" />
            <span className="font-medium text-gray-700">Paramètres</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
