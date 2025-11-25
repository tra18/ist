import { MapPin, Car, Clock, Navigation } from 'lucide-react'

function LocationSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Notre Emplacement
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un campus facilement accessible au cœur de Mamou, offrant un environnement d'études optimal 
            avec toutes les commodités nécessaires pour votre réussite académique.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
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
                    Adresse
                  </h3>
                  <div className="space-y-2 text-gray-600">
                    <p className="font-medium text-lg">Institut Supérieur de Technologie</p>
                    <p>Mamou - Telico</p>
                    <p>Mamou, Guinée</p>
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
                <p className="text-gray-600">
                  Parking gratuit pour étudiants
                </p>
              </div>

              {/* Distance */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Navigation className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Accès</h4>
                </div>
                <p className="text-gray-600">
                  À 15 min du centre-ville
                </p>
              </div>
            </div>

            {/* Informations supplémentaires */}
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
              </div>
            </div>
          </div>

          {/* Carte et informations visuelles */}
          <div className="space-y-6">
            {/* Carte simplifiée */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-primary-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    Institut Supérieur de Technologie
                  </h3>
                  <p className="text-primary-700">
                    Mamou - Telico, Guinée
                  </p>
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
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-600">Centre-ville de Mamou (15 min)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-600">Marché central (20 min)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-600">Gare routière (25 min)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-600">Hôpital régional (10 min)</span>
                </div>
              </div>
            </div>

            {/* Contact rapide */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white">
              <h4 className="text-lg font-semibold mb-3">
                Besoin d'aide pour nous trouver ?
              </h4>
              <p className="text-primary-100 mb-4">
                Notre équipe est là pour vous guider
              </p>
              <div className="space-y-2 text-sm">
                <p><strong>Téléphone :</strong> +224 627 99 72 35</p>
                <p><strong>Email :</strong> contact@ist-mamou.edu.gn</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section transport */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Comment nous rejoindre
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Transport en commun */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Navigation className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Transport en commun
              </h4>
              <p className="text-gray-600">
                Lignes de bus desservant Telico depuis le centre-ville de Mamou
              </p>
            </div>

            {/* Véhicule personnel */}
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Véhicule personnel
              </h4>
              <p className="text-gray-600">
                Parking gratuit disponible sur le campus pour tous les étudiants
              </p>
            </div>

            {/* À pied */}
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                À pied
              </h4>
              <p className="text-gray-600">
                Accessible à pied depuis les quartiers résidentiels de Telico
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationSection

