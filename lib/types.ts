export type Categorie = "commun" | "rare";

export type Saison = "printemps" | "ete" | "automne" | "hiver";

export type PreparationType = "cru" | "soupe" | "rôti" | "mijoté" | "dessert" | "autre";

export interface Recette {
  nom: string;
  type: PreparationType;
  lienRecherche: string;
}

export interface Produit {
  nom: string;
  slug: string;
  emoji: string;
  categorie: Categorie;
  type: "legume" | "fruit" | "champignon";
  mois: number[]; // 1 = janvier, 12 = décembre
  description: string;
  recettes: Recette[];
  translations?: Record<string, string>; // { "en": "Tomato", "es": "Tomate" }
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

export interface CountryMeta {
  code: string;
  name: string;
  flag: string;
  defaultLocale: string;
  hemisphere: "nord" | "sud";
  recipeSearchUrl: string;
}

export interface CountryData {
  meta: CountryMeta;
  produits: Produit[];
}
