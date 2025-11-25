import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { 
  BookOpen, 
  Award, 
  Calendar, 
  TrendingUp, 
  Clock,
  Users,
  Bell,
  CheckCircle,
  AlertCircle,
  Star
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

// Données de démonstration
const mockData = {
  grades: [
    { subject: 'Algorithme', grade: 16.5, maxGrade: 20, date: '2024-01-15' },
    { subject: 'Base de données', grade: 14.0, maxGrade: 20, date: '2024-01-20' },
    { subject: 'Réseaux', grade: 18.0, maxGrade: 20, date: '2024-01-25' },
    { subject: 'Programmation Web', grade: 17.5, maxGrade: 20, date: '2024-02-01' },
  ],
  upcomingExams: [
    { subject: 'Intelligence Artificielle', date: '2024-02-15', time: '09:00', room: 'A101' },
    { subject: 'Sécurité Informatique', date: '2024-02-20', time: '14:00', room: 'B205' },
    { subject: 'Projet Final', date: '2024-03-01', time: '10:00', room: 'C301' },
  ],
  recentAnnouncements: [
    { title: 'Nouveau calendrier académique', content: 'Le calendrier académique 2024-2025 est maintenant disponible.', date: '2024-01-30', urgent: false },
    { title: 'Inscription aux cours optionnels', content: 'Les inscriptions aux cours optionnels du semestre de printemps sont ouvertes.', date: '2024-01-28', urgent: true },
    { title: 'Bibliothèque fermée', content: 'La bibliothèque sera fermée le 15 février pour maintenance.', date: '2024-01-25', urgent: false },
  ],
  attendance: [
    { subject: 'Algorithme', present: 12, total: 15, percentage: 80 },
    { subject: 'Base de données', present: 14, total: 15, percentage: 93 },
    { subject: 'Réseaux', present: 13, total: 15, percentage: 87 },
    { subject: 'Programmation Web', present: 15, total: 15, percentage: 100 },
  ]
}

function StudentDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    averageGrade: 16.5,
    totalCourses: 8,
    completedAssignments: 24,
    upcomingDeadlines: 5
  })

  const gradeData = mockData.grades.map(grade => ({
    subject: grade.subject,
    grade: grade.grade,
    percentage: (grade.grade / grade.maxGrade) * 100
  }))

  const attendanceData = mockData.attendance.map(item => ({
    subject: item.subject.substring(0, 10) + '...',
    percentage: item.percentage
  }))

  return (
    <div className="space-y-6 fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Bonjour, {user?.name?.split(' ')[0]} !</h1>
            <p className="text-primary-100 mt-1">
              {user?.program} • {user?.year} • ID: {user?.studentId}
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{stats.averageGrade.toFixed(1)}</div>
            <div className="text-primary-100">Moyenne générale</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.totalCourses}</div>
              <div className="text-sm text-gray-500">Cours inscrits</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.completedAssignments}</div>
              <div className="text-sm text-gray-500">Devoirs terminés</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">{stats.upcomingDeadlines}</div>
              <div className="text-sm text-gray-500">Échéances à venir</div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <div className="text-2xl font-bold text-gray-900">87%</div>
              <div className="text-sm text-gray-500">Taux de présence</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grades Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Mes notes récentes</h3>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value.toFixed(1)}/20`, 'Note']} />
                <Bar dataKey="grade" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Présence par cours</h3>
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, 'Présence']} />
                <Line type="monotone" dataKey="percentage" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Exams */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Examens à venir</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockData.upcomingExams.map((exam, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{exam.subject}</div>
                  <div className="text-sm text-gray-500">{exam.date} à {exam.time}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">Salle {exam.room}</div>
                  <div className="text-xs text-gray-500">Examen</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Announcements */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Annonces récentes</h3>
            <Bell className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {mockData.recentAnnouncements.map((announcement, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {announcement.urgent ? (
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  ) : (
                    <Bell className="h-5 w-5 text-blue-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <div className="font-medium text-gray-900">{announcement.title}</div>
                    {announcement.urgent && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                        Urgent
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{announcement.content}</div>
                  <div className="text-xs text-gray-400 mt-2">{announcement.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors duration-200">
            <BookOpen className="h-6 w-6 text-primary-600 mr-3" />
            <span className="font-medium text-primary-700">Consulter mes cours</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200">
            <Award className="h-6 w-6 text-green-600 mr-3" />
            <span className="font-medium text-green-700">Voir mes notes</span>
          </button>
          <button className="flex items-center justify-center p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors duration-200">
            <Calendar className="h-6 w-6 text-yellow-600 mr-3" />
            <span className="font-medium text-yellow-700">Planifier un RDV</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard

