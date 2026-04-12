"use client";

import { useState } from "react";
import Link from "next/link";
import { champignons, SAISONS, getSaisonsProduit } from "@/lib/produits";
import ProduitCard from "@/components/produits/ProduitCard";
import { Search, LayoutGrid, List } from "lucide-react";

type Filtre = "tous" | "commun" | "rare";
type Vue = "grille" | "liste";

export default function ChampignonsPage() {
  const [filtre, setFiltre] = useState<Filtre>("tous");
  const [recherche, setRecherche] = useState("");
  const [vue, setVue] = useState<Vue>("grille");

  const filtres: { value: Filtre; label: string; count: number }[] = [
    { value: "tous", label: "Tous", count: champignons.length },
    { value: "commun", label: "Courants", count: champignons.filter((l) => l.categorie === "commun").length },
    { value: "rare", label: "Méconnus", count: champignons.filter((l) => l.categorie === "rare").length },
  ];

  const champignonsFiltres = champignons.filter((f) => {
    const matchFiltre = filtre === "tous" || f.categorie === filtre;
    const matchRecherche = recherche === "" || f.nom.toLowerCase().includes(recherche.toLowerCase());
    return matchFiltre && matchRecherche;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-stone-800 px-5 py-8 md:px-8 md:py-12 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-1 md:mb-2">
            🍄 Tous les champignons
          </h1>
          <p className="text-stone-400 text-sm md:text-base">
            {champignons.length} champignons de saison référencés pour la France
          </p>
        </div>
        <div className="absolute right-0 top-0 w-48 h-48 rounded-full opacity-5 bg-white translate-x-16 -translate-y-16" />
      </div>

      <div className="px-4 md:px-8 py-6 md:py-8 max-w-6xl">
        {/* Barre de recherche */}
        <div className="relative mb-3 md:mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            placeholder="Rechercher un champignon..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
          />
        </div>

        {/* Filtres + toggle vue */}
        <div className="flex gap-2 mb-6 md:mb-8">
          <div className="flex gap-2 flex-1 flex-wrap">
            {filtres.map((f) => (
              <button
                key={f.value}
                onClick={() => setFiltre(f.value)}
                className={`flex-1 md:flex-none px-3 md:px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filtre === f.value
                    ? "bg-stone-800 text-white"
                    : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
                }`}
              >
                {f.label}
                <span className={`ml-1 text-xs ${filtre === f.value ? "text-stone-300" : "text-stone-400"}`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>

          {/* Toggle grille / liste */}
          <div className="flex gap-1 bg-white border border-stone-200 rounded-xl p-1 shrink-0 h-fit">
            <button
              onClick={() => setVue("grille")}
              className={`p-1.5 rounded-lg transition-all ${vue === "grille" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600"}`}
              title="Vue grille"
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setVue("liste")}
              className={`p-1.5 rounded-lg transition-all ${vue === "liste" ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600"}`}
              title="Vue liste"
            >
              <List size={16} />
            </button>
          </div>
        </div>

        {/* Résultats */}
        {champignonsFiltres.length === 0 ? (
          <div className="text-center py-16 text-stone-400">
            <p className="text-4xl mb-3">🔍</p>
            <p>Aucun champignon trouvé pour &ldquo;{recherche}&rdquo;</p>
          </div>
        ) : (
          <>
            <p className="text-stone-500 text-xs md:text-sm mb-4">
              {champignonsFiltres.length} champignon{champignonsFiltres.length > 1 ? "s" : ""}
            </p>

            {vue === "grille" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {champignonsFiltres.map((f) => (
                  <ProduitCard key={f.slug} produit={f} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
                {champignonsFiltres.map((champignon, idx) => {
                  const saisons = getSaisonsProduit(champignon);
                  const primarySaison = saisons[0] ? SAISONS[saisons[0]] : null;
                  const isLast = idx === champignonsFiltres.length - 1;

                  return (
                    <Link
                      key={champignon.slug}
                      href={`/champignons/${champignon.slug}`}
                      className={`flex items-center gap-3 px-4 py-3 hover:bg-stone-50 transition-colors ${!isLast ? "border-b border-stone-100" : ""}`}
                    >
                      {/* Emoji */}
                      <span className="text-2xl w-8 text-center shrink-0">{champignon.emoji}</span>

                      {/* Nom + saisons */}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-stone-800 text-sm truncate">{champignon.nom}</p>
                        <div className="flex gap-1 mt-0.5 flex-wrap">
                          {saisons.map((s) => {
                            const cfg = SAISONS[s];
                            return (
                              <span
                                key={s}
                                className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                                style={{ backgroundColor: cfg.colorLight, color: cfg.colorDark }}
                              >
                                {cfg.emoji} {cfg.label}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Badge méconnu */}
                      {champignon.categorie === "rare" && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 font-medium shrink-0 hidden sm:inline">
                          Méconnu
                        </span>
                      )}

                      {/* Barre de mois compacte */}
                      <div className="hidden md:flex gap-0.5 shrink-0">
                        {[1,2,3,4,5,6,7,8,9,10,11,12].map((m) => {
                          const dispo = champignon.mois.includes(m);
                          return (
                            <div
                              key={m}
                              className="w-2 h-4 rounded-sm"
                              style={dispo && primarySaison
                                ? { backgroundColor: primarySaison.color }
                                : { backgroundColor: "#f3f4f6" }
                              }
                            />
                          );
                        })}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
