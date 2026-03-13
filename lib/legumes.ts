import data from "@/data/legumes.json";
import type { Legume, Saison, SaisonConfig } from "./types";

export const legumes: Legume[] = data as Legume[];

export const SAISONS: Record<Saison, SaisonConfig> = {
  printemps: {
    nom: "printemps",
    label: "Printemps",
    emoji: "🌸",
    mois: [3, 4, 5],
    color: "#4ade80",
    colorLight: "#f0fdf4",
    colorDark: "#16a34a",
    gradient: "from-green-400 to-emerald-500",
  },
  ete: {
    nom: "ete",
    label: "Été",
    emoji: "☀️",
    mois: [6, 7, 8],
    color: "#fb923c",
    colorLight: "#fff7ed",
    colorDark: "#ea580c",
    gradient: "from-orange-400 to-amber-500",
  },
  automne: {
    nom: "automne",
    label: "Automne",
    emoji: "🍂",
    mois: [9, 10, 11],
    color: "#f59e0b",
    colorLight: "#fffbeb",
    colorDark: "#b45309",
    gradient: "from-amber-400 to-orange-500",
  },
  hiver: {
    nom: "hiver",
    label: "Hiver",
    emoji: "❄️",
    mois: [12, 1, 2],
    color: "#60a5fa",
    colorLight: "#eff6ff",
    colorDark: "#2563eb",
    gradient: "from-blue-400 to-indigo-500",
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

export function getLegumesDeSaison(saison: Saison): Legume[] {
  const moisSaison = SAISONS[saison].mois;
  return legumes.filter((l) => l.mois.some((m) => moisSaison.includes(m)));
}

export function getLegumesDesMois(mois: number): Legume[] {
  return legumes.filter((l) => l.mois.includes(mois));
}

export function getLegumeBySlug(slug: string): Legume | undefined {
  return legumes.find((l) => l.slug === slug);
}

export function getSaisonsLegume(legume: Legume): Saison[] {
  const saisons: Saison[] = [];
  for (const [key, config] of Object.entries(SAISONS)) {
    if (legume.mois.some((m) => config.mois.includes(m))) {
      saisons.push(key as Saison);
    }
  }
  return saisons;
}
