# Country flags

Country flags est une application web moderne et minimaliste permettant d'explorer les pays du monde et de tester ses connaissances géographiques à travers un mode d'entraînement interactif.

## Fonctionnalités principales

- **Exploration complète** : Accès aux données détaillées de plus de 250 pays via l'API REST Countries.
- **Recherche & Filtrage** : Recherche en temps réel (noms en français) et filtrage précis par continent.
- **Mode Entraînement** : Un jeu interactif de 10 questions pour apprendre à identifier les drapeaux mondiaux avec bilan de performance.
- **Interface Premium** : Design "Brutalisme Minimaliste" avec un thème sombre soigné et une expérience utilisateur fluide.
- **Fiches Détail** : Informations sur les capitales, populations, langues, monnaies et géolocalisation.

## Technologies utilisées

- **Frontend** : React 19, TypeScript
- **Styling** : Tailwind CSS v4
- **Icônes** : Lucide React
- **Gestion API** : Fetch API avec gestion d'erreurs et fallback par région.
- **Animations** : Tailwind transitions & animations natives.

## Installation et Utilisation

1. **Cloner le projet** :
   ```bash
   git clone [url-du-depot]
   ```

2. **Installer les dépendances** :
   ```bash
   pnpm install
   ```

3. **Lancer l'application** :
   ```bash
   pnpm run dev
   ```

## Structure du projet

- `/src/components` : Composants UI (Cartes, Recherche, Modale, Mode Jeu).
- `/src/hooks` : Logique métier et filtrage des données.
- `/src/services` : Services de récupération des données API.
- `/src/types` : Interfaces TypeScript pour la sécurité du typage.
