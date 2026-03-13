export type Categorie = "commun" | "rare";

export type Saison = "printemps" | "ete" | "automne" | "hiver";

export interface Legume {
  nom: string;
  slug: string;
  emoji: string;
  categorie: Categorie;
  mois: number[]; // 1 = janvier, 12 = décembre
  description: string;
  recettes: string[];
}

export interface SaisonConfig {
  nom: string;
  label: string;
  emoji: string;
  mois: number[];
  color: string;
  colorLight: string;
  colorDark: string;
  gradient: string;
}
