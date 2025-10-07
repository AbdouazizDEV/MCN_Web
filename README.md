# 🎯 MCN Xperience - Musée des Civilisations Noires

Une Progressive Web App (PWA) immersive pour le Musée des Civilisations Noires, permettant de découvrir les œuvres d'art africaines avec une expérience numérique avancée.

## 🌟 Fonctionnalités

### 🔍 Scanner QR Code
- Scan des QR codes d'œuvres pour accéder instantanément aux informations
- Redirection automatique vers les pages de détails
- Support des formats QR codes : `MCN:ARTWORK:ID`

### 🎧 Audio Guide Multilingue
- Descriptions audio en **Français**, **Anglais** et **Wolof**
- Lecteur audio intégré avec contrôles avancés
- Synchronisation avec les œuvres scannées

### 🤖 Chatbot IA "Griot"
- Assistant IA conversationnel spécialisé en art africain
- Réponses contextuelles selon l'œuvre consultée
- Support multilingue (FR/EN/WO)
- Suggestions de questions intelligentes

### 🌐 Réalité Augmentée (WebAR)
- Superposition d'informations sur les œuvres via caméra
- Intégration A-Frame et AR.js
- Expérience immersive en temps réel

### 🏛️ Galerie 3D
- Musée virtuel navigable avec Three.js
- Modèles 3D des œuvres
- Contrôles de caméra intuitifs

### 📱 PWA (Progressive Web App)
- Installation sur mobile et desktop
- Mode hors ligne avec cache intelligent
- Notifications push
- Interface responsive

### ❤️ Système de Favoris
- Sauvegarde des œuvres préférées
- Synchronisation entre appareils
- Historique de consultation

## 🏗️ Architecture

Le projet suit les **principes SOLID** et utilise **Next.js 14+ App Router** :

```
src/
├── app/                    # 🟢 APP ROUTER (Routes & Pages)
│   ├── (app)/             # Groupe de routes principales
│   ├── (auth)/            # Routes d'authentification
│   └── api/               # API Routes
├── core/                  # 🧠 DOMAIN LAYER (Business Logic)
│   ├── entities/          # Entités métier pures
│   ├── useCases/          # Cas d'usage
│   └── repositories/      # Interfaces (Dependency Inversion)
├── infrastructure/        # 🏗️ DATA LAYER (Implémentations)
│   ├── repositories/      # Implémentations concrètes
│   ├── dataSources/       # Sources de données externes
│   └── models/           # DTOs
├── components/           # 🎨 PRESENTATION LAYER
│   ├── ui/              # Composants UI génériques
│   ├── artwork/         # Composants spécifiques aux œuvres
│   ├── qr/              # Composants QR
│   ├── chat/            # Composants Chat
│   └── layout/          # Composants de layout
├── hooks/               # 🪝 Custom Hooks
├── stores/              # 📦 State Management (Zustand)
└── lib/                 # 🛠️ Utilitaires & Config
```

## 🚀 Installation

### Prérequis
- Node.js 18+
- npm ou yarn
- Compte Supabase
- Clé API OpenAI (optionnel)

### Étapes d'installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd mcn-xperience
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
cp .env.example .env.local
```

Éditer `.env.local` avec vos clés :
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenAI (optionnel pour le chatbot)
OPENAI_API_KEY=sk-xxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=MCN Xperience
```

4. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

## 🗄️ Base de données Supabase

### Schéma des œuvres

```sql
CREATE TABLE artworks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  descriptions JSONB NOT NULL, -- {fr: "", en: "", wo: ""}
  image_url TEXT NOT NULL,
  audio_urls JSONB NOT NULL, -- {fr: "", en: "", wo: ""}
  video_url TEXT,
  period TEXT NOT NULL,
  origin TEXT NOT NULL,
  cultural_significance JSONB NOT NULL, -- {fr: "", en: "", wo: ""}
  materials TEXT[] NOT NULL,
  dimensions JSONB NOT NULL, -- {height: number, width: number, depth?: number, unit: string}
  category TEXT NOT NULL CHECK (category IN ('sculpture', 'painting', 'textile', 'artifact', 'contemporary')),
  tags TEXT[] DEFAULT '{}',
  qr_code TEXT NOT NULL UNIQUE,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour les recherches
CREATE INDEX idx_artworks_title ON artworks USING gin(to_tsvector('french', title));
CREATE INDEX idx_artworks_descriptions ON artworks USING gin(descriptions);
CREATE INDEX idx_artworks_category ON artworks(category);
CREATE INDEX idx_artworks_featured ON artworks(is_featured);
```

### Schéma des utilisateurs

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  preferred_language TEXT DEFAULT 'fr' CHECK (preferred_language IN ('fr', 'en', 'wo')),
  favorites UUID[] DEFAULT '{}',
  is_anonymous BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE user_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE,
  visited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  scan_method TEXT CHECK (scan_method IN ('qr', 'search', 'direct'))
);
```

## 🎨 Design System

### Palette de couleurs MCN
- **Primary** : `#D4AF37` (Or africain)
- **Secondary** : `#8B4513` (Terre cuite)
- **Accent** : `#E74C3C` (Rouge passion)

### Typographie
- **Sans-serif** : Inter (UI)
- **Serif** : Playfair Display (Titres)

## 📱 Fonctionnalités PWA

### Manifest
- Icônes adaptatives (72x72 à 512x512)
- Thème coloré `#D4AF37`
- Mode standalone
- Orientation portrait

### Service Worker
- Cache des assets statiques
- Mise en cache des œuvres consultées
- Mode hors ligne basique

## 🔧 Scripts disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm run start

# Linting
npm run lint

# Formatage du code
npm run format
```

## 🌍 Internationalisation

L'application supporte 3 langues :
- **Français** (FR) - Langue par défaut
- **Anglais** (EN) - International
- **Wolof** (WO) - Langue locale sénégalaise

### Ajout de traductions
Les traductions sont stockées dans les entités JSONB de Supabase pour une flexibilité maximale.

## 🤖 Intégration IA

### OpenAI GPT-4
- Modèle utilisé : `gpt-4`
- Contexte spécialisé : Art africain et culture
- Personnalité : "Griot" - Guide bienveillant et expert

### Prompt System
```
Tu es Griot, l'assistant IA du Musée des Civilisations Noires (MCN). 
Tu es un guide expert en art et culture africaine. Réponds en [LANGUE].

Ton rôle :
- Expliquer les œuvres d'art et leur contexte culturel
- Partager l'histoire des civilisations africaines
- Répondre aux questions sur les techniques artistiques
- Offrir une expérience éducative et engageante
```

## 🔒 Sécurité

- Variables d'environnement pour les clés API
- Validation des entrées avec Zod
- Protection CORS
- Sanitisation des données utilisateur

## 📊 Analytics & Monitoring

- Tracking des scans QR
- Métriques d'engagement
- Analytics de navigation
- Monitoring des erreurs

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm i -g vercel
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- Musée des Civilisations Noires (MCN)
- Communauté Next.js
- Supabase
- OpenAI
- Tous les contributeurs

## 📞 Support

Pour toute question ou support :
- Email : support@mcn-xperience.com
- GitHub Issues : [Repository Issues]
- Documentation : [Wiki du projet]

---

**MCN Xperience** - Révolutionner l'expérience muséale avec la technologie ✨