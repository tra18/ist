import { useState } from 'react'
import AdminLayout from '../../components/AdminLayout'

function AdminUsersTest() {
  console.log('AdminUsersTest component loaded')
  
  const [showModal, setShowModal] = useState(false)
  
  console.log('AdminUsersTest state:', { showModal })

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Test AdminUsers</h1>
        
        <div className="space-y-4">
          <button
            onClick={() => {
              alert('Bouton test cliqué !')
              console.log('Bouton test cliqué')
              setShowModal(true)
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Test Bouton Simple
          </button>
          
          <button
            onClick={() => {
              alert('Bouton enseignant cliqué !')
              console.log('Bouton enseignant cliqué')
              setShowModal(true)
            }}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            + Ajouter Enseignant (Test)
          </button>
          
          <div className="text-sm text-gray-600">
            État du modal: {showModal ? 'Ouvert' : 'Fermé'}
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold mb-4">Modal de Test</h3>
              <p className="mb-4">Ce modal fonctionne !</p>
              <button
                onClick={() => {
                  console.log('Fermeture du modal')
                  setShowModal(false)
                }}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AdminUsersTest

