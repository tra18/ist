import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { 
  BookOpen, 
  Users, 
  Calendar, 
  TrendingUp, 
  Clock,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Star,
  GraduationCap,
  FileText,
  BarChart3
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// Données de démonstration
const mockData = {
  courses: [
    { name: 'Algorithmes Avancés', code: 'CS301', students: 45, semester: 'Printemps 2024' },
    { name: 'Base de Données', code: 'CS302', students: 38, semester: 'Printemps 2024' },
    { name: 'Réseaux Informatiques', code: 'CS303', students: 52, semester: 'Printemps 2024' },
  ],
  upcomingClasses: [
    { course: 'Algorithmes Avancés', date: '2024-02-15', time: '09:00', room: 'A101', type: 'Cours' },
    { course: 'Base de Données', date: '2024-02-16', time: '14:00', room: 'B205', type: 'TP' },
    { course: 'Réseaux Informatiques', date: '2024-02-17', time: '10:00', room: 'C301', type: 'Cours' },
  ],
  recentSubmissions: [
    { student: 'Marie Dupont', course: 'Algorithmes Avancés', assignment: 'TP3 - Arbres binaires', date: '2024-02-14', status: 'Corrigé' },
    { student: 'Pierre Martin', course: 'Base de Données', assignment: 'Projet Final', date: '2024-02-13', status: 'En attente' },
    { student: 'Sophie Bernard', course: 'Réseaux', assignment: 'Rapport Lab 4', date: '2024-02-12', status: 'Corrigé' },
  ],
  studentPerformance: [
    { course: 'Algorithmes Avancés', average: 16.2, totalStudents: 45, excellent: 12, good: 20, average: 10, poor: 3 },
    { course: 'Base de Données', average: 14.8, totalStudents: 38, excellent: 8, good: 18, average: 9, poor: 3 },
    { course: 'Réseaux', average: 15.5, totalStudents: 52, excellent: 15, good: 22, average: 12, poor: 3 },
  ]
}

function TeacherDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalStudents: 135,
    activeCourses: 3,
    pendingGrading: 8,
    officeHours: 4
  })

  const pieData = [
    { name: 'Excellent (16-20)', value: 35, color: '#10b981' },
    { name: 'Bien (14-15.9)', value: 60, color: '#3b82f6' },
    { name: 'Moyen (12-13.9)', value: 31, color: '#f59e0b' },
    { name: 'Insuffisant (<12)', value: 9, color: '#ef4444' }
  ]

  const performanceData = mockData.studentPerformance.map(course => ({
    course: course.course.substring(0, 15) + '...',
    average: course.average
  }))

  return (
    <div className="space-y-6 fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Bonjour, {user?.name} !</h1>
            <p className="text-green-100 mt-1">
              {user?.department} • {user?.title}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{stats.activeCourses}</div>
            <div className="text-green-100">Cours actifs</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.totalStudents}</div>
              <div className="text-sm text-gray-500">Étudiants</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.activeCourses}</div>
              <div className="text-sm text-gray-500">Cours actifs</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <FileText className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.pendingGrading}</div>
              <div className="text-sm text-gray-500">À corriger</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.officeHours}</div>
              <div className="text-sm text-gray-500">Heures de bureau</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Performance */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Performance des étudiants</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="course" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value.toFixed(1)}/20`, 'Moyenne']} />
                <Line type="monotone" dataKey="average" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grade Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Distribution des notes</h3>
            <PieChart className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Prochains cours</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockData.upcomingClasses.map((classItem, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{classItem.course}</div>
                  <div className="text-sm text-gray-500">{classItem.date} à {classItem.time}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">Salle {classItem.room}</div>
                  <div className="text-xs text-gray-500">{classItem.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Soumissions récentes</h3>
            <FileText className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockData.recentSubmissions.map((submission, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {submission.status === 'Corrigé' ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <Clock className="h-5 w-5 text-yellow-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900">{submission.student}</div>
                  <div className="text-sm text-gray-600">{submission.assignment}</div>
                  <div className="text-xs text-gray-500 mt-1">{submission.course} • {submission.date}</div>
                </div>
                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    submission.status === 'Corrigé' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {submission.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* My Courses */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Mes cours</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockData.courses.map((course, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{course.name}</h4>
                <span className="text-xs text-gray-500">{course.code}</span>
              </div>
              <div className="text-sm text-gray-600 mb-2">{course.semester}</div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{course.students} étudiants</span>
                <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                  Voir détails →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button 
            onClick={() => {
              console.log('Navigation vers Gérer mes cours')
              navigate('/teacher/courses')
            }}
            className="flex items-center justify-center p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors duration-200"
          >
            <BookOpen className="h-6 w-6 text-primary-600 mr-3" />
            <span className="font-medium text-primary-700">Gérer mes cours</span>
          </button>
          <button 
            onClick={() => {
              console.log('Navigation vers Voir mes étudiants')
              navigate('/teacher/students')
            }}
            className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200"
          >
            <Users className="h-6 w-6 text-green-600 mr-3" />
            <span className="font-medium text-green-700">Voir mes étudiants</span>
          </button>
          <button 
            onClick={() => {
              console.log('Navigation vers Corriger devoirs')
              navigate('/teacher/grading')
            }}
            className="flex items-center justify-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors duration-200"
          >
            <FileText className="h-6 w-6 text-yellow-600 mr-3" />
            <span className="font-medium text-yellow-700">Corriger devoirs</span>
          </button>
          <button 
            onClick={() => {
              console.log('Navigation vers Planifier cours')
              navigate('/teacher/assignments')
            }}
            className="flex items-center justify-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200"
          >
            <Calendar className="h-6 w-6 text-purple-600 mr-3" />
            <span className="font-medium text-purple-700">Planifier cours</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default TeacherDashboard

