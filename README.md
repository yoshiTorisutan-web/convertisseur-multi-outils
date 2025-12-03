# 🔧 Convertisseur Multi-Outils

Une application moderne de conversion développée avec **Next.js 14**, **TypeScript** et **Tailwind CSS**.

![Version](https://img.shields.io/badge/version-1.0.0-orange)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## ✨ Fonctionnalités

- 💱 **Convertisseur de devises** - Taux de change en temps réel via API
- 📏 **Convertisseur d'unités** - Longueur et poids
- 🌡️ **Convertisseur de température** - Celsius, Fahrenheit, Kelvin
- 💰 **Calculateur de pourboire** - Avec split par personne
- 📜 **Historique des conversions** - Garde les 20 dernières conversions
- 🎨 **Design moderne** - Charte graphique orange et noir
- 📱 **Responsive** - Fonctionne sur tous les appareils

## 🚀 Installation

### Prérequis

- Node.js 18+ 
- npm ou yarn

### Étapes
```bash
# 1. Cloner le projet
git clone https://github.com/votre-username/convertisseur-multi-outils.git
cd convertisseur-multi-outils

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev

# 4. Ouvrir dans le navigateur
# http://localhost:3000
```

## 📦 Scripts disponibles
```bash
npm run dev      # Démarre le serveur de développement
npm run build    # Build l'application pour la production
npm run start    # Lance le serveur de production
npm run lint     # Vérifie le code avec ESLint
```

## 🏗️ Structure du projet

convertisseur-multi-outils/
├── app/
│   ├── components/          # Composants React
│   │   ├── CurrencyConverter.tsx
│   │   ├── UnitConverter.tsx
│   │   ├── TemperatureConverter.tsx
│   │   ├── TipCalculator.tsx
│   │   └── HistoryPanel.tsx
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Page d'accueil
│   └── globals.css         # Styles globaux
├── lib/
│   ├── utils.ts            # Fonctions utilitaires
│   └── converters.ts       # Logique de conversion
└── public/                 # Fichiers statiques

## 🛠️ Technologies utilisées

- **Framework** : Next.js 14 (App Router)
- **Langage** : TypeScript
- **Styling** : Tailwind CSS
- **Icônes** : Lucide React
- **API** : ExchangeRate-API pour les devises

## 🎨 Charte graphique

- **Couleurs principales** : 
  - Orange (#f97316)
  - Ambre (#fbbf24)
  - Noir (#000000)
  - Gris foncé (#1f2937)

## 📝 API utilisée

L'application utilise [ExchangeRate-API](https://www.exchangerate-api.com/) pour récupérer les taux de change en temps réel.

**Limite gratuite** : 1500 requêtes/mois

## 🔮 Fonctionnalités futures

- [ ] Mode hors ligne avec cache
- [ ] Personnalisation des devises favorites
- [ ] Export de l'historique (CSV, PDF)
- [ ] Graphiques d'évolution des taux
- [ ] Support de plus d'unités
- [ ] Mode sombre/clair

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

Ce projet est sous licence MIT.

## 👤 Auteur

Votre Nom - [@votre-username](https://github.com/votre-username)

## 🙏 Remerciements

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [ExchangeRate-API](https://www.exchangerate-api.com/)

---

⭐ Si vous aimez ce projet, n'hésitez pas à lui donner une étoile sur GitHub !