import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { useAuth } from './contexts/AuthContext'
import { NotificationProvider } from './components/SimpleNotificationSystem'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import DirectionPage from './pages/DirectionPage'
import FacultiesPage from './pages/FacultiesPage'
import CampusPage from './pages/CampusPage'
import LocationPage from './pages/LocationPage'
import NewsPage from './pages/NewsPage'
import VerifyDiploma from './pages/VerifyDiploma'
import RegisterPage from './pages/RegisterPage'
import RegistrationStatusPage from './pages/RegistrationStatusPage'
import Login from './pages/Login'
import StudentDashboard from './pages/student/StudentDashboard'
import TeacherDashboard from './pages/teacher/TeacherDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import StudentProfile from './pages/student/StudentProfile'
import StudentCourses from './pages/student/StudentCourses'
import StudentGrades from './pages/student/StudentGrades'
import TeacherProfile from './pages/teacher/TeacherProfile'
import TeacherCoursesSimple from './pages/teacher/TeacherCoursesSimple'
import TeacherCoursesTest from './pages/teacher/TeacherCoursesTest'
import TeacherStudents from './pages/teacher/TeacherStudents'
import AdminTeachers from './pages/admin/AdminTeachers'
import AdminCourses from './pages/admin/AdminCourses'
import AdminReports from './pages/admin/AdminReports'
import AdminNews from './pages/admin/AdminNews'
import AdminRegistrations from './pages/admin/AdminRegistrations'
import AdminTestimonials from './pages/admin/AdminTestimonials'
import AdminDiplomas from './pages/admin/AdminDiplomas'
import AdminAccessControl from './pages/admin/AdminAccessControl'
import AdminUsers from './pages/admin/AdminUsers'
import AdminUsersTest from './pages/admin/AdminUsersTest'
import AdminUsersReplacement from './pages/admin/AdminUsersReplacement'
import StudentCalendar from './pages/student/StudentCalendar'
import TeacherAssignments from './pages/teacher/TeacherAssignments'
import TeacherGrading from './pages/teacher/TeacherGrading'
import Layout from './components/Layout'
import RegistrationStatusCheck from './components/RegistrationStatusCheck'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }
  
  // Vérifier le statut d'inscription pour les étudiants
  if (user.role === 'student') {
    return (
      <RegistrationStatusCheck user={user}>
        {children}
      </RegistrationStatusCheck>
    )
  }
  
  return children
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/direction" element={<DirectionPage />} />
      <Route path="/faculties" element={<FacultiesPage />} />
      <Route path="/campus" element={<CampusPage />} />
      <Route path="/location" element={<LocationPage />} />
      <Route path="/news" element={<NewsPage />} />
      <Route path="/verify-diploma" element={<VerifyDiploma />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/registration-status" element={<RegistrationStatusPage />} />
      <Route path="/login" element={<Login />} />
      
      {/* Student Routes */}
      <Route path="/student" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentDashboard />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/student/profile" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentProfile />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/student/courses" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentCourses />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/student/grades" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentGrades />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/student/calendar" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentCalendar />
          </Layout>
        </ProtectedRoute>
      } />
      
      {/* Teacher Routes */}
      <Route path="/teacher" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <Layout>
            <TeacherDashboard />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/teacher/profile" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <Layout>
            <TeacherProfile />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/teacher/courses" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <Layout>
            <TeacherCoursesSimple />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/teacher/courses-test" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <Layout>
            <TeacherCoursesTest />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/teacher/students" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <Layout>
            <TeacherStudents />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/teacher/assignments" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <Layout>
            <TeacherAssignments />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/teacher/grading" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <Layout>
            <TeacherGrading />
          </Layout>
        </ProtectedRoute>
      } />
      
      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminDashboard />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/teachers" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminTeachers />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/courses" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminCourses />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/reports" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminReports />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/news" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminNews />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/registrations" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminRegistrations />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/testimonials" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminTestimonials />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/diplomas" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminDiplomas />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/access-control" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminAccessControl />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminUsers />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/users-test" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminUsersTest />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/admin/users-replacement" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Layout>
            <AdminUsersReplacement />
          </Layout>
        </ProtectedRoute>
      } />
      
      <Route path="/unauthorized" element={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Accès non autorisé</h1>
            <p className="text-gray-600">Vous n'avez pas les permissions nécessaires pour accéder à cette page.</p>
          </div>
        </div>
      } />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppRoutes />
      </NotificationProvider>
    </AuthProvider>
  )
}

export default App

