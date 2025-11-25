import { MapPin, Car, Clock, Navigation, Phone, Mail, Globe, Building2, Users, Award } from 'lucide-react'
import PublicHeader from '../components/PublicHeader'
import ChatBot from '../components/ChatBot'

function LocationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PublicHeader currentPage="location" />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Notre Emplacement
          </h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Un campus facilement accessible au cœur de Mamou, offrant un environnement d'études optimal 
            avec toutes les commodités nécessaires pour votre réussite académique.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Informations de localisation */}
          <div className="space-y-8">
            {/* Adresse principale */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Adresse complète
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <p className="font-medium text-lg">Institut Supérieur de Technologie</p>
                    <p>Mamou - Telico</p>
                    <p>Mamou, Guinée</p>
                    <p className="text-sm text-gray-500 mt-3">
                      <strong>Coordonnées GPS :</strong> 10.3764° N, 12.0916° W
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Informations d'accès */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Parking */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Car className="h-5 w-5 text-green-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Parking</h4>
                </div>
                <p className="text-gray-600 mb-2">
                  Parking gratuit pour étudiants
                </p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• 150 places disponibles</li>
                  <li>• Surveillance 24h/24</li>
                  <li>• Accès handicapés</li>
                </ul>
              </div>

              {/* Distance */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Navigation className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Accès</h4>
                </div>
                <p className="text-gray-600 mb-2">
                  À 15 min du centre-ville
                </p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>• Route goudronnée</li>
                  <li>• Transport en commun</li>
                  <li>• Accessible à pied</li>
                </ul>
              </div>
            </div>

            {/* Horaires d'ouverture */}
            <div className="bg-primary-50 rounded-xl p-6 border border-primary-200">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary-600" />
                </div>
                <h4 className="text-lg font-semibold text-primary-900">
                  Horaires d'ouverture
                </h4>
              </div>
              <div className="space-y-2 text-primary-800">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span className="font-medium">7h30 - 18h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span className="font-medium">8h00 - 12h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span className="font-medium">Fermé</span>
                </div>
                <div className="mt-3 pt-3 border-t border-primary-200">
                  <p className="text-sm text-primary-700">
                    <strong>Période d'examens :</strong> Ouverture étendue jusqu'à 20h00
                  </p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Contact et informations
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary-600" />
                  <div>
                    <p className="font-medium text-gray-900">Téléphone</p>
                    <a href="tel:+224627997235" className="text-primary-600 hover:underline">
                      +224 627 99 72 35
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary-600" />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <a href="mailto:contact@ist-mamou.edu.gn" className="text-primary-600 hover:underline">
                      contact@ist-mamou.edu.gn
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Globe className="h-5 w-5 text-primary-600" />
                  <div>
                    <p className="font-medium text-gray-900">Site web</p>
                    <a href="https://ist-mamou.edu.gn" className="text-primary-600 hover:underline">
                      www.ist-mamou.edu.gn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Carte et informations visuelles */}
          <div className="space-y-6">
            {/* Carte simplifiée */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-80 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-20 w-20 text-primary-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-primary-900 mb-2">
                    Institut Supérieur de Technologie
                  </h3>
                  <p className="text-primary-700 mb-4">
                    Mamou - Telico, Guinée
                  </p>
                  <div className="bg-white bg-opacity-50 rounded-lg p-4">
                    <p className="text-sm text-primary-800">
                      <strong>Zone :</strong> Telico<br />
                      <strong>Ville :</strong> Mamou<br />
                      <strong>Région :</strong> Mamou<br />
                      <strong>Pays :</strong> Guinée
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-600 text-center">
                  Carte interactive disponible prochainement
                </p>
              </div>
            </div>

            {/* Points d'intérêt à proximité */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                À proximité
              </h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Building2 className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Centre-ville de Mamou</p>
                    <p className="text-sm text-gray-600">15 minutes en voiture</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Users className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Marché central</p>
                    <p className="text-sm text-gray-600">20 minutes en voiture</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Navigation className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Gare routière</p>
                    <p className="text-sm text-gray-600">25 minutes en voiture</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <Award className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Hôpital régional</p>
                    <p className="text-sm text-gray-600">10 minutes en voiture</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Transport */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Comment nous rejoindre
              </h4>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h5 className="font-medium text-gray-900">Transport en commun</h5>
                  <p className="text-sm text-gray-600">Lignes de bus desservant Telico depuis le centre-ville</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h5 className="font-medium text-gray-900">Véhicule personnel</h5>
                  <p className="text-sm text-gray-600">Parking gratuit disponible sur le campus</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h5 className="font-medium text-gray-900">À pied</h5>
                  <p className="text-sm text-gray-600">Accessible depuis les quartiers résidentiels de Telico</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section statistiques du campus */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Notre Campus en chiffres
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-primary-600" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">6</h4>
              <p className="text-gray-600">Départements</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">2,000+</h4>
              <p className="text-gray-600">Étudiants</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">24</h4>
              <p className="text-gray-600">Programmes</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">5</h4>
              <p className="text-gray-600">Hectares</p>
            </div>
          </div>
        </div>
      </div>

      {/* ChatBot Assistant */}
      <ChatBot />
    </div>
  )
}

export default LocationPage

