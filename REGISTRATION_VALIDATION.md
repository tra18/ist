# Système de Validation des Inscriptions

## Vue d'ensemble

Le système de validation des inscriptions garantit que tous les étudiants doivent être approuvés par la direction générale avant d'obtenir l'accès à leur espace étudiant.

## Fonctionnalités

### 1. Processus d'Inscription Modifié

- **Statut par défaut** : Toutes les nouvelles inscriptions ont le statut "en attente" (`pending`)
- **ID unique** : Chaque inscription reçoit un ID unique (format: `REG-{timestamp}`)
- **Redirection** : Après soumission, l'étudiant est redirigé vers la page de statut

### 2. Page de Statut d'Inscription

**Route** : `/registration-status`

**Fonctionnalités** :
- Affichage du statut actuel de l'inscription
- Détails complets de l'inscription
- Actions contextuelles selon le statut
- Informations de contact de l'administration

**Statuts possibles** :
- `pending` : En attente de validation
- `approved` : Inscription approuvée
- `rejected` : Inscription refusée

### 3. Interface d'Administration

**Route** : `/admin/registrations`

**Fonctionnalités** :
- Liste de toutes les inscriptions avec filtres
- Statistiques en temps réel
- Validation/refus des inscriptions
- Envoi automatique d'emails de notification
- Visualisation détaillée des dossiers

### 4. Vérification du Statut d'Inscription

**Composant** : `RegistrationStatusCheck`

**Fonctionnement** :
- Intercepte toutes les tentatives de connexion des étudiants
- Vérifie le statut d'inscription avant d'autoriser l'accès
- Affiche des messages appropriés selon le statut
- Redirige vers les actions nécessaires

### 5. Notifications par Email

**Composant** : `EmailNotification`

**Types d'emails** :
- **Confirmation de réception** : Pour les inscriptions en attente
- **Approbation** : Pour les inscriptions validées
- **Refus** : Pour les inscriptions rejetées

## Flux de Validation

```mermaid
graph TD
    A[Étudiant soumet inscription] --> B[Statut: pending]
    B --> C[Redirection vers page de statut]
    C --> D[Direction examine le dossier]
    D --> E{Validation}
    E -->|Approuvé| F[Statut: approved]
    E -->|Refusé| G[Statut: rejected]
    F --> H[Email de confirmation]
    G --> I[Email de refus]
    H --> J[Accès autorisé à l'espace étudiant]
    I --> K[Possibilité de nouvelle inscription]
```

## Utilisation

### Pour les Étudiants

1. **Inscription** : Remplir le formulaire d'inscription
2. **Suivi** : Consulter la page de statut
3. **Attente** : Patienter pendant l'examen du dossier
4. **Accès** : Se connecter une fois approuvé

### Pour l'Administration

1. **Accès** : Se connecter en tant qu'administrateur
2. **Navigation** : Aller dans "Gestion des Inscriptions"
3. **Examen** : Consulter les détails de chaque dossier
4. **Validation** : Approuver ou refuser l'inscription
5. **Notification** : L'email est envoyé automatiquement

## Configuration

### Variables d'Environnement

```env
# Configuration email (à ajouter)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@domain.com
SMTP_PASS=your-password
```

### Base de Données

En production, les inscriptions seraient stockées dans une base de données avec les champs suivants :

```sql
CREATE TABLE registrations (
  id VARCHAR(50) PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  date_of_birth DATE,
  address TEXT,
  city VARCHAR(100),
  country VARCHAR(100),
  student_type ENUM('boursier', 'prive'),
  scholarship_number VARCHAR(50),
  faculty VARCHAR(100),
  program VARCHAR(100),
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  submission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  validation_date TIMESTAMP NULL,
  documents JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Sécurité

- **Validation côté serveur** : Toutes les validations doivent être effectuées côté serveur
- **Authentification** : Seuls les administrateurs peuvent valider les inscriptions
- **Audit trail** : Tous les changements de statut sont enregistrés avec horodatage
- **Documents** : Les documents joints sont stockés de manière sécurisée

## Personnalisation

### Messages d'Email

Les messages d'email peuvent être personnalisés dans le composant `EmailNotification.jsx` :

```javascript
const getStatusInfo = (status) => {
  // Personnaliser les messages selon les besoins
}
```

### Statuts Personnalisés

Pour ajouter de nouveaux statuts, modifier :

1. `RegistrationStatusPage.jsx` - Affichage des statuts
2. `AdminRegistrations.jsx` - Gestion des statuts
3. `RegistrationStatusCheck.jsx` - Vérification des statuts
4. `EmailNotification.jsx` - Messages d'email

## Dépannage

### Problèmes Courants

1. **Étudiant ne peut pas se connecter** : Vérifier le statut d'inscription
2. **Email non reçu** : Vérifier la configuration SMTP
3. **Statut non mis à jour** : Vérifier les permissions d'administration

### Logs

En production, activer les logs pour tracer :
- Les soumissions d'inscription
- Les changements de statut
- Les envois d'email
- Les tentatives de connexion

## Support

Pour toute question ou problème :
- **Email** : contact@ist-mamou.edu.gn
- **Téléphone** : +224 627 99 72 35
- **Adresse** : Télico, Mamou, Guinée

