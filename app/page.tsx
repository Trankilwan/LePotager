"use client";

import Link from "next/link";
import {
  SAISONS,
  MOIS_FULL,
  getSaisonDuMois,
  getProduitsDuMois,
} from "@/lib/produits";
import ProduitCard from "@/components/produits/ProduitCard";
import { ChevronRight } from "lucide-react";
import { useCountry } from "@/lib/CountryContext";
import { useUser } from "@/lib/UserContext";


export default function HomePage() {
  const { produits: countryProduits, countryMeta, loading } = useCountry();
  const { user } = useUser();

  const now = new Date();
  const moisActuel = now.getMonth() + 1;
  const saisonActuelle = getSaisonDuMois(moisActuel);
  const cfg = SAISONS[saisonActuelle];

  const produitsDuMois = getProduitsDuMois(moisActuel, countryProduits);
  const legumesDuMois = produitsDuMois.filter(p => p.type === "legume");
  const fruitsDuMois = produitsDuMois.filter(p => p.type === "fruit");

  const legumesCommun = legumesDuMois.filter((l) => l.categorie === "commun");
  const legumesRare = legumesDuMois.filter((l) => l.categorie === "rare");

  const fruitsCommun = fruitsDuMois.filter((f) => f.categorie === "commun");
  const fruitsRare = fruitsDuMois.filter((f) => f.categorie === "rare");

  const champignonsDuMois = produitsDuMois.filter(p => p.type === "champignon");
  const champignonsCommun = champignonsDuMois.filter(c => c.categorie === "commun");
  const champignonsRare = champignonsDuMois.filter(c => c.categorie === "rare");

  const countryLabel = countryMeta ? `${countryMeta.flag} ${countryMeta.name}` : "France";

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className={`relative overflow-hidden bg-gradient-to-br ${cfg.gradient} px-5 py-10 md:px-8 md:py-16`}>
        <div className="relative z-10 max-w-2xl">
          <p className="text-white/80 font-medium text-xs md:text-sm uppercase tracking-widest mb-2">
            {MOIS_FULL[moisActuel]}
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            {cfg.emoji} En ce moment,<br />
            mangez de saison&nbsp;!
          </h1>
          <p className="text-white/80 text-base md:text-lg">
            {loading ? (
              <span>Chargement des données locales...</span>
            ) : (
              <>
                <strong className="text-white">{produitsDuMois.length} produits</strong> sont de saison
                ce mois-ci en <strong className="text-white">{countryLabel}</strong>.
              </>
            )}
          </p>

          {/* Bouton S'inscrire — visible uniquement si non connecté */}
          {!user && !loading && (
            <div className="flex gap-3 mt-5">
              <Link
                href="/auth/register"
                id="btn-hero-register"
                className="inline-flex items-center gap-2 bg-white text-green-800 font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-green-50 transition-all duration-150 shadow-lg hover:shadow-xl hover:scale-105"
              >
                🌱 S&apos;inscrire gratuitement
              </Link>
              <Link
                href="/auth/login"
                id="btn-hero-login"
                className="inline-flex items-center gap-2 bg-white/20 text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-white/30 transition-all duration-150"
              >
                Se connecter
              </Link>
            </div>
          )}
        </div>
        <div className="absolute right-0 top-0 w-48 h-48 md:w-64 md:h-64 rounded-full opacity-10 bg-white translate-x-16 -translate-y-16 md:translate-x-20 md:-translate-y-20" />
        <div className="absolute right-10 bottom-0 w-28 h-28 md:w-40 md:h-40 rounded-full opacity-10 bg-white translate-y-8 md:translate-y-10" />
      </div>

      <div className="px-4 md:px-8 py-6 md:py-10 max-w-6xl space-y-8 md:space-y-12">

        {loading ? (
          <div className="flex items-center justify-center py-16 text-stone-400">
            <div className="text-center">
              <div className="text-4xl mb-3 animate-spin">🌍</div>
              <p className="text-sm">Détection de votre localisation...</p>
            </div>
          </div>
        ) : (
          <>
            {/* LÉGUMES */}
            {legumesDuMois.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-stone-800">
                      Légumes du mois
                    </h2>
                    <p className="text-stone-500 text-xs md:text-sm mt-0.5 md:mt-1">
                      {legumesDuMois.length} légumes de saison
                    </p>
                  </div>
                  <Link
                    href={`/saisons/${saisonActuelle}`}
                    className="flex items-center gap-1 text-sm font-medium text-stone-500 hover:text-stone-800 transition-colors shrink-0"
                  >
                    Voir saison <ChevronRight size={16} />
                  </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 mb-4">
                  {legumesCommun.map((l) => (
                    <ProduitCard key={l.slug} produit={l} highlight />
                  ))}
                </div>

                {legumesRare.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3 mt-6">
                      À découvrir
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                      {legumesRare.map((l) => (
                        <ProduitCard key={l.slug} produit={l} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* FRUITS */}
            {fruitsDuMois.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-stone-800">
                      Fruits du mois
                    </h2>
                    <p className="text-stone-500 text-xs md:text-sm mt-0.5 md:mt-1">
                      {fruitsDuMois.length} fruits de saison
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 mb-4">
                  {fruitsCommun.map((f) => (
                    <ProduitCard key={f.slug} produit={f} highlight />
                  ))}
                </div>

                {fruitsRare.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3 mt-6">
                      À découvrir
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                      {fruitsRare.map((f) => (
                        <ProduitCard key={f.slug} produit={f} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CHAMPIGNONS */}
            {champignonsDuMois.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-stone-800">
                      Champignons du mois
                    </h2>
                    <p className="text-stone-500 text-xs md:text-sm mt-0.5 md:mt-1">
                      {champignonsDuMois.length} champignons de saison
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 mb-4">
                  {champignonsCommun.map((c) => (
                    <ProduitCard key={c.slug} produit={c} highlight />
                  ))}
                </div>

                {champignonsRare.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-3 mt-6">
                      À découvrir
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                      {champignonsRare.map((c) => (
                        <ProduitCard key={c.slug} produit={c} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Message si aucun produit ce mois */}
            {produitsDuMois.length === 0 && (
              <div className="text-center py-16 text-stone-400">
                <p className="text-4xl mb-3">🌍</p>
                <p className="font-medium">Aucun produit trouvé pour {countryLabel} ce mois-ci.</p>
                <p className="text-sm mt-1">Les données de ce pays sont en cours d&apos;enrichissement.</p>
              </div>
            )}

            {/* Liens saisons */}
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-stone-800 mb-4 md:mb-6">
                Explorer par saison
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {(["printemps", "ete", "automne", "hiver"] as const).map((s) => {
                  const sc = SAISONS[s];
                  const count = countryProduits.filter((p) =>
                    p.mois.some((m) => sc.mois.includes(m))
                  ).length;
                  const isCurrentSeason = s === saisonActuelle;

                  return (
                    <Link
                      key={s}
                      href={`/saisons/${s}`}
                      className={`relative overflow-hidden rounded-2xl p-4 md:p-6 bg-gradient-to-br ${sc.gradient} group transition-all duration-200 hover:scale-105 hover:shadow-lg`}
                    >
                      <div className="text-2xl md:text-3xl mb-1 md:mb-2">{sc.emoji}</div>
                      <div className="text-white font-bold text-base md:text-lg">{sc.label}</div>
                      <div className="text-white/80 text-xs md:text-sm">{count} produits</div>
                      {isCurrentSeason && (
                        <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-white/20 rounded-full px-2 py-0.5 text-white text-xs font-medium">
                          Maintenant
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
