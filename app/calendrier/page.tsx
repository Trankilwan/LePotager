import Link from "next/link";
import { produits, MOIS_LABELS, SAISONS, getSaisonDuMois } from "@/lib/produits";

export default function CalendrierPage() {
  const moisActuel = new Date().getMonth() + 1;

  const typeOrder = { legume: 1, fruit: 2, champignon: 3 };
  const produitsTries = [...produits].sort((a, b) => {
    if (a.type !== b.type) return typeOrder[a.type] - typeOrder[b.type];
    if (a.categorie !== b.categorie) return a.categorie === "commun" ? -1 : 1;
    return b.mois.length - a.mois.length;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-stone-800 px-5 py-8 md:px-8 md:py-12 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-1 md:mb-2">
            📅 Calendrier des saisons
          </h1>
          <p className="text-stone-400 text-sm md:text-base">
            Tous les fruits et légumes, mois par mois — France
          </p>
        </div>
        <div className="absolute right-0 top-0 w-48 h-48 rounded-full opacity-5 bg-white translate-x-16 -translate-y-16" />
      </div>

      <div className="px-4 md:px-8 py-6 md:py-8">
        {/* Légende saisons */}
        <div className="flex gap-3 md:gap-4 mb-5 md:mb-6 flex-wrap">
          {(["printemps", "ete", "automne", "hiver"] as const).map((s) => {
            const cfg = SAISONS[s];
            return (
              <div key={s} className="flex items-center gap-1.5">
                <div className="w-3 h-3 md:w-4 md:h-4 rounded" style={{ backgroundColor: cfg.color }} />
                <span className="text-xs md:text-sm text-stone-600">{cfg.emoji} {cfg.label}</span>
              </div>
            );
          })}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded bg-stone-100 border border-stone-200" />
            <span className="text-xs md:text-sm text-stone-400">Hors saison</span>
          </div>
        </div>

        {/* Hint scroll sur mobile */}
        <p className="md:hidden text-xs text-stone-400 mb-3 flex items-center gap-1">
          ← Faites défiler horizontalement →
        </p>

        {/* Grille — scrollable horizontalement sur mobile */}
        <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
          <div className="min-w-[520px]">
            {/* En-tête mois */}
            <div className="flex items-center mb-1">
              <div className="w-32 shrink-0" />
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                const isCurrentMonth = m === moisActuel;
                return (
                  <div
                    key={m}
                    className={`w-7 md:w-8 shrink-0 text-center text-xs font-semibold py-1.5 rounded-t ${
                      isCurrentMonth ? "bg-stone-800 text-white" : "text-stone-500"
                    }`}
                  >
                    {MOIS_LABELS[m]}
                  </div>
                );
              })}
            </div>

            {produitsTries.map((produit, idx) => {
              const prevProduit = produitsTries[idx - 1];
              
              const isFirstFruit = produit.type === "fruit" && prevProduit?.type === "legume";
              const isFirstChampignon = produit.type === "champignon" && prevProduit?.type !== "champignon";
              const showCatSeparator =
                idx > 0 &&
                produit.type === prevProduit?.type &&
                produit.categorie === "rare" &&
                prevProduit?.categorie === "commun";

              return (
                <div key={produit.slug}>
                  {isFirstFruit && (
                     <div className="flex items-center gap-3 mt-8 mb-4">
                       <h2 className="text-xl font-bold text-stone-800">🍎 Fruits</h2>
                       <div className="flex-1 border-t border-stone-200" />
                     </div>
                  )}

                  {isFirstChampignon && (
                     <div className="flex items-center gap-3 mt-8 mb-4">
                       <h2 className="text-xl font-bold text-stone-800">🍄 Champignons</h2>
                       <div className="flex-1 border-t border-stone-200" />
                     </div>
                  )}

                  {idx === 0 && produit.type === "legume" && (
                    <div className="flex items-center gap-3 mt-2 mb-4">
                      <h2 className="text-xl font-bold text-stone-800">🥦 Légumes</h2>
                      <div className="flex-1 border-t border-stone-200" />
                    </div>
                  )}

                  {showCatSeparator && (
                    <div className="flex items-center gap-3 my-3">
                      <div className="flex-1 border-t border-stone-200" />
                      <span className="text-xs font-semibold px-2.5 py-1 bg-violet-50 text-violet-600 rounded-full border border-violet-100 whitespace-nowrap">
                        🔍 Méconnus
                      </span>
                      <div className="flex-1 border-t border-stone-200" />
                    </div>
                  )}

                  <div className="flex items-center mb-0.5 group">
                    {/* Nom produit */}
                    <Link
                      href={`/${produit.type}s/${produit.slug}`}
                      className="w-32 shrink-0 flex items-center gap-1 md:gap-1.5 pr-1 md:pr-2 hover:opacity-70 transition-opacity"
                    >
                      <span className="text-sm md:text-base">{produit.emoji}</span>
                      <span className="text-xs font-medium text-stone-700 truncate">
                        {produit.nom}
                      </span>
                    </Link>

                    {/* Cellules mois */}
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                      const dispo = produit.mois.includes(m);
                      const saison = getSaisonDuMois(m);
                      const cfg = SAISONS[saison];
                      const isCurrentMonth = m === moisActuel;

                      return (
                        <div
                          key={m}
                          className={`w-7 md:w-8 shrink-0 h-5 md:h-6 rounded transition-all ${
                            isCurrentMonth ? "ring-2 ring-stone-800 ring-offset-1" : ""
                          }`}
                          style={
                            dispo
                              ? { backgroundColor: cfg.color }
                              : { backgroundColor: "#f3f4f6" }
                          }
                          title={
                            dispo
                              ? `${produit.nom} — ${MOIS_LABELS[m]}`
                              : `${produit.nom} — hors saison en ${MOIS_LABELS[m]}`
                          }
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
