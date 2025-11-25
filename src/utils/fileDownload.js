/**
 * Utilitaires pour le téléchargement de fichiers
 */

/**
 * Télécharge un fichier à partir de données base64
 * @param {string} base64Data - Les données base64 du fichier
 * @param {string} filename - Le nom du fichier
 * @param {string} mimeType - Le type MIME du fichier
 */
export const downloadBase64File = (base64Data, filename, mimeType) => {
  try {
    // Créer un lien de téléchargement
    const link = document.createElement('a')
    link.href = base64Data
    link.download = filename
    link.style.display = 'none'
    
    // Ajouter au DOM, cliquer et supprimer
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } catch (error) {
    console.error('Erreur lors du téléchargement:', error)
    throw new Error('Impossible de télécharger le fichier')
  }
}

/**
 * Télécharge un document d'inscription
 * @param {Object} documentData - Les données du document
 * @param {string} documentType - Le type de document (pour le nom de fichier)
 */
export const downloadRegistrationDocument = (documentData, documentType) => {
  if (!documentData || !documentData.data) {
    throw new Error('Document non disponible')
  }

  const { name, data, type } = documentData
  
  // Générer un nom de fichier avec préfixe
  const typePrefixes = {
    'identityPhoto': 'Photo_Identite_',
    'identityDocument': 'Piece_Identite_',
    'lastDiploma': 'Diplome_',
    'scholarshipDocument': 'Document_Bourse_',
    'paymentReceipt': 'Quittance_Paiement_'
  }
  
  const prefix = typePrefixes[documentType] || 'Document_'
  const timestamp = new Date().toISOString().split('T')[0]
  const filename = `${prefix}${timestamp}_${name}`
  
  downloadBase64File(data, filename, type)
}

/**
 * Télécharge tous les documents d'une inscription
 * @param {Object} registrationData - Les données d'inscription complètes
 */
export const downloadAllDocuments = (registrationData) => {
  const documents = registrationData.documents || {}
  const downloadedFiles = []
  
  Object.entries(documents).forEach(([type, documentData]) => {
    if (documentData && documentData.data) {
      try {
        downloadRegistrationDocument(documentData, type)
        downloadedFiles.push(documentData.name)
      } catch (error) {
        console.error(`Erreur lors du téléchargement de ${type}:`, error)
      }
    }
  })
  
  return downloadedFiles
}

/**
 * Crée un ZIP virtuel avec tous les documents (simulation)
 * @param {Object} registrationData - Les données d'inscription
 */
export const downloadDocumentsAsZip = (registrationData) => {
  // Pour une vraie implémentation ZIP, il faudrait utiliser une librairie comme JSZip
  // Ici on simule en téléchargeant les fichiers un par un avec un délai
  const documents = registrationData.documents || {}
  const documentEntries = Object.entries(documents).filter(([_, data]) => data && data.data)
  
  if (documentEntries.length === 0) {
    throw new Error('Aucun document à télécharger')
  }
  
  // Télécharger chaque document avec un petit délai
  documentEntries.forEach(([type, documentData], index) => {
    setTimeout(() => {
      try {
        downloadRegistrationDocument(documentData, type)
      } catch (error) {
        console.error(`Erreur lors du téléchargement de ${type}:`, error)
      }
    }, index * 500) // Délai de 500ms entre chaque téléchargement
  })
  
  return documentEntries.length
}

/**
 * Obtient l'icône appropriée pour un type de document
 * @param {string} documentType - Le type de document
 */
export const getDocumentIcon = (documentType) => {
  const icons = {
    'identityPhoto': '📷',
    'identityDocument': '🆔',
    'lastDiploma': '🎓',
    'scholarshipDocument': '📄',
    'paymentReceipt': '🧾'
  }
  return icons[documentType] || '📄'
}

/**
 * Obtient le nom d'affichage pour un type de document
 * @param {string} documentType - Le type de document
 */
export const getDocumentDisplayName = (documentType) => {
  const names = {
    'identityPhoto': 'Photo d\'identité',
    'identityDocument': 'Pièce d\'identité',
    'lastDiploma': 'Dernier diplôme',
    'scholarshipDocument': 'Document de bourse',
    'paymentReceipt': 'Quittance de paiement'
  }
  return names[documentType] || 'Document'
}

/**
 * Vérifie si un document est disponible
 * @param {Object} documentData - Les données du document
 */
export const isDocumentAvailable = (documentData) => {
  return documentData && documentData.name && documentData.data
}

/**
 * Obtient la taille formatée d'un fichier
 * @param {number} sizeInBytes - Taille en octets
 */
export const formatFileSize = (sizeInBytes) => {
  if (!sizeInBytes) return 'Taille inconnue'
  
  const units = ['B', 'KB', 'MB', 'GB']
  let size = sizeInBytes
  let unitIndex = 0
  
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }
  
  return `${size.toFixed(1)} ${units[unitIndex]}`
}
