import { useState } from 'react'
import { CheckCircle, XCircle, Eye, Mail, Phone } from 'lucide-react'

function AdminInscriptions() {
  const [selectedInscription, setSelectedInscription] = useState(null)
  const [filter, setFilter] = useState('all') // all, pending, approved, rejected

  // Données de démonstration (en production, depuis Firebase)
  const [inscriptions, setInscriptions] = useState([
    {
      id: 1,
      firstName: 'Mamadou',
      lastName: 'Barry',
      email: 'mamadou.barry@email.com',
      phone: '+224 621 123 456',
      dateOfBirth: '15/05/2005',
      city: 'Mamou',
      studentType: 'boursier',
      scholarshipNumber: 'BOURSE2025-123',
      faculty: 'Génie Informatique',
      program: 'Développement Logiciel',
      status: 'pending',
      submittedDate: '1 Oct 2025',
      address: 'Quartier Téléphonique, Mamou'
    },
    {
      id: 2,
      firstName: 'Aissatou',
      lastName: 'Diallo',
      email: 'aissatou.diallo@email.com',
      phone: '+224 622 234 567',
      dateOfBirth: '22/08/2004',
      city: 'Conakry',
      studentType: 'prive',
      scholarshipNumber: '',
      faculty: 'Technique de Laboratoires Bio/Chimie',
      program: 'Analyses Biologiques',
      status: 'pending',
      submittedDate: '1 Oct 2025',
      address: 'Kaloum, Conakry'
    },
    {
      id: 3,
      firstName: 'Ibrahima',
      lastName: 'Sow',
      email: 'ibrahima.sow@email.com',
      phone: '+224 623 345 678',
      dateOfBirth: '10/03/2006',
      city: 'Labé',
      studentType: 'boursier',
      scholarshipNumber: 'BOURSE2025-456',
      faculty: 'Énergétique',
      program: 'Énergies Renouvelables',
      status: 'approved',
      submittedDate: '30 Sep 2025',
      address: 'Centre-ville, Labé'
    }
  ])

  const handleApprove = (id) => {
    setInscriptions(inscriptions.map(ins => 
      ins.id === id ? { ...ins, status: 'approved' } : ins
    ))
    alert('Inscription approuvée ! Un email de confirmation sera envoyé à l\'étudiant.')
  }

  const handleReject = (id) => {
    if (confirm('Êtes-vous sûr de vouloir rejeter cette inscription ?')) {
      setInscriptions(inscriptions.map(ins => 
        ins.id === id ? { ...ins, status: 'rejected' } : ins
      ))
    }
  }

  const filteredInscriptions = inscriptions.filter(ins => {
    if (filter === 'all') return true
    return ins.status === filter
  })

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return <span className="px-2 py-1 text-xs font-semibold rounded bg-yellow-100 text-yellow-800">En Attente</span>
      case 'approved':
        return <span className="px-2 py-1 text-xs font-semibold rounded bg-green-100 text-green-800">Approuvé</span>
      case 'rejected':
        return <span className="px-2 py-1 text-xs font-semibold rounded bg-red-100 text-red-800">Rejeté</span>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Inscriptions</h2>
          <p className="text-gray-600 mt-1">Valider ou rejeter les demandes d'inscription</p>
        </div>
        
        {/* Filtres */}
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            Toutes ({inscriptions.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'pending' ? 'bg-yellow-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            En Attente ({inscriptions.filter(i => i.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 rounded-lg transition ${filter === 'approved' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            Approuvées ({inscriptions.filter(i => i.status === 'approved').length})
          </button>
        </div>
      </div>

      {/* Liste des inscriptions */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Étudiant</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Département</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredInscriptions.map((ins) => (
              <tr key={ins.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{ins.firstName} {ins.lastName}</div>
                  <div className="text-sm text-gray-500 flex items-center mt-1">
                    <Mail className="h-3 w-3 mr-1" />
                    {ins.email}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center">
                    <Phone className="h-3 w-3 mr-1" />
                    {ins.phone}
                  </div>
                </td>
                <td className="px-6 py-4">
                  {ins.studentType === 'boursier' ? (
                    <div>
                      <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-800">
                        Boursier
                      </span>
                      <div className="text-xs text-gray-500 mt-1">{ins.scholarshipNumber}</div>
                    </div>
                  ) : (
                    <span className="px-2 py-1 text-xs font-semibold rounded bg-purple-100 text-purple-800">
                      Privé
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{ins.faculty}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{ins.submittedDate}</td>
                <td className="px-6 py-4">{getStatusBadge(ins.status)}</td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedInscription(ins)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded transition"
                      title="Voir détails"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    {ins.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleApprove(ins.id)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded transition"
                          title="Approuver"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleReject(ins.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                          title="Rejeter"
                        >
                          <XCircle className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Détails */}
      {selectedInscription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">
                Détails de l'Inscription
              </h3>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Nom Complet</label>
                  <div className="text-gray-900 font-medium">{selectedInscription.firstName} {selectedInscription.lastName}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Date de Naissance</label>
                  <div className="text-gray-900">{selectedInscription.dateOfBirth}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Email</label>
                  <div className="text-gray-900">{selectedInscription.email}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Téléphone</label>
                  <div className="text-gray-900">{selectedInscription.phone}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Ville</label>
                  <div className="text-gray-900">{selectedInscription.city}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Type d'Inscription</label>
                  <div className="text-gray-900 font-medium">
                    {selectedInscription.studentType === 'boursier' ? 'Boursier de l\'État' : 'Titre Privé'}
                  </div>
                </div>
                {selectedInscription.scholarshipNumber && (
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-500">Numéro de Bourse</label>
                    <div className="text-gray-900 font-medium">{selectedInscription.scholarshipNumber}</div>
                  </div>
                )}
                <div>
                  <label className="text-sm font-medium text-gray-500">Département</label>
                  <div className="text-gray-900">{selectedInscription.faculty}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Programme</label>
                  <div className="text-gray-900">{selectedInscription.program}</div>
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-gray-500">Adresse</label>
                  <div className="text-gray-900">{selectedInscription.address}</div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  onClick={() => setSelectedInscription(null)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                >
                  Fermer
                </button>
                {selectedInscription.status === 'pending' && (
                  <>
                    <button
                      onClick={() => {
                        handleReject(selectedInscription.id)
                        setSelectedInscription(null)
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      Rejeter
                    </button>
                    <button
                      onClick={() => {
                        handleApprove(selectedInscription.id)
                        setSelectedInscription(null)
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      Approuver
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminInscriptions

