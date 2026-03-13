import Link from "next/link";
import { legumes, MOIS_LABELS, SAISONS, getSaisonDuMois } from "@/lib/legumes";

export default function CalendrierPage() {
  const moisActuel = new Date().getMonth() + 1;

  // Trier : communs d'abord, puis par nombre de mois dispo (décroissant)
  const legumesTries = [...legumes].sort((a, b) => {
    if (a.categorie !== b.categorie)
      return a.categorie === "commun" ? -1 : 1;
    return b.mois.length - a.mois.length;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-stone-800 px-8 py-12 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-2">
            📅 Calendrier des saisons
          </h1>
          <p className="text-stone-400">
            Tous les légumes, mois par mois — France
          </p>
        </div>
        <div className="absolute right-0 top-0 w-64 h-64 rounded-full opacity-5 bg-white translate-x-20 -translate-y-20" />
      </div>

      <div className="px-8 py-8 overflow-x-auto">
        {/* Légende saisons */}
        <div className="flex gap-4 mb-6 flex-wrap">
          {(["printemps", "ete", "automne", "hiver"] as const).map((s) => {
            const cfg = SAISONS[s];
            return (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: cfg.color }}
                />
                <span className="text-sm text-stone-600">
                  {cfg.emoji} {cfg.label}
                </span>
              </div>
            );
          })}
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-stone-100 border border-stone-200" />
            <span className="text-sm text-stone-400">Hors saison</span>
          </div>
        </div>

        <div>
          {/* En-tête mois */}
          <div className="flex items-center mb-1">
            <div className="w-32 shrink-0" />
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
              const isCurrentMonth = m === moisActuel;
              return (
                <div
                  key={m}
                  className={`w-8 shrink-0 text-center text-xs font-semibold py-1.5 rounded-t ${
                    isCurrentMonth
                      ? "bg-stone-800 text-white"
                      : "text-stone-500"
                  }`}
                >
                  {MOIS_LABELS[m]}
                </div>
              );
            })}
          </div>

          {/* Séparateur courants / méconnus */}
          {legumesTries.map((legume, idx) => {
            const prevLegume = legumesTries[idx - 1];
            const showSeparator =
              idx > 0 &&
              legume.categorie === "rare" &&
              prevLegume?.categorie === "commun";

            return (
              <div key={legume.slug}>
                {showSeparator && (
                  <div className="flex items-center gap-3 my-3">
                    <div className="flex-1 border-t border-stone-200" />
                    <span className="text-xs font-semibold px-3 py-1 bg-violet-50 text-violet-600 rounded-full border border-violet-100">
                      🔍 Légumes méconnus
                    </span>
                    <div className="flex-1 border-t border-stone-200" />
                  </div>
                )}

                <div className="flex items-center mb-0.5 group">
                  {/* Nom légume */}
                  <Link
                    href={`/legumes/${legume.slug}`}
                    className="w-32 shrink-0 flex items-center gap-1.5 pr-2 hover:opacity-70 transition-opacity"
                  >
                    <span className="text-base">{legume.emoji}</span>
                    <span className="text-xs font-medium text-stone-700 truncate">
                      {legume.nom}
                    </span>
                  </Link>

                  {/* Cellules mois */}
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                    const dispo = legume.mois.includes(m);
                    const saison = getSaisonDuMois(m);
                    const cfg = SAISONS[saison];
                    const isCurrentMonth = m === moisActuel;

                    return (
                      <div
                        key={m}
                        className={`w-8 shrink-0 h-6 rounded transition-all ${
                          isCurrentMonth ? "ring-2 ring-stone-800 ring-offset-1" : ""
                        }`}
                        style={
                          dispo
                            ? { backgroundColor: cfg.color }
                            : { backgroundColor: "#f3f4f6" }
                        }
                        title={
                          dispo
                            ? `${legume.nom} — ${MOIS_LABELS[m]}`
                            : `${legume.nom} — hors saison en ${MOIS_LABELS[m]}`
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
  );
}
