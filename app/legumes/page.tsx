"use client";

import { useState } from "react";
import { legumes } from "@/lib/legumes";
import LegumeCard from "@/components/legumes/LegumeCard";
import { Search } from "lucide-react";

type Filtre = "tous" | "commun" | "rare";

export default function LegumesPage() {
  const [filtre, setFiltre] = useState<Filtre>("tous");
  const [recherche, setRecherche] = useState("");

  const filtres: { value: Filtre; label: string; count: number }[] = [
    { value: "tous", label: "Tous", count: legumes.length },
    {
      value: "commun",
      label: "Courants",
      count: legumes.filter((l) => l.categorie === "commun").length,
    },
    {
      value: "rare",
      label: "Méconnus",
      count: legumes.filter((l) => l.categorie === "rare").length,
    },
  ];

  const legumesFiltres = legumes.filter((l) => {
    const matchFiltre = filtre === "tous" || l.categorie === filtre;
    const matchRecherche =
      recherche === "" ||
      l.nom.toLowerCase().includes(recherche.toLowerCase());
    return matchFiltre && matchRecherche;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-stone-800 px-8 py-12 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-2">
            🥦 Tous les légumes
          </h1>
          <p className="text-stone-400">
            {legumes.length} légumes de saison référencés pour la France
          </p>
        </div>
        <div className="absolute right-0 top-0 w-64 h-64 rounded-full opacity-5 bg-white translate-x-20 -translate-y-20" />
      </div>

      <div className="px-8 py-8 max-w-6xl">
        {/* Barre de recherche + filtres */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Recherche */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Rechercher un légume..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-800 placeholder:text-stone-400 text-sm focus:outline-none focus:ring-2 focus:ring-stone-300"
            />
          </div>

          {/* Filtres */}
          <div className="flex gap-2">
            {filtres.map((f) => (
              <button
                key={f.value}
                onClick={() => setFiltre(f.value)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  filtre === f.value
                    ? "bg-stone-800 text-white"
                    : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
                }`}
              >
                {f.label}
                <span
                  className={`ml-1.5 text-xs ${
                    filtre === f.value ? "text-stone-300" : "text-stone-400"
                  }`}
                >
                  {f.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Résultats */}
        {legumesFiltres.length === 0 ? (
          <div className="text-center py-20 text-stone-400">
            <p className="text-4xl mb-3">🔍</p>
            <p>Aucun légume trouvé pour &ldquo;{recherche}&rdquo;</p>
          </div>
        ) : (
          <>
            <p className="text-stone-500 text-sm mb-4">
              {legumesFiltres.length} légume{legumesFiltres.length > 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {legumesFiltres.map((l) => (
                <LegumeCard key={l.slug} legume={l} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
