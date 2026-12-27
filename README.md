<!-- Language switcher -->
<p align="right">
  <a href="#english">English</a> | <a href="#français">Français</a>
</p>

<a id="english"></a>

# 🛡️ Atlas Guard

<div align="center">

<img src="public/shield.svg" alt="Logo" width="140" />

![Atlas Guard Banner](https://img.shields.io/badge/Atlas%20Guard-Intelligent%20Surveillance-10b981?style=for-the-badge&logo=shield&logoColor=white)

**Intelligent surveillance platform for wildlife protection**

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Features](#-features) •
[Installation](#-installation) •
[Technologies](#-technologies) •
[Screenshots](#-screenshots) •
[Architecture](#-architecture)

</div>

---

## 📋 About

**Atlas Guard** is a modern, real-time web surveillance platform built to protect wildlife—especially in **Toubkal National Park** in Morocco. The system enables monitoring animal populations, managing a drone fleet, coordinating ranger teams, and responding quickly to poaching incidents.

### 🎯 Mission

Protect endangered species such as the **Barbary sheep (Aoudad)**, the **Cuvier’s gazelle**, and other emblematic animals of the Moroccan Atlas through cutting-edge surveillance technology.

---

## ✨ Features

### 📊 Main Dashboard
- **Real-time statistics**: Species count, active drones, recent incidents
- **Trend indicators**: Track population evolution over time
- **Coverage area**: Visualization of the monitored surface

### 🗺️ Interactive Map
- **Real-time visualization** of drone positions
- **Surveillance zones**: North, South, East, West with distinct statuses
- **Species detection**: Pop-ups with identification and confidence level
- **Timeline**: Map event history
- **Zoom controls** and navigation

### 🚁 Drone Management
- **Live video feed** from each drone
- **Battery status** and maintenance alerts
- **Altitude and speed** in real time
- **Accurate GPS positioning**

### ⚠️ Incident Management
- **Alert dashboard** with priorities (high, medium, low)
- **Advanced filtering** by status and priority
- **Assignment to rangers** for fast intervention
- **Full incident history**

### 👥 Ranger Management
- **Detailed profiles**: assigned zones, schedules, contact
- **Real-time statuses**: Available, On mission, Off duty
- **Mission statistics** completed
- **Direct communication** via radio

### 📈 Activity Log
- **Chronological history** of all actions
- **Filters by type**: Detections, Alerts, Patrols, System
- **Precise timestamps** for events
- **Data export** (coming soon)

---

## 🚀 Installation

### Prerequisites

- **Node.js** version 18.0 or higher
- **npm** version 9.0 or higher

### Installation steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/atlas-guard.git

# 2. Go to the project folder
cd atlas-guard

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The application will be available at: `http://localhost:5173`

### Available scripts

| Command | Description |
|----------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check code with ESLint |

---

## 🛠️ Technologies

<div align="center">

| Frontend | Build | Tools |
|----------|-------|--------|
| ![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white) | ![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white) | ![ESLint](https://img.shields.io/badge/ESLint-9.39-4B32C3?style=for-the-badge&logo=eslint&logoColor=white) |
| ![React Router](https://img.shields.io/badge/Router-7.11-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white) | | ![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?style=for-the-badge) |

</div>

### Detailed tech stack

- **React 19.2** — UI framework with the latest features
- **React Router DOM 7.11** — SPA routing
- **Vite 7.2** — ultra-fast bundler for development
- **Lucide React** — modern and lightweight icon library
- **Vanilla CSS** — custom styles without a framework
- **Google Fonts (Inter)** — modern, readable typography

---

## 🎨 Screenshots

### Dashboard
> Main view with statistics, interactive map, and drone feeds

### Real-time map
> Visualization of zones, drone positions, and wildlife detections

### Incident management
> Filterable alert table with ranger assignment

### Ranger team
> Profile cards with statuses and contact info

---

## 📁 Architecture

```text
atlas-guard/
├── public/
│   └── shield.svg          # Favicon
├── src/
│   ├── assets/             # Static assets
│   ├── components/         # Reusable components
│   │   ├── DroneCard/      # Drone card
│   │   ├── Header/         # Page header
│   │   ├── IncidentTable/  # Incidents table
│   │   ├── MapView/        # Interactive map view
│   │   ├── Sidebar/        # Navigation sidebar
│   │   └── StatsCard/      # Stats card
│   ├── context/            # React contexts
│   ├── data/
│   │   └── mockData.js     # Demo data
│   ├── pages/              # App pages
│   │   ├── Activity/       # Activity log
│   │   ├── Dashboard/      # Dashboard
│   │   ├── Incidents/      # Incident management
│   │   ├── Rangers/        # Ranger management
│   │   └── RealTimeMap/    # Real-time map
│   ├── App.jsx             # Root component
│   ├── App.css             # Global styles
│   ├── index.css           # CSS variables and reset
│   └── main.jsx            # Entry point
├── index.html              # Main HTML page
├── vite.config.js          # Vite configuration
└── package.json            # Dependencies and scripts
```

---

## 🎨 Design System

### Color palette

| Color | Hex | Usage |
|---------|-----|-------|
| 🟢 Primary | `#10b981` | Active elements, success |
| 🔵 Info | `#3b82f6` | Information, links |
| 🟠 Warning | `#f59e0b` | Medium alerts |
| 🔴 Danger | `#ef4444` | Critical alerts |
| ⚫ Dark | `#0f172a` | Backgrounds |

### Typography

- **Main font**: Inter (Google Fonts)
- **Weights used**: 300, 400, 500, 600, 700, 800

---

## 🦌 Monitored Species

| Species | IUCN status | Estimated population |
|--------|-------------|----------------------|
| Barbary sheep (Aoudad) | Vulnerable | ~45 individuals |
| Cuvier’s gazelle | Endangered | ~23 individuals |
| Striped hyena | Near Threatened | ~8 individuals |
| Red fox | Least Concern | ~15 individuals |
| Golden eagle | Least Concern | ~4 individuals |

---

## 🗺️ Coverage Area

**Toubkal National Park**
- 📍 Coordinates: 31.0589° N, 7.9176° W
- 📐 Monitored area: 2,450 km²
- 🗺️ Zones: North, South, East, West

---

## 🔮 Roadmap

- [ ] **Real API integration** for drone data
- [ ] **Authentication** with role-based access control
- [ ] **Push notifications** for critical alerts
- [ ] **Offline mode** with synchronization
- [ ] **Mobile app** (React Native)
- [ ] **Artificial Intelligence** for automatic detection
- [ ] **Report export** (PDF/Excel)
- [ ] **Map integration** (Mapbox/Leaflet)

---

## 🤝 Contributing

Contributions are welcome! Here’s how to help:

1. **Fork** the project
2. Create your branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add: AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a **Pull Request**

---

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

Built with ❤️ for the protection of Moroccan wildlife.

---

---

<a id="français"></a>

# 🛡️ Atlas Guard

<div align="center">

<img src="public/shield.svg" alt="Logo" width="140" />

![Atlas Guard Banner](https://img.shields.io/badge/Atlas%20Guard-Surveillance%20Intelligente-10b981?style=for-the-badge&logo=shield&logoColor=white)

**Plateforme de surveillance intelligente pour la protection de la faune sauvage**

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React%20Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Fonctionnalités](#-fonctionnalités) •
[Installation](#-installation-1) •
[Technologies](#-technologies-1) •
[Captures d'écran](#-captures-décran) •
[Architecture](#-architecture-1)

</div>

---

## 📋 À propos

**Atlas Guard** est une plateforme web moderne de surveillance en temps réel conçue pour la protection de la faune sauvage, notamment dans le **Parc National de Toubkal** au Maroc. Le système permet de surveiller les populations animales, gérer une flotte de drones, coordonner les équipes de rangers et répondre rapidement aux incidents de braconnage.

### 🎯 Mission

Protéger les espèces menacées telles que le **Mouflon à manchettes**, la **Gazelle de Cuvier** et d'autres animaux emblématiques de l'Atlas marocain grâce à une technologie de surveillance de pointe.

---

## ✨ Fonctionnalités

### 📊 Dashboard Principal
- **Statistiques en temps réel** : Comptage des espèces, drones actifs, incidents récents
- **Indicateurs de tendance** : Suivi de l'évolution des populations
- **Zone de couverture** : Visualisation de la surface surveillée

### 🗺️ Carte Interactive
- **Visualisation temps réel** des positions des drones
- **Zones de surveillance** : Nord, Sud, Est, Ouest avec statuts différenciés
- **Détection d'espèces** : Pop-ups avec identification et niveau de confiance
- **Timeline** : Historique des événements sur la carte
- **Contrôles de zoom** et navigation

### 🚁 Gestion des Drones
- **Flux vidéo en direct** de chaque drone
- **État des batteries** et alertes de maintenance
- **Altitude et vitesse** en temps réel
- **Positionnement GPS** précis

### ⚠️ Gestion des Incidents
- **Tableau de bord des alertes** avec priorités (haute, moyenne, basse)
- **Filtrage avancé** par statut et priorité
- **Attribution aux rangers** pour intervention rapide
- **Historique complet** des incidents

### 👥 Gestion des Rangers
- **Profils détaillés** : zones assignées, horaires, contact
- **Statuts en temps réel** : Disponible, En mission, Hors service
- **Statistiques de missions** accomplies
- **Communication directe** via radio

### 📈 Journal d'Activité
- **Historique chronologique** de toutes les actions
- **Filtres par type** : Détections, Alertes, Patrouilles, Système
- **Horodatage précis** des événements
- **Export des données** (à venir)

---

## 🚀 Installation

### Prérequis

- **Node.js** version 18.0 ou supérieure
- **npm** version 9.0 ou supérieure

### Étapes d'installation

```bash
# 1. Cloner le repository
git clone https://github.com/votre-username/atlas-guard.git

# 2. Accéder au répertoire
cd atlas-guard

# 3. Installer les dépendances
npm install

# 4. Lancer le serveur de développement
npm run dev
```

L'application sera accessible à l'adresse : `http://localhost:5173`

### Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Génère le build de production |
| `npm run preview` | Prévisualise le build de production |
| `npm run lint` | Vérifie le code avec ESLint |

---

## 🛠️ Technologies

<div align="center">

| Frontend | Build | Outils |
|----------|-------|--------|
| ![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white) | ![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white) | ![ESLint](https://img.shields.io/badge/ESLint-9.39-4B32C3?style=for-the-badge&logo=eslint&logoColor=white) |
| ![React Router](https://img.shields.io/badge/Router-7.11-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white) | | ![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?style=for-the-badge) |

</div>

### Stack technique détaillé

- **React 19.2** - Framework UI avec les dernières fonctionnalités
- **React Router DOM 7.11** - Gestion du routage SPA
- **Vite 7.2** - Bundler ultra-rapide pour le développement
- **Lucide React** - Bibliothèque d'icônes modernes et légères
- **CSS Vanilla** - Styles personnalisés sans framework
- **Google Fonts (Inter)** - Typographie moderne et lisible

---

## 🎨 Captures d'écran

### Dashboard
> Vue principale avec statistiques, carte interactive et flux des drones

### Carte en temps réel
> Visualisation des zones, positions des drones et détections d'animaux

### Gestion des incidents
> Tableau filtrable des alertes avec attribution aux rangers

### Équipe Rangers
> Cartes de profils avec statuts et informations de contact

---

## 📁 Architecture

```text
atlas-guard/
├── public/
│   └── shield.svg          # Favicon
├── src/
│   ├── assets/             # Ressources statiques
│   ├── components/         # Composants réutilisables
│   │   ├── DroneCard/      # Carte de drone
│   │   ├── Header/         # En-tête de page
│   │   ├── IncidentTable/  # Tableau des incidents
│   │   ├── MapView/        # Vue carte interactive
│   │   ├── Sidebar/        # Barre latérale de navigation
│   │   └── StatsCard/      # Carte de statistiques
│   ├── context/            # Contextes React
│   ├── data/
│   │   └── mockData.js     # Données de démonstration
│   ├── pages/              # Pages de l'application
│   │   ├── Activity/       # Journal d'activité
│   │   ├── Dashboard/      # Tableau de bord
│   │   ├── Incidents/      # Gestion des incidents
│   │   ├── Rangers/        # Gestion des rangers
│   │   └── RealTimeMap/    # Carte temps réel
│   ├── App.jsx             # Composant racine
│   ├── App.css             # Styles globaux
│   ├── index.css           # Variables CSS et reset
│   └── main.jsx            # Point d'entrée
├── index.html              # Page HTML principale
├── vite.config.js          # Configuration Vite
└── package.json            # Dépendances et scripts
```

---

## 🎨 Design System

### Palette de couleurs

| Couleur | Hex | Usage |
|---------|-----|-------|
| 🟢 Primary | `#10b981` | Éléments actifs, succès |
| 🔵 Info | `#3b82f6` | Informations, liens |
| 🟠 Warning | `#f59e0b` | Alertes moyennes |
| 🔴 Danger | `#ef4444` | Alertes critiques |
| ⚫ Dark | `#0f172a` | Arrière-plans |

### Typographie

- **Font principale** : Inter (Google Fonts)
- **Poids utilisés** : 300, 400, 500, 600, 700, 800

---

## 🦌 Espèces surveillées

| Espèce | Statut UICN | Population estimée |
|--------|-------------|-------------------|
| Mouflon à manchettes | Vulnérable | ~45 individus |
| Gazelle de Cuvier | En danger | ~23 individus |
| Hyène rayée | Quasi menacée | ~8 individus |
| Renard roux | Préoccupation mineure | ~15 individus |
| Aigle royal | Préoccupation mineure | ~4 individus |

---

## 🗺️ Zone de couverture

**Parc National du Toubkal**
- 📍 Coordonnées : 31.0589° N, 7.9176° W
- 📐 Surface surveillée : 2,450 km²
- 🗺️ Zones : Nord, Sud, Est, Ouest

---

## 🔮 Roadmap

- [ ] **Intégration API réelle** pour les données des drones
- [ ] **Authentification** avec gestion des rôles
- [ ] **Notifications push** pour les alertes critiques
- [ ] **Mode hors-ligne** avec synchronisation
- [ ] **Application mobile** React Native
- [ ] **Intelligence Artificielle** pour la détection automatique
- [ ] **Export de rapports** PDF/Excel
- [ ] **Intégration cartographique** Mapbox/Leaflet

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment participer :

1. **Fork** le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add: AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une **Pull Request**

---

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👨‍💻 Auteur

Développé avec ❤️ pour la protection de la faune sauvage marocaine.

---
