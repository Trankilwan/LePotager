# 🥦 LePotager

**LePotager** est un site de référence sur la saisonnalité des légumes en France. Simple, rapide et moderne, il permet de savoir en un coup d'œil quels légumes consommer chaque mois pour manger local et respecter les saisons.

---

## ✨ Fonctionnalités

- **Page d'accueil dynamique** — détecte le mois actuel et affiche automatiquement les légumes de saison
- **Navigation par saison** — Printemps 🌸, Été ☀️, Automne 🍂, Hiver ❄️
- **Deux catégories** — légumes courants et légumes méconnus à redécouvrir
- **Fiche légume** — description, disponibilité mensuelle, idées recettes
- **Calendrier annuel** — vue grille 12 mois × 43 légumes pour visualiser toutes les saisons d'un coup
- **Recherche et filtres** — trouver rapidement un légume parmi tous les référencés
- **Données France** — saisonnalité calibrée pour la France métropolitaine

---

## 📸 Pages

| Page | Description |
|------|-------------|
| `/` | Légumes du mois en cours, liens vers les saisons |
| `/saisons/[saison]` | Tous les légumes d'une saison donnée |
| `/legumes` | Liste complète avec recherche et filtres |
| `/legumes/[slug]` | Fiche détaillée d'un légume |
| `/calendrier` | Grille de disponibilité annuelle |

---

## 🛠️ Stack technique

- **[Next.js 15](https://nextjs.org/)** — App Router, rendu serveur
- **[Tailwind CSS 3](https://tailwindcss.com/)** — styling utilitaire
- **[Lucide React](https://lucide.dev/)** — icônes
- **TypeScript** — typage strict
- Données **JSON statiques** — aucune base de données requise

---

## 🚀 Lancer le projet en local

### Prérequis

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/Trankilwan/LePotager.git
cd lepotager
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

### Build production

```bash
npm run build
npm start
```

---

## 📦 Structure du projet

```
lepotager/
├── app/
│   ├── page.tsx                  # Accueil — légumes du mois
│   ├── saisons/[saison]/         # Pages par saison
│   ├── legumes/                  # Liste et fiches légumes
│   └── calendrier/               # Calendrier annuel
├── components/
│   ├── layout/Sidebar.tsx        # Navigation latérale
│   └── legumes/LegumeCard.tsx    # Carte légume réutilisable
├── data/
│   └── legumes.json              # Base de données des légumes
└── lib/
    ├── legumes.ts                # Fonctions utilitaires
    └── types.ts                  # Types TypeScript
```

---

## 🥕 Données

Les données sont stockées dans `data/legumes.json`. Chaque légume contient :

```json
{
  "nom": "Courgette",
  "slug": "courgette",
  "emoji": "🥒",
  "categorie": "commun",
  "mois": [6, 7, 8, 9],
  "description": "...",
  "recettes": ["Ratatouille", "Gratin de courgettes"]
}
```

**43 légumes référencés** : 28 courants + 15 méconnus (topinambour, panais, crosne, pourpier...).

Pour ajouter un légume, il suffit d'éditer `data/legumes.json` — aucune modification de code nécessaire.

---

## 🌍 Déploiement

Le projet est optimisé pour un déploiement sur **[Vercel](https://vercel.com/)** :

```bash
npm install -g vercel
vercel
```

Il peut aussi être déployé sur n'importe quelle plateforme supportant Node.js via `npm run build`.

---

## 📄 Licence

MIT — libre d'utilisation, de modification et de distribution.

---

*LePotager — Mangez local, mangez de saison 🌿*
