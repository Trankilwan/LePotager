import Link from "next/link";
import {
  legumes,
  SAISONS,
  MOIS_FULL,
  getSaisonDuMois,
  getLegumesDesMois,
} from "@/lib/legumes";
import LegumeCard from "@/components/legumes/LegumeCard";
import { ChevronRight } from "lucide-react";

export default function HomePage() {
  const now = new Date();
  const moisActuel = now.getMonth() + 1; // 1-12
  const saisonActuelle = getSaisonDuMois(moisActuel);
  const cfg = SAISONS[saisonActuelle];
  const legumesDuMois = getLegumesDesMois(moisActuel);
  const communs = legumesDuMois.filter((l) => l.categorie === "commun");
  const rares = legumesDuMois.filter((l) => l.categorie === "rare");

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${cfg.gradient} px-8 py-16`}
      >
        <div className="relative z-10 max-w-2xl">
          <p className="text-white/80 font-medium text-sm uppercase tracking-widest mb-2">
            {MOIS_FULL[moisActuel]}
          </p>
          <h1 className="text-4xl font-bold text-white mb-4">
            {cfg.emoji} En ce moment,<br />
            mangez de saison&nbsp;!
          </h1>
          <p className="text-white/80 text-lg">
            <strong className="text-white">{legumesDuMois.length} légumes</strong> sont de saison
            ce mois-ci en France.
          </p>
        </div>

        {/* Decoration bubbles */}
        <div className="absolute right-0 top-0 w-64 h-64 rounded-full opacity-10 bg-white translate-x-20 -translate-y-20" />
        <div className="absolute right-20 bottom-0 w-40 h-40 rounded-full opacity-10 bg-white translate-y-10" />
      </div>

      <div className="px-8 py-10 max-w-6xl">
        {/* Légumes communs */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-stone-800">
                Légumes courants du mois
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                {communs.length} légumes populaires de saison
              </p>
            </div>
            <Link
              href={`/saisons/${saisonActuelle}`}
              className="flex items-center gap-1 text-sm font-medium text-stone-500 hover:text-stone-800 transition-colors"
            >
              Voir tout <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {communs.map((l) => (
              <LegumeCard key={l.slug} legume={l} highlight />
            ))}
          </div>
        </section>

        {/* Légumes méconnus */}
        {rares.length > 0 && (
          <section className="mb-12">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-stone-800">
                🔍 À découvrir ce mois-ci
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                Des légumes moins connus mais tout aussi délicieux
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {rares.map((l) => (
                <LegumeCard key={l.slug} legume={l} />
              ))}
            </div>
          </section>
        )}

        {/* Liens saisons */}
        <section>
          <h2 className="text-2xl font-bold text-stone-800 mb-6">
            Explorer par saison
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(["printemps", "ete", "automne", "hiver"] as const).map((s) => {
              const sc = SAISONS[s];
              const count = legumes.filter((l) =>
                l.mois.some((m) => sc.mois.includes(m))
              ).length;
              const isCurrentSeason = s === saisonActuelle;

              return (
                <Link
                  key={s}
                  href={`/saisons/${s}`}
                  className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${sc.gradient} group transition-all duration-200 hover:scale-105 hover:shadow-lg`}
                >
                  <div className="text-3xl mb-2">{sc.emoji}</div>
                  <div className="text-white font-bold text-lg">{sc.label}</div>
                  <div className="text-white/80 text-sm">{count} légumes</div>
                  {isCurrentSeason && (
                    <div className="absolute top-3 right-3 bg-white/20 rounded-full px-2 py-0.5 text-white text-xs font-medium">
                      Maintenant
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
