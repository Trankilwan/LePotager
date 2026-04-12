import { notFound } from "next/navigation";
import Link from "next/link";
import {
  champignons,
  getProduitBySlug,
  getSaisonsProduit,
  SAISONS,
  MOIS_LABELS,
  MOIS_FULL,
} from "@/lib/produits";
import { ChevronLeft, UtensilsCrossed } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return champignons.map((f) => ({ slug: f.slug }));
}

export default async function ChampignonPage({ params }: Props) {
  const { slug } = await params;
  const champignon = getProduitBySlug(slug);

  if (!champignon || champignon.type !== "champignon") notFound();

  const saisons = getSaisonsProduit(champignon);
  const primarySaison = saisons[0] ? SAISONS[saisons[0]] : null;

  const moisDispoLabels = champignon.mois
    .sort((a, b) => a - b)
    .map((m) => MOIS_FULL[m])
    .join(", ");

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div
        className={`px-5 py-8 md:px-8 md:py-12 relative overflow-hidden ${
          primarySaison ? `bg-gradient-to-br ${primarySaison.gradient}` : "bg-stone-800"
        }`}
      >
        <Link
          href="/champignons"
          className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-4 md:mb-6 transition-colors"
        >
          <ChevronLeft size={16} />
          Tous les champignons
        </Link>

        <div className="flex items-start gap-4 md:gap-6 relative z-10">
          <span className="text-5xl md:text-7xl">{champignon.emoji}</span>
          <div>
            <div className="flex items-center gap-2 md:gap-3 mb-2">
              <h1 className="text-2xl md:text-4xl font-bold text-white">{champignon.nom}</h1>
              {champignon.categorie === "rare" && (
                <span className="bg-white/20 text-white text-xs font-medium px-2 py-0.5 rounded-full shrink-0">
                  Méconnu
                </span>
              )}
            </div>
            <div className="flex gap-2 flex-wrap">
              {saisons.map((s) => {
                const sc = SAISONS[s];
                return (
                  <Link
                    key={s}
                    href={`/saisons/${s}`}
                    className="bg-white/20 hover:bg-white/30 text-white text-xs md:text-sm font-medium px-2.5 md:px-3 py-1 rounded-full transition-colors"
                  >
                    {sc.emoji} {sc.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-48 h-48 md:w-72 md:h-72 rounded-full opacity-10 bg-white translate-x-16 -translate-y-16 md:translate-x-24 md:-translate-y-24" />
      </div>

      <div className="px-4 md:px-8 py-6 md:py-10 max-w-4xl">
        <div className="flex flex-col md:grid md:grid-cols-3 gap-6 md:gap-8">

          {/* Calendrier disponibilité — en premier sur mobile */}
          <div className="md:col-start-3 md:row-start-1 space-y-4 md:space-y-6">
            <div className="bg-white rounded-2xl border border-stone-200 p-4 md:p-5">
              <h3 className="font-semibold text-stone-800 mb-3 md:mb-4">
                📅 Disponibilité
              </h3>
              <p className="text-xs text-stone-500 mb-3">{moisDispoLabels}</p>
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                  const dispo = champignon.mois.includes(m);
                  return (
                    <div key={m} className="flex flex-col items-center gap-0.5">
                      <div
                        className="w-full h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                        style={
                          dispo && primarySaison
                            ? { backgroundColor: primarySaison.color, color: "white" }
                            : { backgroundColor: "#f3f4f6", color: "#9ca3af" }
                        }
                      >
                        {MOIS_LABELS[m]}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 p-4 md:p-5 space-y-3">
              <h3 className="font-semibold text-stone-800">Infos</h3>
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Catégorie</span>
                  <span className="font-medium text-stone-700">
                    {champignon.categorie === "commun" ? "Courant" : "Méconnu"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Mois dispo</span>
                  <span className="font-medium text-stone-700">{champignon.mois.length} mois/an</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Saisons</span>
                  <span className="font-medium text-stone-700">
                    {saisons.map((s) => SAISONS[s].emoji).join(" ")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne principale */}
          <div className="md:col-span-2 md:row-start-1 space-y-6 md:space-y-8">
            <section>
              <h2 className="text-base md:text-lg font-semibold text-stone-800 mb-2 md:mb-3">À propos</h2>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed">{champignon.description}</p>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <UtensilsCrossed size={18} className="text-stone-600" />
                <h2 className="text-base md:text-lg font-semibold text-stone-800">Idées recettes</h2>
              </div>
              <div className="space-y-3">
                {champignon.recettes.map((r, i) => (
                  <a key={i} href={r.lienRecherche} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-white border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all group">
                    <span className="text-xl md:text-2xl shrink-0">{r.type === 'cru' ? '🥗' : r.type === 'soupe' ? '🥣' : r.type === 'rôti' ? '🥘' : r.type === 'mijoté' ? '🍲' : '🍰'}</span>
                    <div className="flex-1">
                       <span className="block text-stone-800 font-medium text-sm md:text-base group-hover:text-stone-900 mb-0.5">{r.nom}</span>
                       <span className="inline-block text-[10px] uppercase font-bold text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded">{r.type}</span>
                    </div>
                    <span className="text-stone-300 group-hover:text-stone-500 shrink-0 font-medium text-lg">→</span>
                  </a>
                ))}
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
}
