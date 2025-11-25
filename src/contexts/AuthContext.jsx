import { createContext, useContext, useState, useEffect } from 'react'

// MODE DÉMO - Firebase désactivé
// Pour activer Firebase, décommentez les lignes ci-dessous et configurez vos clés
/*
import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, doc, getDoc } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
*/

const DEMO_MODE = true // Mettez à false pour utiliser Firebase
const AuthContext = createContext({})

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Données utilisateur de démonstration (pour le développement)
  const demoUsers = {
    'student@university.com': {
      uid: 'student-1',
      email: 'student@university.com',
      role: 'student',
      name: 'Marie Dupont',
      studentId: 'STU2024001',
      program: 'Informatique',
      year: '3ème année'
    },
    'teacher@university.com': {
      uid: 'teacher-1',
      email: 'teacher@university.com',
      role: 'teacher',
      name: 'Prof. Jean Martin',
      employeeId: 'EMP2024001',
      department: 'Informatique',
      title: 'Professeur Associé'
    },
    'admin@university.com': {
      uid: 'admin-1',
      email: 'admin@university.com',
      role: 'admin',
      name: 'Admin Système',
      employeeId: 'ADM2024001',
      department: 'Administration'
    },
    // Comptes correspondant aux inscriptions mock
    'aminata.diallo@email.com': {
      uid: 'student-aminata',
      email: 'aminata.diallo@email.com',
      role: 'student',
      name: 'Aminata Diallo',
      studentId: 'REG-1704067200000',
      program: 'Génie Logiciel',
      year: '1ère année',
      faculty: 'informatique',
      studentType: 'boursier',
      phone: '+224 612 345 678',
      address: 'Quartier Télico',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '2000-05-15',
      status: 'active'
    },
    'mohamed.camara@email.com': {
      uid: 'student-mohamed',
      email: 'mohamed.camara@email.com',
      role: 'student',
      name: 'Mohamed Camara',
      studentId: 'REG-1704067200001',
      program: 'Instrumentation Industrielle',
      year: '2ème année',
      faculty: 'instrumentation',
      studentType: 'prive',
      phone: '+224 623 456 789',
      address: 'Quartier Centre',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '1999-08-22',
      status: 'active'
    },
    'fatoumata.bah@email.com': {
      uid: 'student-fatoumata',
      email: 'fatoumata.bah@email.com',
      role: 'student',
      name: 'Fatoumata Bah',
      studentId: 'REG-1704067200002',
      program: 'Analyses Biologiques',
      year: '3ème année',
      faculty: 'biochimie',
      studentType: 'boursier',
      phone: '+224 634 567 890',
      address: 'Quartier Nord',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '2001-03-10',
      status: 'blocked'
    },
    // Compte de test mentionné par l'utilisateur
    'mouloukou@yahoo.fr': {
      uid: 'student-mouloukou',
      email: 'mouloukou@yahoo.fr',
      role: 'student',
      name: 'Mouloukou',
      studentId: 'STU2024002',
      program: 'Informatique',
      year: '2ème année',
      faculty: 'informatique',
      studentType: 'prive',
      phone: '+224 600 000 000',
      address: 'Mamou',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '2000-01-01',
      status: 'active'
    },
    // Nouveaux comptes correspondant aux inscriptions
    'ibrahima.sow@email.com': {
      uid: 'student-ibrahima',
      email: 'ibrahima.sow@email.com',
      role: 'student',
      name: 'Ibrahima Sow',
      studentId: 'REG-1704067200003',
      program: 'Réseaux et Télécommunications',
      year: '1ère année',
      faculty: 'informatique',
      studentType: 'prive',
      phone: '+224 645 678 901',
      address: 'Quartier Sud',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '2002-07-18',
      status: 'active'
    },
    'mariama.keita@email.com': {
      uid: 'student-mariama',
      email: 'mariama.keita@email.com',
      role: 'student',
      name: 'Mariama Keita',
      studentId: 'REG-1704067200004',
      program: 'Biologie Moléculaire',
      year: '2ème année',
      faculty: 'biochimie',
      studentType: 'boursier',
      phone: '+224 656 789 012',
      address: 'Quartier Est',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '2001-12-05',
      status: 'active'
    },
    'ousmane.diallo@email.com': {
      uid: 'student-ousmane',
      email: 'ousmane.diallo@email.com',
      role: 'student',
      name: 'Ousmane Diallo',
      studentId: 'REG-1704067200005',
      program: 'Automatisme Industriel',
      year: '3ème année',
      faculty: 'instrumentation',
      studentType: 'prive',
      phone: '+224 667 890 123',
      address: 'Quartier Ouest',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '2000-09-12',
      status: 'active'
    },
    'aissatou.barry@email.com': {
      uid: 'student-aissatou',
      email: 'aissatou.barry@email.com',
      role: 'student',
      name: 'Aissatou Barry',
      studentId: 'REG-1704067200006',
      program: 'Développement d\'Applications',
      year: '1ère année',
      faculty: 'informatique',
      studentType: 'boursier',
      phone: '+224 678 901 234',
      address: 'Quartier Central',
      city: 'Mamou',
      country: 'Guinée',
      dateOfBirth: '2002-04-25',
      status: 'active'
    }
  }

  useEffect(() => {
    if (DEMO_MODE) {
      // Mode démo : pas d'authentification Firebase
      // Vérifier si un utilisateur est stocké en localStorage
      const storedUser = localStorage.getItem('demoUser')
      if (storedUser) {
        setUser(JSON.parse(storedUser))
      }
      setLoading(false)
    } else {
      // Mode Firebase (si configuré)
      /*
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          const userData = demoUsers[firebaseUser.email] || {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            role: 'student',
            name: firebaseUser.displayName || 'Utilisateur'
          }
          setUser(userData)
        } else {
          setUser(null)
        }
        setLoading(false)
      })
      return unsubscribe
      */
    }
  }, [])

  async function login(email, password) {
    try {
      if (DEMO_MODE) {
        // Mode démo : vérifier d'abord les comptes de démonstration
        if (demoUsers[email] && password === 'demo123') {
          const userData = demoUsers[email]
          setUser(userData)
          localStorage.setItem('demoUser', JSON.stringify(userData))
          return { success: true, user: userData }
        }
        
        // Ensuite vérifier les utilisateurs dans localStorage (comptes créés)
        try {
          const storedUsers = JSON.parse(localStorage.getItem('users') || '[]')
          console.log('Utilisateurs stockés dans localStorage:', storedUsers)
          console.log('Recherche de:', { email, password })
          console.log('Type de données recherchées:', { 
            emailType: typeof email, 
            passwordType: typeof password,
            emailValue: JSON.stringify(email),
            passwordValue: JSON.stringify(password)
          })
          
          const foundUser = storedUsers.find(user => {
            const emailMatch = user.email?.trim().toLowerCase() === email?.trim().toLowerCase()
            const passwordMatch = user.password?.trim() === password?.trim()
            
            console.log('Vérification utilisateur détaillée:', { 
              userEmail: user.email, 
              userPassword: user.password,
              userEmailType: typeof user.email,
              userPasswordType: typeof user.password,
              emailMatch: emailMatch, 
              passwordMatch: passwordMatch,
              emailStrictEqual: user.email === email,
              passwordStrictEqual: user.password === password,
              emailTrimmed: user.email?.trim() === email?.trim(),
              passwordTrimmed: user.password?.trim() === password?.trim(),
              emailLowercase: user.email?.trim().toLowerCase(),
              searchEmailLowercase: email?.trim().toLowerCase()
            })
            return emailMatch && passwordMatch
          })
          
          if (foundUser) {
            console.log('Utilisateur trouvé dans localStorage:', foundUser)
            const userData = {
              uid: foundUser.id,
              email: foundUser.email,
              role: foundUser.role,
              name: `${foundUser.firstName} ${foundUser.lastName}`,
              studentId: foundUser.registrationId,
              program: foundUser.program,
              faculty: foundUser.faculty,
              studentType: foundUser.studentType,
              phone: foundUser.phone,
              address: foundUser.address,
              city: foundUser.city,
              country: foundUser.country,
              dateOfBirth: foundUser.dateOfBirth,
              status: foundUser.status
            }
            setUser(userData)
            localStorage.setItem('demoUser', JSON.stringify(userData))
            return { success: true, user: userData }
          } else {
            console.log('Aucun utilisateur trouvé avec ces identifiants')
          }
        } catch (error) {
          console.error('Erreur lors de la lecture des utilisateurs:', error)
        }
        
        return { 
          success: false, 
          error: 'Email ou mot de passe incorrect.' 
        }
      } else {
        // Mode Firebase (si configuré)
        /*
        const result = await signInWithEmailAndPassword(auth, email, password)
        const userDoc = await getDoc(doc(db, 'users', result.user.uid))
        
        if (userDoc.exists()) {
          setUser({ uid: result.user.uid, ...userDoc.data() })
          return { success: true }
        } else {
          throw new Error('Profil utilisateur non trouvé')
        }
        */
        return { success: false, error: 'Firebase non configuré' }
      }
    } catch (error) {
      console.error('Erreur de connexion:', error)
      return { 
        success: false, 
        error: error.message || 'Erreur de connexion' 
      }
    }
  }

  async function logout() {
    try {
      if (DEMO_MODE) {
        // Mode démo : supprimer l'utilisateur du localStorage
        localStorage.removeItem('demoUser')
        setUser(null)
        return { success: true }
      } else {
        // Mode Firebase (si configuré)
        /*
        await signOut(auth)
        setUser(null)
        return { success: true }
        */
        return { success: false, error: 'Firebase non configuré' }
      }
    } catch (error) {
      console.error('Erreur de déconnexion:', error)
      return { 
        success: false, 
        error: error.message || 'Erreur de déconnexion' 
      }
    }
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

