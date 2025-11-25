import { useState, useEffect } from 'react'
import { RefreshCw, CheckCircle, XCircle } from 'lucide-react'

function Captcha({ onVerify, onError }) {
  const [captchaText, setCaptchaText] = useState('')
  const [userInput, setUserInput] = useState('')
  const [isVerified, setIsVerified] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [showError, setShowError] = useState(false)

  // Générer un texte CAPTCHA aléatoire
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setCaptchaText(result)
    setUserInput('')
    setIsVerified(false)
    setShowError(false)
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  const handleInputChange = (e) => {
    const value = e.target.value
    setUserInput(value)
    setShowError(false)
    
    if (value.toLowerCase() === captchaText.toLowerCase()) {
      setIsVerified(true)
      onVerify && onVerify(true)
    } else {
      setIsVerified(false)
      onVerify && onVerify(false)
    }
  }

  const handleRefresh = () => {
    generateCaptcha()
    setAttempts(prev => prev + 1)
    onVerify && onVerify(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (userInput.toLowerCase() === captchaText.toLowerCase()) {
      setIsVerified(true)
      setShowError(false)
      onVerify && onVerify(true)
    } else {
      setShowError(true)
      setIsVerified(false)
      onVerify && onVerify(false)
      onError && onError('Code de vérification incorrect')
    }
  }

  // Générer un SVG pour le texte CAPTCHA avec des déformations
  const generateCaptchaSVG = () => {
    const width = 200
    const height = 60
    const fontSize = 24
    const letterSpacing = 30
    
    return (
      <svg width={width} height={height} className="border border-gray-300 rounded">
        <defs>
          <filter id="noise">
            <feTurbulence baseFrequency="0.9" numOctaves="4" result="noise" seed="2"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2"/>
          </filter>
        </defs>
        
        {/* Fond avec bruit */}
        <rect width={width} height={height} fill="#f8f9fa"/>
        
        {/* Lignes de fond */}
        {[...Array(5)].map((_, i) => (
          <line
            key={i}
            x1={0}
            y1={Math.random() * height}
            x2={width}
            y2={Math.random() * height}
            stroke="#e9ecef"
            strokeWidth="1"
            opacity="0.5"
          />
        ))}
        
        {/* Texte CAPTCHA avec déformations */}
        {captchaText.split('').map((char, index) => (
          <text
            key={index}
            x={20 + index * letterSpacing}
            y={height / 2 + 8}
            fontSize={fontSize}
            fontFamily="Arial, sans-serif"
            fontWeight="bold"
            fill="#495057"
            transform={`rotate(${(Math.random() - 0.5) * 20} ${20 + index * letterSpacing} ${height / 2 + 8})`}
            filter="url(#noise)"
          >
            {char}
          </text>
        ))}
        
        {/* Points de bruit */}
        {[...Array(20)].map((_, i) => (
          <circle
            key={i}
            cx={Math.random() * width}
            cy={Math.random() * height}
            r="1"
            fill="#6c757d"
            opacity="0.3"
          />
        ))}
      </svg>
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Vérification de sécurité *
        </label>
        <p className="text-xs text-gray-600 mb-3">
          Veuillez saisir le code affiché ci-dessous pour confirmer que vous n'êtes pas un robot.
        </p>
        
        {/* Affichage du CAPTCHA */}
        <div className="flex items-center space-x-4 mb-3">
          <div className="flex-shrink-0">
            {generateCaptchaSVG()}
          </div>
          <button
            type="button"
            onClick={handleRefresh}
            className="p-2 text-gray-500 hover:text-gray-700 transition"
            title="Actualiser le code"
          >
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
        
        {/* Champ de saisie */}
        <div className="flex items-center space-x-3">
          <input
            type="text"
            value={userInput}
            onChange={handleInputChange}
            placeholder="Saisissez le code ci-dessus"
            className={`flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
              showError ? 'border-red-300' : isVerified ? 'border-green-300' : 'border-gray-300'
            }`}
            required
          />
          {isVerified && (
            <CheckCircle className="h-5 w-5 text-green-600" />
          )}
          {showError && (
            <XCircle className="h-5 w-5 text-red-600" />
          )}
        </div>
        
        {/* Messages d'erreur */}
        {showError && (
          <p className="text-sm text-red-600 mt-2">
            Code de vérification incorrect. Veuillez réessayer.
          </p>
        )}
        
        {isVerified && (
          <p className="text-sm text-green-600 mt-2">
            ✓ Vérification réussie
          </p>
        )}
        
        {/* Compteur de tentatives */}
        {attempts > 0 && (
          <p className="text-xs text-gray-500 mt-2">
            Tentatives: {attempts}
          </p>
        )}
      </div>
    </div>
  )
}

export default Captcha

