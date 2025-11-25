import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useNotifications } from '../../components/SimpleNotificationSystem'
import jsPDF from 'jspdf'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  GraduationCap, 
  Edit3, 
  Save, 
  X,
  Camera,
  FileText,
  Award,
  BookOpen,
  Download
} from 'lucide-react'

function StudentProfile() {
  const { user } = useAuth()
  const { success, error, info } = useNotifications()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || 'Marie Dupont',
    email: user?.email || 'marie.dupont@university.com',
    phone: '+41 22 379 11 11',
    address: 'Rue du Général-Dufour 24, 1211 Genève 4',
    birthDate: '1998-05-15',
    nationality: 'Française',
    program: user?.program || 'Informatique',
    year: user?.year || '3ème année',
    studentId: user?.studentId || 'STU2024001',
    enrollmentDate: '2021-09-01',
    expectedGraduation: '2024-06-30'
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = () => {
    // Ici, vous feriez l'appel API pour sauvegarder les données
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Réinitialiser les données
    setFormData({
      name: user?.name || 'Marie Dupont',
      email: user?.email || 'marie.dupont@university.com',
      phone: '+41 22 379 11 11',
      address: 'Rue du Général-Dufour 24, 1211 Genève 4',
      birthDate: '1998-05-15',
      nationality: 'Française',
      program: user?.program || 'Informatique',
      year: user?.year || '3ème année',
      studentId: user?.studentId || 'STU2024001',
      enrollmentDate: '2021-09-01',
      expectedGraduation: '2024-06-30'
    })
  }

  const generateStudentCard = () => {
    const doc = new jsPDF()
    
    // Couleurs
    const primaryColor = [0, 102, 204] // Bleu IST
    const secondaryColor = [51, 51, 51] // Gris foncé
    const lightGray = [240, 240, 240]
    
    // En-tête avec logo et titre
    doc.setFillColor(...primaryColor)
    doc.rect(0, 0, 210, 30, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text('INSTITUT SUPÉRIEUR DE TECHNOLOGIE', 105, 12, { align: 'center' })
    
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text('Mamou, Guinée', 105, 20, { align: 'center' })
    
    // Titre principal
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    doc.text('CARTE D\'ÉTUDIANT', 105, 45, { align: 'center' })
    
    // Photo placeholder
    doc.setFillColor(...lightGray)
    doc.rect(20, 55, 30, 40, 'F')
    doc.setTextColor(100, 100, 100)
    doc.setFontSize(8)
    doc.text('PHOTO', 35, 75, { align: 'center' })
    
    // Informations personnelles
    let yPos = 60
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('INFORMATIONS PERSONNELLES', 60, yPos)
    
    yPos += 10
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`Nom: ${formData.name}`, 60, yPos)
    yPos += 6
    doc.text(`Email: ${formData.email}`, 60, yPos)
    yPos += 6
    doc.text(`Téléphone: ${formData.phone}`, 60, yPos)
    yPos += 6
    doc.text(`Adresse: ${formData.address}`, 60, yPos)
    yPos += 6
    doc.text(`Date de naissance: ${formData.birthDate}`, 60, yPos)
    yPos += 6
    doc.text(`Nationalité: ${formData.nationality}`, 60, yPos)
    
    // Informations académiques
    yPos += 15
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('INFORMATIONS ACADÉMIQUES', 60, yPos)
    
    yPos += 10
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`Programme: ${formData.program}`, 60, yPos)
    yPos += 6
    doc.text(`Année: ${formData.year}`, 60, yPos)
    yPos += 6
    doc.text(`ID Étudiant: ${formData.studentId}`, 60, yPos)
    yPos += 6
    doc.text(`Date d'inscription: ${new Date(formData.enrollmentDate).toLocaleDateString('fr-FR')}`, 60, yPos)
    yPos += 6
    doc.text(`Diplôme prévu: ${new Date(formData.expectedGraduation).toLocaleDateString('fr-FR')}`, 60, yPos)
    
    // Barre de code QR placeholder
    yPos += 15
    doc.setFillColor(...lightGray)
    doc.rect(60, yPos, 30, 30, 'F')
    doc.setTextColor(100, 100, 100)
    doc.setFontSize(8)
    doc.text('CODE QR', 75, yPos + 20, { align: 'center' })
    
    // Validité
    yPos += 40
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('Cette carte est valide pour l\'année académique 2024-2025', 105, yPos, { align: 'center' })
    
    yPos += 8
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.text(`Générée le: ${new Date().toLocaleDateString('fr-FR')}`, 105, yPos, { align: 'center' })
    
    // Signature
    yPos += 20
    doc.setFontSize(8)
    doc.text('Signature du Directeur', 20, yPos)
    doc.text('Signature de l\'Étudiant', 140, yPos)
    
    // Lignes de signature
    doc.line(20, yPos + 5, 60, yPos + 5)
    doc.line(140, yPos + 5, 180, yPos + 5)
    
    // Télécharger le PDF
    doc.save(`Carte_etudiant_${formData.studentId}.pdf`)
    
    success('Carte d\'étudiant téléchargée avec succès', {
      title: 'Téléchargement réussi',
      details: `Fichier: Carte_etudiant_${formData.studentId}.pdf`
    })
  }

  const generateEnrollmentCertificate = () => {
    const doc = new jsPDF()
    
    // Couleurs
    const primaryColor = [0, 102, 204] // Bleu IST
    const secondaryColor = [51, 51, 51] // Gris foncé
    const goldColor = [255, 215, 0] // Or pour le cadre
    
    // Bordure dorée
    doc.setDrawColor(...goldColor)
    doc.setLineWidth(2)
    doc.rect(10, 10, 190, 277)
    
    // En-tête avec logo et titre
    doc.setFillColor(...primaryColor)
    doc.rect(15, 15, 180, 25, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('INSTITUT SUPÉRIEUR DE TECHNOLOGIE', 105, 25, { align: 'center' })
    
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Mamou, Guinée', 105, 32, { align: 'center' })
    
    // Titre principal
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text('CERTIFICAT D\'INSCRIPTION', 105, 55, { align: 'center' })
    
    // Sceau/Logo placeholder
    doc.setFillColor(...goldColor)
    doc.circle(105, 75, 15, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('IST', 105, 78, { align: 'center' })
    
    // Texte principal
    let yPos = 110
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    doc.text('Je soussigné, Directeur de l\'Institut Supérieur de Technologie,', 105, yPos, { align: 'center' })
    yPos += 8
    doc.text('certifie que:', 105, yPos, { align: 'center' })
    
    yPos += 20
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text(formData.name, 105, yPos, { align: 'center' })
    
    yPos += 15
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.text(`Né(e) le: ${formData.birthDate}`, 105, yPos, { align: 'center' })
    yPos += 8
    doc.text(`Nationalité: ${formData.nationality}`, 105, yPos, { align: 'center' })
    yPos += 8
    doc.text(`ID Étudiant: ${formData.studentId}`, 105, yPos, { align: 'center' })
    
    yPos += 20
    doc.setFontSize(12)
    doc.text('est régulièrement inscrit(e) à l\'Institut Supérieur de Technologie', 105, yPos, { align: 'center' })
    yPos += 8
    doc.text(`pour l'année académique 2024-2025 dans le programme de ${formData.program},`, 105, yPos, { align: 'center' })
    yPos += 8
    doc.text(`${formData.year}.`, 105, yPos, { align: 'center' })
    
    yPos += 20
    doc.setFontSize(11)
    doc.text(`Date d'inscription: ${new Date(formData.enrollmentDate).toLocaleDateString('fr-FR')}`, 105, yPos, { align: 'center' })
    yPos += 8
    doc.text(`Date de fin prévue: ${new Date(formData.expectedGraduation).toLocaleDateString('fr-FR')}`, 105, yPos, { align: 'center' })
    
    yPos += 25
    doc.setFontSize(10)
    doc.setFont('helvetica', 'italic')
    doc.text('Ce certificat est délivré à la demande de l\'intéressé(e)', 105, yPos, { align: 'center' })
    yPos += 6
    doc.text('pour servir et valoir ce que de droit.', 105, yPos, { align: 'center' })
    
    // Date et lieu
    yPos += 30
    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.text(`Mamou, le ${new Date().toLocaleDateString('fr-FR')}`, 105, yPos, { align: 'center' })
    
    // Signature
    yPos += 40
    doc.setFontSize(10)
    doc.text('Signature du Directeur', 105, yPos, { align: 'center' })
    
    yPos += 5
    doc.line(80, yPos, 130, yPos)
    
    yPos += 10
    doc.setFontSize(9)
    doc.text('Directeur de l\'IST', 105, yPos, { align: 'center' })
    
    // Télécharger le PDF
    doc.save(`Certificat_inscription_${formData.studentId}.pdf`)
    
    success('Certificat d\'inscription téléchargé avec succès', {
      title: 'Téléchargement réussi',
      details: `Fichier: Certificat_inscription_${formData.studentId}.pdf`
    })
  }

  const generateGradeReport = () => {
    const doc = new jsPDF()
    
    // Couleurs
    const primaryColor = [0, 102, 204] // Bleu IST
    const secondaryColor = [51, 51, 51] // Gris foncé
    const lightGray = [240, 240, 240]
    const greenColor = [34, 197, 94] // Vert pour les bonnes notes
    const redColor = [239, 68, 68] // Rouge pour les mauvaises notes
    
    // En-tête
    doc.setFillColor(...primaryColor)
    doc.rect(0, 0, 210, 25, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.text('INSTITUT SUPÉRIEUR DE TECHNOLOGIE', 105, 10, { align: 'center' })
    
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Mamou, Guinée', 105, 17, { align: 'center' })
    
    // Titre
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    doc.text('RELEVÉ DE NOTES', 105, 35, { align: 'center' })
    
    // Informations étudiant
    let yPos = 50
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('INFORMATIONS ÉTUDIANT', 105, yPos, { align: 'center' })
    
    yPos += 15
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text(`Étudiant: ${formData.name}`, 20, yPos)
    doc.text(`ID Étudiant: ${formData.studentId}`, 120, yPos)
    yPos += 8
    doc.text(`Programme: ${formData.program}`, 20, yPos)
    doc.text(`Année: ${formData.year}`, 120, yPos)
    
    // Tableau des notes
    yPos += 20
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('NOTES - ANNÉE ACADÉMIQUE 2024-2025', 105, yPos, { align: 'center' })
    
    // En-tête du tableau
    yPos += 15
    doc.setFillColor(...lightGray)
    doc.rect(20, yPos - 5, 170, 8, 'F')
    
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text('Matière', 25, yPos)
    doc.text('Note', 100, yPos)
    doc.text('Crédits', 130, yPos)
    doc.text('Statut', 160, yPos)
    
    // Données des notes
    const grades = [
      { subject: 'Algorithmes Avancés', grade: 16.5, credits: 4, status: 'Validé' },
      { subject: 'Base de Données', grade: 15.2, credits: 3, status: 'Validé' },
      { subject: 'Réseaux Informatiques', grade: 17.8, credits: 4, status: 'Validé' },
      { subject: 'Développement Web', grade: 14.9, credits: 3, status: 'Validé' },
      { subject: 'Gestion de Projet', grade: 16.1, credits: 2, status: 'Validé' },
      { subject: 'Mathématiques Appliquées', grade: 15.7, credits: 3, status: 'Validé' },
      { subject: 'Anglais Technique', grade: 13.8, credits: 2, status: 'Validé' },
      { subject: 'Projet de Fin d\'Année', grade: 18.2, credits: 6, status: 'Validé' }
    ]
    
    yPos += 8
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    
    grades.forEach((grade, index) => {
      if (yPos > 250) {
        doc.addPage()
        yPos = 20
      }
      
      // Couleur de fond alternée
      if (index % 2 === 0) {
        doc.setFillColor(250, 250, 250)
        doc.rect(20, yPos - 3, 170, 6, 'F')
      }
      
      doc.setTextColor(...secondaryColor)
      doc.text(grade.subject, 25, yPos)
      doc.text(`${grade.grade}/20`, 100, yPos)
      doc.text(grade.credits.toString(), 130, yPos)
      
      // Couleur du statut
      if (grade.status === 'Validé') {
        doc.setTextColor(...greenColor)
      } else {
        doc.setTextColor(...redColor)
      }
      doc.text(grade.status, 160, yPos)
      
      yPos += 6
    })
    
    // Résumé
    yPos += 10
    doc.setFillColor(...primaryColor)
    doc.rect(20, yPos - 5, 170, 20, 'F')
    
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('RÉSUMÉ ACADÉMIQUE', 105, yPos, { align: 'center' })
    
    yPos += 8
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('MOYENNE GÉNÉRALE: 15.9/20', 50, yPos)
    doc.text('CRÉDITS TOTAUX: 27', 130, yPos)
    yPos += 6
    doc.text('STATUT: Admis(e)', 50, yPos)
    
    // Signature
    yPos += 20
    doc.setTextColor(...secondaryColor)
    doc.setFontSize(9)
    doc.text('Ce relevé est délivré à la demande de l\'intéressé(e).', 105, yPos, { align: 'center' })
    
    yPos += 15
    doc.text(`Mamou, le ${new Date().toLocaleDateString('fr-FR')}`, 105, yPos, { align: 'center' })
    
    yPos += 20
    doc.setFontSize(10)
    doc.text('Signature du Directeur des Études', 105, yPos, { align: 'center' })
    doc.line(80, yPos + 5, 130, yPos + 5)
    
    // Télécharger le PDF
    doc.save(`Releve_notes_${formData.studentId}.pdf`)
    
    success('Relevé de notes téléchargé avec succès', {
      title: 'Téléchargement réussi',
      details: `Fichier: Releve_notes_${formData.studentId}.pdf`
    })
  }

  const academicInfo = [
    { label: 'Programme', value: formData.program, icon: GraduationCap },
    { label: 'Année', value: formData.year, icon: BookOpen },
    { label: "Date d'inscription", value: new Date(formData.enrollmentDate).toLocaleDateString('fr-FR'), icon: Calendar },
    { label: 'Diplôme prévu', value: new Date(formData.expectedGraduation).toLocaleDateString('fr-FR'), icon: Award },
  ]

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="h-20 w-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-white" />
              </div>
              <button className="absolute bottom-0 right-0 h-6 w-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Camera className="h-3 w-3 text-blue-600" />
              </button>
            </div>
            <div>
              <h1 className="text-2xl font-bold">{formData.name}</h1>
              <p className="text-blue-100">{formData.studentId} • {formData.program}</p>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors duration-200"
          >
            {isEditing ? (
              <>
                <X className="h-4 w-4 mr-2" />
                Annuler
              </>
            ) : (
              <>
                <Edit3 className="h-4 w-4 mr-2" />
                Modifier
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <User className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.name}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Mail className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.email}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Phone className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.phone}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
                {isEditing ? (
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{new Date(formData.birthDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.address}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nationalité</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleInputChange}
                    className="input-field"
                  />
                ) : (
                  <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{formData.nationality}</span>
                  </div>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={handleCancel}
                  className="btn-secondary"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Academic Information */}
        <div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations académiques</h3>
            <div className="space-y-4">
              {academicInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Icon className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{info.label}</div>
                      <div className="text-sm text-gray-600">{info.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiques rapides</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Moyenne générale</span>
                <span className="text-lg font-bold text-green-600">16.5/20</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Cours inscrits</span>
                <span className="text-lg font-bold text-blue-600">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Crédits obtenus</span>
                <span className="text-lg font-bold text-purple-600">120/180</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Taux de présence</span>
                <span className="text-lg font-bold text-yellow-600">87%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm font-medium text-gray-900">Carte d'étudiant</span>
            </div>
            <button 
              onClick={generateStudentCard}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
            >
              <Download className="h-4 w-4 mr-1" />
              Télécharger
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm font-medium text-gray-900">Certificat d'inscription</span>
            </div>
            <button 
              onClick={generateEnrollmentCertificate}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
            >
              <Download className="h-4 w-4 mr-1" />
              Télécharger
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="text-sm font-medium text-gray-900">Relevé de notes</span>
            </div>
            <button 
              onClick={generateGradeReport}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
            >
              <Download className="h-4 w-4 mr-1" />
              Télécharger
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentProfile

