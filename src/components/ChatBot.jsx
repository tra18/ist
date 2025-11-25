import { useState, useEffect, useRef } from 'react'
import { MessageCircle, X, Send, Bot, User } from 'lucide-react'

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Base de connaissances
  const knowledgeBase = {
    salutations: {
      keywords: ['bonjour', 'salut', 'hey', 'hi', 'hello', 'bonsoir'],
      response: "Bonjour ! 👋 Je suis l'assistant virtuel de l'IST-Mamou. Comment puis-je vous aider aujourd'hui ?"
    },
    inscription: {
      keywords: ['inscription', 'inscrire', 's\'inscrire', 'comment s\'inscrire', 'inscription en ligne'],
      response: "Pour vous inscrire à l'IST-Mamou :\n\n1️⃣ Cliquez sur 'S'inscrire' dans le menu\n2️⃣ Choisissez votre type (Boursier de l'État ou Titre Privé)\n3️⃣ Remplissez le formulaire en 3 étapes\n4️⃣ Joignez vos documents (bourse ou quittance de paiement)\n\nBesoin d'aide pour un cas spécifique ? 📝"
    },
    frais: {
      keywords: ['frais', 'coût', 'prix', 'payer', 'paiement', 'combien', 'tarif'],
      response: "💰 FRAIS DE SCOLARITÉ 2025 (en GNF) :\n\n📌 Frais d'inscription : 500,000 GNF\n📌 Frais annuels : 3,000,000 - 5,000,000 GNF (selon département)\n\n✅ Paiement possible en 2 ou 3 tranches\n✅ Boursiers d'État : Frais pris en charge"
    },
    departements: {
      keywords: ['département', 'departement', 'filière', 'filiere', 'formation', 'programme'],
      response: "🎓 NOS 6 DÉPARTEMENTS :\n\n1. Génie Informatique 💻\n2. Instrumentation et Mesures Physiques 📐\n3. Technique de Laboratoires Bio/Chimie 🧪\n4. Technologie des Équipements Biomédicaux ⚕️\n5. Énergétique ⚡\n6. Conception et Fabrication Mécanique 🔧\n\nQuel département vous intéresse ? 🤔"
    },
    boursier: {
      keywords: ['bourse', 'boursier', 'état', 'etat', 'gratuit'],
      response: "🎓 INSCRIPTION BOURSIER D'ÉTAT :\n\n✅ Documents requis :\n• Numéro de bourse officiel\n• Document de bourse du Ministère (PDF/JPG)\n\n✅ Avantages :\n• Frais de scolarité pris en charge\n• Accès à tous les services\n\nVous avez votre numéro de bourse ? 📄"
    },
    prive: {
      keywords: ['privé', 'prive', 'titre privé', 'auto-finance'],
      response: "💼 INSCRIPTION À TITRE PRIVÉ :\n\n✅ Documents requis :\n• Quittance de paiement des frais d'inscription\n• Montant : 500,000 GNF minimum\n\n✅ Modalités :\n• Paiement en 2-3 tranches\n• Accès à tous les programmes\n\nBesoin d'informations sur le paiement ? 💰"
    },
    diplome: {
      keywords: ['diplôme', 'diplome', 'vérifier', 'verifier', 'authentique', 'authenticité'],
      response: "🛡️ VÉRIFICATION DE DIPLÔME :\n\nVous pouvez vérifier l'authenticité d'un diplôme IST-Mamou en ligne !\n\n📍 Page : Vérifier un Diplôme\n🔢 Il vous faut : Le numéro de diplôme (ex: IST2024001)\n⚡ Résultat : Instantané\n\nVoulez-vous vérifier un diplôme maintenant ? 🔍"
    },
    contact: {
      keywords: ['contact', 'téléphone', 'telephone', 'email', 'joindre', 'appeler'],
      response: "📞 CONTACTEZ-NOUS :\n\n📱 Téléphone : +224 627 99 72 35\n📧 Email : contact@ist-mamou.edu.gn\n📍 Adresse : Télico, Mamou, Guinée\n\n🕒 Horaires : Lun-Ven, 8h00-17h00\n\nComment puis-je vous aider ? 😊"
    },
    horaires: {
      keywords: ['horaire', 'heure', 'ouvert', 'ouvrir', 'ferme', 'quand'],
      response: "🕒 HORAIRES D'OUVERTURE :\n\n📅 Lundi - Vendredi : 8h00 - 17h00\n📅 Samedi : 8h00 - 12h00\n📅 Dimanche : Fermé\n\n📍 Administration, Scolarité, Bibliothèque\n\nAutre question ? 🤔"
    },
    actualites: {
      keywords: ['actualité', 'actualite', 'événement', 'evenement', 'activité', 'activite', 'nouveau'],
      response: "📰 ACTUALITÉS ET ÉVÉNEMENTS :\n\n🏫 Journée Portes Ouvertes - 15 Mars 2025\n💻 Hackathon IST (Prix 5M GNF) - 20-22 Avril 2025\n🎓 Remise des Diplômes - 10 Juillet 2025\n\n➡️ Consultez toutes nos actualités dans le menu !\n\nQue voulez-vous savoir ? 🎯"
    },
    aide: {
      keywords: ['aide', 'help', 'aidez-moi', 'comment', 'que faire', 'perdu'],
      response: "🆘 COMMENT PUIS-JE VOUS AIDER ?\n\nJe peux répondre à vos questions sur :\n\n✅ Inscriptions (Boursier/Privé)\n✅ Frais de scolarité\n✅ Départements et programmes\n✅ Vérification de diplômes\n✅ Contact et horaires\n✅ Actualités et événements\n\nPosez-moi votre question ! 💬"
    }
  }

  const getResponse = (userMessage) => {
    const messageLower = userMessage.toLowerCase()
    
    // Chercher dans la base de connaissances
    for (const [key, data] of Object.entries(knowledgeBase)) {
      if (data.keywords.some(keyword => messageLower.includes(keyword))) {
        return data.response
      }
    }
    
    // Réponse par défaut
    return "🤔 Je n'ai pas bien compris votre question.\n\nJe peux vous aider avec :\n• Les inscriptions\n• Les frais\n• Les départements\n• La vérification de diplômes\n• Les contacts\n\nOu tapez 'aide' pour voir toutes les options ! 💡"
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    
    if (!inputMessage.trim()) return

    // Ajouter message utilisateur
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }
    
    setMessages([...messages, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simuler un délai de réflexion
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleQuickAction = (action) => {
    const actions = {
      inscription: "Comment s'inscrire ?",
      frais: "Quels sont les frais ?",
      departements: "Quels sont les départements ?",
      contact: "Comment vous contacter ?"
    }
    
    setInputMessage(actions[action])
  }

  // Message de bienvenue au premier clic
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setMessages([{
          id: 1,
          text: "👋 Bienvenue à l'IST-Mamou !\n\nJe suis votre assistant virtuel. Comment puis-je vous aider aujourd'hui ?\n\nVous pouvez me poser des questions sur les inscriptions, les frais, les départements, etc. 😊",
          sender: 'bot',
          timestamp: new Date()
        }])
      }, 500)
    }
  }, [isOpen])

  // Afficher l'infobulle après 3 secondes
  useEffect(() => {
    const tooltipTimer = setTimeout(() => {
      if (!isOpen) {
        setShowTooltip(true)
        
        // Masquer l'infobulle après 10 secondes
        setTimeout(() => {
          setShowTooltip(false)
        }, 10000)
      }
    }, 3000)

    return () => clearTimeout(tooltipTimer)
  }, [isOpen])

  const handleOpenChat = () => {
    setIsOpen(true)
    setShowTooltip(false)
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50">
          {/* Infobulle animée */}
          {showTooltip && (
            <div className="absolute bottom-20 right-0 mb-2 animate-bounce-slow">
              <div className="bg-white rounded-xl shadow-2xl p-4 max-w-xs border-2 border-primary-600 relative">
                <button
                  onClick={() => setShowTooltip(false)}
                  className="absolute -top-2 -right-2 bg-gray-200 hover:bg-gray-300 rounded-full p-1 transition"
                >
                  <X className="h-3 w-3 text-gray-600" />
                </button>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <Bot className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">
                      Besoin d'aide ? 👋
                    </p>
                    <p className="text-xs text-gray-600 mb-2">
                      Je peux vous aider avec vos inscriptions, les frais, les départements et plus encore !
                    </p>
                    <button
                      onClick={handleOpenChat}
                      className="text-xs font-medium text-primary-600 hover:text-primary-700"
                    >
                      Cliquez pour discuter →
                    </button>
                  </div>
                </div>
                {/* Flèche pointant vers le bouton */}
                <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r-2 border-b-2 border-primary-600 transform rotate-45"></div>
              </div>
            </div>
          )}

          {/* Bouton principal */}
          <button
            onClick={handleOpenChat}
            className="bg-primary-600 hover:bg-primary-700 text-white rounded-full p-4 shadow-2xl transition-all hover:scale-110 animate-bounce relative"
            aria-label="Ouvrir le chat"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
              !
            </span>
            {/* Cercle pulsant autour du bouton */}
            <span className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-75"></span>
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-full sm:w-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col max-h-[600px] border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                <Bot className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-bold">Assistant IST-Mamou</h3>
                <p className="text-xs text-primary-100">En ligne • Répond instantanément</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'user' 
                      ? 'bg-primary-600 ml-2' 
                      : 'bg-gray-300 mr-2'
                  }`}>
                    {message.sender === 'user' ? (
                      <User className="h-4 w-4 text-white" />
                    ) : (
                      <Bot className="h-4 w-4 text-gray-700" />
                    )}
                  </div>
                  <div
                    className={`px-4 py-2 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-800 border border-gray-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-300 mr-2">
                    <Bot className="h-4 w-4 text-gray-700" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-white border border-gray-200">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="px-4 py-2 border-t border-gray-200 bg-white">
              <p className="text-xs text-gray-600 mb-2">Questions fréquentes :</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleQuickAction('inscription')}
                  className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full hover:bg-blue-100 transition"
                >
                  S'inscrire
                </button>
                <button
                  onClick={() => handleQuickAction('frais')}
                  className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full hover:bg-green-100 transition"
                >
                  Frais
                </button>
                <button
                  onClick={() => handleQuickAction('departements')}
                  className="px-3 py-1 bg-purple-50 text-purple-700 text-xs rounded-full hover:bg-purple-100 transition"
                >
                  Départements
                </button>
                <button
                  onClick={() => handleQuickAction('contact')}
                  className="px-3 py-1 bg-orange-50 text-orange-700 text-xs rounded-full hover:bg-orange-100 transition"
                >
                  Contact
                </button>
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Posez votre question..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className={`p-2 rounded-full transition ${
                  inputMessage.trim()
                    ? 'bg-primary-600 hover:bg-primary-700 text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

export default ChatBot

