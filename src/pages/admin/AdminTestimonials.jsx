import { useState } from 'react'
import { CheckCircle, XCircle, Eye, Star, Quote } from 'lucide-react'

function AdminTestimonials() {
  const [selectedTestimonial, setSelectedTestimonial] = useState(null)

  // Données de démonstration (en production, depuis Firebase)
  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      name: 'Aminata Diallo',
      program: 'Génie Logiciel, 3ème année',
      image: '👩‍💻',
      text: 'L\'IST m\'a permis de développer mes compétences en programmation et de travailler sur des projets concrets. Les professeurs sont passionnés et toujours disponibles.',
      rating: 5,
      status: 'approved',
      submittedDate: '25 Sep 2025'
    },
    {
      id: 2,
      name: 'Thierno Barry',
      program: 'Énergétique, 2ème année',
      image: '👨‍🔧',
      text: 'Les laboratoires d\'énergies renouvelables sont incroyables. J\'ai pu participer à des projets de recherche dès ma première année.',
      rating: 5,
      status: 'pending',
      submittedDate: '1 Oct 2025'
    },
    {
      id: 3,
      name: 'Kadiatou Sow',
      program: 'Bio/Chimie, 1ère année',
      image: '👩‍🔬',
      text: 'Formation complète avec beaucoup de pratique en laboratoire. L\'équipe pédagogique est excellente.',
      rating: 4,
      status: 'pending',
      submittedDate: '30 Sep 2025'
    },
    {
      id: 4,
      name: 'Alpha Baldé',
      program: 'Instrumentation, 3ème année',
      image: '👨‍💼',
      text: 'Grâce à l\'IST, j\'ai décroché un stage dans une grande entreprise. La formation est vraiment orientée pratique.',
      rating: 5,
      status: 'approved',
      submittedDate: '28 Sep 2025'
    }
  ])

  const handleApprove = (id) => {
    setTestimonials(testimonials.map(t => 
      t.id === id ? { ...t, status: 'approved' } : t
    ))
    alert('Témoignage approuvé et publié sur le site !')
  }

  const handleReject = (id) => {
    if (confirm('Êtes-vous sûr de vouloir rejeter ce témoignage ?')) {
      setTestimonials(testimonials.map(t => 
        t.id === id ? { ...t, status: 'rejected' } : t
      ))
    }
  }

  const pendingCount = testimonials.filter(t => t.status === 'pending').length
  const approvedCount = testimonials.filter(t => t.status === 'approved').length

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Témoignages</h2>
          <p className="text-gray-600 mt-1">Modérer et approuver les témoignages d'étudiants</p>
        </div>
        
        {/* Stats */}
        <div className="flex space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
            <div className="text-xs text-gray-600">En Attente</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
            <div className="text-xs text-gray-600">Approuvés</div>
          </div>
        </div>
      </div>

      {/* Liste des témoignages */}
      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="bg-white rounded-xl shadow-lg p-6 relative">
            {/* Status Badge */}
            <div className="absolute top-4 right-4">
              {testimonial.status === 'approved' && (
                <span className="px-2 py-1 text-xs font-semibold rounded bg-green-100 text-green-800">
                  Publié
                </span>
              )}
              {testimonial.status === 'pending' && (
                <span className="px-2 py-1 text-xs font-semibold rounded bg-yellow-100 text-yellow-800">
                  En Attente
                </span>
              )}
              {testimonial.status === 'rejected' && (
                <span className="px-2 py-1 text-xs font-semibold rounded bg-red-100 text-red-800">
                  Rejeté
                </span>
              )}
            </div>

            <Quote className="h-8 w-8 text-gray-200 mb-4" />
            
            {/* Student Info */}
            <div className="flex items-center mb-4">
              <div className="text-4xl mr-4">{testimonial.image}</div>
              <div>
                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-gray-600">{testimonial.program}</p>
                <p className="text-xs text-gray-500 mt-1">Soumis le {testimonial.submittedDate}</p>
              </div>
            </div>

            {/* Rating */}
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                />
              ))}
            </div>

            {/* Text */}
            <p className="text-gray-700 italic mb-6">"{testimonial.text}"</p>

            {/* Actions */}
            {testimonial.status === 'pending' && (
              <div className="flex space-x-3">
                <button
                  onClick={() => handleReject(testimonial.id)}
                  className="flex-1 flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Rejeter
                </button>
                <button
                  onClick={() => handleApprove(testimonial.id)}
                  className="flex-1 flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approuver
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminTestimonials


