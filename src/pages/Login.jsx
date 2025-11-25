import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { GraduationCap, Eye, EyeOff, AlertCircle } from 'lucide-react'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    console.log('Tentative de connexion avec:', { email, password })
    const result = await login(email, password)
    
    if (result.success) {
      // Rediriger selon le rôle de l'utilisateur
      const userData = result.user || JSON.parse(localStorage.getItem('demoUser'))
      
      if (userData) {
        switch(userData.role) {
          case 'student':
            navigate('/student')
            break
          case 'teacher':
            navigate('/teacher')
            break
          case 'admin':
            navigate('/admin')
            break
          default:
            navigate('/')
        }
      }
    } else {
      setError(result.error)
    }
    
    setLoading(false)
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Système de Gestion Universitaire
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Connectez-vous à votre compte
          </p>
        </div>

        {/* Login Form */}
        <div className="card p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                <span className="text-red-700 text-sm">{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="off"
                required
                value={email}
                onChange={(e) => {
                  console.log('Email saisi:', e.target.value)
                  setEmail(e.target.value)
                }}
                onFocus={(e) => {
                  console.log('Focus sur le champ email, valeur actuelle:', e.target.value)
                }}
                onBlur={(e) => {
                  console.log('Perte de focus sur le champ email, valeur finale:', e.target.value)
                }}
                className="input-field"
                placeholder="votre.email@university.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="off"
                  required
                  value={password}
                  onChange={(e) => {
                    console.log('Mot de passe saisi:', e.target.value)
                    setPassword(e.target.value)
                  }}
                  onFocus={(e) => {
                    console.log('Focus sur le champ mot de passe, valeur actuelle:', e.target.value)
                  }}
                  onBlur={(e) => {
                    console.log('Perte de focus sur le champ mot de passe, valeur finale:', e.target.value)
                  }}
                  className="input-field pr-10"
                  placeholder="Votre mot de passe"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            © 2024 Université. Tous droits réservés.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

