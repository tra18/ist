import { useState } from 'react'
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter, 
  BarChart3,
  TrendingUp,
  Users,
  GraduationCap,
  BookOpen,
  Award,
  DollarSign,
  Activity,
  Eye,
  RefreshCw
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

// Données de démonstration
const mockData = {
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
  gradeDistribution: [
    { range: '16-20', count: 35, color: '#10b981' },
    { range: '14-15.9', count: 60, color: '#3b82f6' },
    { range: '12-13.9', count: 31, color: '#f59e0b' },
    { range: '0-11.9', count: 9, color: '#ef4444' }
  ],
  budgetData: [
    { category: 'Salaires', amount: 1200000, percentage: 48 },
    { category: 'Équipement', amount: 300000, percentage: 12 },
    { category: 'Maintenance', amount: 200000, percentage: 8 },
    { category: 'Formation', amount: 150000, percentage: 6 },
    { category: 'Autres', amount: 650000, percentage: 26 },
  ],
  reports: [
    {
      id: 1,
      name: 'Rapport mensuel des inscriptions',
      type: 'Inscriptions',
      period: 'Janvier 2024',
      status: 'Disponible',
      generated: '2024-02-01',
      size: '2.3 MB'
    },
    {
      id: 2,
      name: 'Analyse des performances académiques',
      type: 'Performance',
      period: 'Semestre Automne 2023',
      status: 'Disponible',
      generated: '2024-01-15',
      size: '1.8 MB'
    },
    {
      id: 3,
      name: 'Rapport financier annuel',
      type: 'Financier',
      period: '2023',
      status: 'En cours',
      generated: null,
      size: null
    },
    {
      id: 4,
      name: 'Statistiques des enseignants',
      type: 'Personnel',
      period: 'Décembre 2023',
      status: 'Disponible',
      generated: '2023-12-31',
      size: '956 KB'
    }
  ]
}

function AdminReports() {
  const [selectedPeriod, setSelectedPeriod] = useState('6m')
  const [selectedReport, setSelectedReport] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateReport = async (reportType) => {
    setIsGenerating(true)
    // Simuler la génération de rapport
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsGenerating(false)
    alert(`Rapport ${reportType} généré avec succès!`)
  }

  const getReportIcon = (type) => {
    switch (type) {
      case 'Inscriptions': return <Users className="h-5 w-5 text-blue-500" />
      case 'Performance': return <Award className="h-5 w-5 text-green-500" />
      case 'Financier': return <DollarSign className="h-5 w-5 text-yellow-500" />
      case 'Personnel': return <GraduationCap className="h-5 w-5 text-purple-500" />
      default: return <FileText className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Disponible': return 'bg-green-100 text-green-800'
      case 'En cours': return 'bg-yellow-100 text-yellow-800'
      case 'Erreur': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Rapports et Analytics</h1>
            <p className="text-indigo-100 mt-1">
              Analyses détaillées et rapports de l'université
            </p>
          </div>
          <div className="flex space-x-2">
            <button className="flex items-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200">
              <RefreshCw className="h-5 w-5 mr-2" />
              Actualiser
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">2,847</div>
              <div className="text-sm text-gray-500">Étudiants total</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <GraduationCap className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">156</div>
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
              <div className="text-2xl font-bold text-gray-900">89</div>
              <div className="text-sm text-gray-500">Cours actifs</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">15.8</div>
              <div className="text-sm text-gray-500">Moyenne générale</div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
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
              <LineChart data={mockData.enrollmentTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="applications" stroke="#10b981" strokeWidth={2} />
              </LineChart>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Distribution des notes</h3>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockData.gradeDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="count"
                  label={({ range, count }) => `${range}: ${count}`}
                >
                  {mockData.gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Répartition du budget</h3>
            <DollarSign className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockData.budgetData.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-900">{item.category}</span>
                  <span className="text-sm text-gray-600">€{item.amount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full" 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">{item.percentage}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Rapports générés</h3>
          <div className="flex space-x-2">
            <button className="flex items-center px-3 py-2 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors duration-200">
              <Calendar className="h-4 w-4 mr-2 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">Période</span>
            </button>
            <button className="flex items-center px-3 py-2 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200">
              <Filter className="h-4 w-4 mr-2 text-green-600" />
              <span className="text-sm font-medium text-green-700">Filtrer</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockData.reports.map((report) => (
            <div key={report.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  {getReportIcon(report.type)}
                  <span className="ml-2 text-sm font-medium text-gray-900">{report.type}</span>
                </div>
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(report.status)}`}>
                  {report.status}
                </span>
              </div>
              
              <h4 className="text-sm font-medium text-gray-900 mb-2">{report.name}</h4>
              <p className="text-xs text-gray-600 mb-3">{report.period}</p>
              
              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span>Généré: {report.generated || 'En cours...'}</span>
                {report.size && <span>{report.size}</span>}
              </div>
              
              <div className="flex space-x-2">
                <button className="flex-1 flex items-center justify-center px-3 py-2 bg-primary-50 hover:bg-primary-100 rounded text-xs font-medium text-primary-700 transition-colors duration-200">
                  <Eye className="h-3 w-3 mr-1" />
                  Voir
                </button>
                <button className="flex-1 flex items-center justify-center px-3 py-2 bg-green-50 hover:bg-green-100 rounded text-xs font-medium text-green-700 transition-colors duration-200">
                  <Download className="h-3 w-3 mr-1" />
                  Télécharger
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Génération de rapports</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button 
            onClick={() => handleGenerateReport('Inscriptions')}
            disabled={isGenerating}
            className="flex items-center justify-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
          >
            <Users className="h-6 w-6 text-blue-600 mr-3" />
            <span className="font-medium text-blue-700">Rapport Inscriptions</span>
          </button>
          <button 
            onClick={() => handleGenerateReport('Performance')}
            disabled={isGenerating}
            className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
          >
            <Award className="h-6 w-6 text-green-600 mr-3" />
            <span className="font-medium text-green-700">Rapport Performance</span>
          </button>
          <button 
            onClick={() => handleGenerateReport('Financier')}
            disabled={isGenerating}
            className="flex items-center justify-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
          >
            <DollarSign className="h-6 w-6 text-yellow-600 mr-3" />
            <span className="font-medium text-yellow-700">Rapport Financier</span>
          </button>
          <button 
            onClick={() => handleGenerateReport('Personnel')}
            disabled={isGenerating}
            className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200 disabled:opacity-50"
          >
            <GraduationCap className="h-6 w-6 text-purple-600 mr-3" />
            <span className="font-medium text-purple-700">Rapport Personnel</span>
          </button>
        </div>
        
        {isGenerating && (
          <div className="mt-4 flex items-center justify-center p-4 bg-blue-50 rounded-lg">
            <RefreshCw className="h-5 w-5 text-blue-600 animate-spin mr-2" />
            <span className="text-blue-700">Génération du rapport en cours...</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminReports

