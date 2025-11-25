import { useState } from 'react'
import Layout from '../../components/Layout'
import { BookOpen, Plus } from 'lucide-react'

function TeacherCoursesTest() {
  console.log('TeacherCoursesTest component loaded')
  
  const [courses] = useState([
    { id: 1, name: 'Algorithmes Avancés', code: 'CS301', students: 45 },
    { id: 2, name: 'Base de Données', code: 'CS302', students: 38 },
    { id: 3, name: 'Réseaux Informatiques', code: 'CS303', students: 52 }
  ])

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mes Cours - Version Test</h1>
            <p className="text-gray-600">Page simplifiée pour tester la navigation</p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Ajouter un cours
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Liste des Cours</h2>
          {courses.length === 0 ? (
            <p className="text-gray-500">Aucun cours trouvé</p>
          ) : (
            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.id} className="flex justify-between items-center p-4 border rounded-lg">
                  <div className="flex items-center">
                    <BookOpen className="h-6 w-6 text-blue-600 mr-3" />
                    <div>
                      <h3 className="font-medium text-gray-900">{course.name}</h3>
                      <p className="text-sm text-gray-500">Code: {course.code} • {course.students} étudiants</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                      Modifier
                    </button>
                    <button className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200">
                      Voir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <h3 className="font-medium text-green-800">✅ Page de Test Fonctionnelle</h3>
          <p className="text-sm text-green-600 mt-1">
            Cette page de test se charge correctement. Si vous voyez ce message, 
            la navigation vers /teacher/courses fonctionne.
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default TeacherCoursesTest

