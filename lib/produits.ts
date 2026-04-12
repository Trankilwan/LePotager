import type { Produit, Saison, SaisonConfig, CountryMeta } from "./types";

// Liste des pays disponibles (ajoutez ici les nouveaux pays)
export const AVAILABLE_COUNTRIES = ["fr", "mx", "it", "es", "ma", "jp", "br", "in", "gb", "de"] as const;
export type CountryCode = (typeof AVAILABLE_COUNTRIES)[number];

// --- Chargement des données par pays ---

function loadCountryProduits(countryCode: string): Produit[] {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const legumesData = require(`@/data/countries/${countryCode}/legumes.json`);
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fruitsData = require(`@/data/countries/${countryCode}/fruits.json`);
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const champignonsData = require(`@/data/countries/${countryCode}/champignons.json`);

    const legumes = legumesData.map((l: Produit) => ({ ...l, type: "legume" })) as Produit[];
    const fruits = fruitsData.map((f: Produit) => ({ ...f, type: "fruit" })) as Produit[];
    const champignons = champignonsData.map((c: Produit) => ({ ...c, type: "champignon" })) as Produit[];

    return [...legumes, ...fruits, ...champignons];
  } catch {
    // Fallback sur la France si le pays n'existe pas
    return loadCountryProduits("fr");
  }
}

function loadCountryMeta(countryCode: string): CountryMeta {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require(`@/data/countries/${countryCode}/meta.json`) as CountryMeta;
  } catch {
    return loadCountryMeta("fr");
  }
}

// Charge les métadonnées de tous les pays disponibles
export function getAllCountries(): CountryMeta[] {
  return AVAILABLE_COUNTRIES.map((code) => loadCountryMeta(code));
}

// Charge les produits pour un pays donné
export function getProduitsForCountry(countryCode: string): Produit[] {
  return loadCountryProduits(countryCode);
}

// Charge les métadonnées d'un pays
export function getCountryMeta(countryCode: string): CountryMeta {
  return loadCountryMeta(countryCode);
}

// --- Données de la France par défaut (rétro-compatibilité) ---

export const produits: Produit[] = loadCountryProduits("fr");
export const legumes: Produit[] = produits.filter(p => p.type === "legume");
export const fruits: Produit[] = produits.filter(p => p.type === "fruit");
export const champignons: Produit[] = produits.filter(p => p.type === "champignon");

// --- Configuration des saisons ---

export const SAISONS: Record<Saison, SaisonConfig> = {
  printemps: {
    nom: "printemps",
    label: "Printemps",
    emoji: "🌸",
    mois: [3, 4, 5],
    color: "#4ade80",
    colorLight: "#f0fdf4",
    colorDark: "#16a34a",
    gradient: "from-green-600 to-emerald-700",
  },
  ete: {
    nom: "ete",
    label: "Été",
    emoji: "☀️",
    mois: [6, 7, 8],
    color: "#fb923c",
    colorLight: "#fff7ed",
    colorDark: "#ea580c",
    gradient: "from-orange-500 to-amber-600",
  },
  automne: {
    nom: "automne",
    label: "Automne",
    emoji: "🍂",
    mois: [9, 10, 11],
    color: "#f59e0b",
    colorLight: "#fffbeb",
    colorDark: "#b45309",
    gradient: "from-amber-600 to-orange-700",
  },
  hiver: {
    nom: "hiver",
    label: "Hiver",
    emoji: "❄️",
    mois: [12, 1, 2],
    color: "#60a5fa",
    colorLight: "#eff6ff",
    colorDark: "#2563eb",
    gradient: "from-blue-600 to-indigo-700",
  },
};

export const MOIS_LABELS = [
  "", "Jan", "Fév", "Mar", "Avr", "Mai", "Jun",
  "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc",
];

export const MOIS_FULL = [
  "", "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
];

export function getSaisonDuMois(mois: number): Saison {
  if ([3, 4, 5].includes(mois)) return "printemps";
  if ([6, 7, 8].includes(mois)) return "ete";
  if ([9, 10, 11].includes(mois)) return "automne";
  return "hiver";
}

// --- Fonctions utilitaires (opèrent sur un tableau de produits) ---

export function getProduitsDeSaison(saison: Saison, items?: Produit[]): Produit[] {
  const source = items ?? produits;
  const moisSaison = SAISONS[saison].mois;
  return source.filter((p) => p.mois.some((m) => moisSaison.includes(m)));
}

export function getProduitsDuMois(mois: number, items?: Produit[]): Produit[] {
  const source = items ?? produits;
  return source.filter((p) => p.mois.includes(mois));
}

export function getProduitBySlug(slug: string, items?: Produit[]): Produit | undefined {
  const source = items ?? produits;
  return source.find((p) => p.slug === slug);
}

export function getSaisonsProduit(produit: Produit): Saison[] {
  const saisons: Saison[] = [];
  for (const [key, config] of Object.entries(SAISONS)) {
    if (produit.mois.some((m) => config.mois.includes(m))) {
      saisons.push(key as Saison);
    }
  }
  return saisons;
}

// Compatibilité avec l'existant
export function getLegumesDeSaison(saison: Saison): Produit[] {
  const moisSaison = SAISONS[saison].mois;
  return legumes.filter((l) => l.mois.some((m) => moisSaison.includes(m)));
}

export function getLegumesDesMois(mois: number): Produit[] {
  return legumes.filter((l) => l.mois.includes(mois));
}

export function getLegumeBySlug(slug: string): Produit | undefined {
  return legumes.find((l) => l.slug === slug);
}
