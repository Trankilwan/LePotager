import { notFound } from "next/navigation";
import Link from "next/link";
import {
  legumes,
  getLegumeBySlug,
  getSaisonsLegume,
  SAISONS,
  MOIS_LABELS,
  MOIS_FULL,
} from "@/lib/legumes";
import { ChevronLeft, UtensilsCrossed } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return legumes.map((l) => ({ slug: l.slug }));
}

export default async function LegumePage({ params }: Props) {
  const { slug } = await params;
  const legume = getLegumeBySlug(slug);

  if (!legume) notFound();

  const saisons = getSaisonsLegume(legume);
  const primarySaison = saisons[0] ? SAISONS[saisons[0]] : null;

  // Mois sous forme de texte lisible
  const moisDispoLabels = legume.mois
    .sort((a, b) => a - b)
    .map((m) => MOIS_FULL[m])
    .join(", ");

  return (
    <div className="min-h-screen">
      {/* Header avec gradient de la saison principale */}
      <div
        className={`px-8 py-12 relative overflow-hidden ${
          primarySaison
            ? `bg-gradient-to-br ${primarySaison.gradient}`
            : "bg-stone-800"
        }`}
      >
        <Link
          href="/legumes"
          className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-sm mb-6 transition-colors"
        >
          <ChevronLeft size={16} />
          Tous les légumes
        </Link>

        <div className="flex items-start gap-6 relative z-10">
          <span className="text-7xl">{legume.emoji}</span>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-bold text-white">{legume.nom}</h1>
              {legume.categorie === "rare" && (
                <span className="bg-white/20 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                  Méconnu
                </span>
              )}
            </div>
            {/* Saisons */}
            <div className="flex gap-2 flex-wrap">
              {saisons.map((s) => {
                const sc = SAISONS[s];
                return (
                  <Link
                    key={s}
                    href={`/saisons/${s}`}
                    className="bg-white/20 hover:bg-white/30 text-white text-sm font-medium px-3 py-1 rounded-full transition-colors"
                  >
                    {sc.emoji} {sc.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-72 h-72 rounded-full opacity-10 bg-white translate-x-24 -translate-y-24" />
      </div>

      <div className="px-8 py-10 max-w-4xl">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="md:col-span-2 space-y-8">
            {/* Description */}
            <section>
              <h2 className="text-lg font-semibold text-stone-800 mb-3">À propos</h2>
              <p className="text-stone-600 leading-relaxed">{legume.description}</p>
            </section>

            {/* Recettes */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <UtensilsCrossed size={18} className="text-stone-600" />
                <h2 className="text-lg font-semibold text-stone-800">
                  Idées recettes
                </h2>
              </div>
              <div className="space-y-2">
                {legume.recettes.map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100"
                  >
                    <span className="text-lg">🍽️</span>
                    <span className="text-stone-700 font-medium">{r}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar droite */}
          <div className="space-y-6">
            {/* Calendrier des mois */}
            <div className="bg-white rounded-2xl border border-stone-200 p-5">
              <h3 className="font-semibold text-stone-800 mb-4">
                📅 Disponibilité
              </h3>
              <p className="text-xs text-stone-500 mb-3">{moisDispoLabels}</p>
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
                  const dispo = legume.mois.includes(m);
                  return (
                    <div
                      key={m}
                      className="flex flex-col items-center gap-0.5"
                    >
                      <div
                        className="w-full h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors"
                        style={
                          dispo && primarySaison
                            ? {
                                backgroundColor: primarySaison.color,
                                color: "white",
                              }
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

            {/* Infos */}
            <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-3">
              <h3 className="font-semibold text-stone-800">Infos</h3>
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Catégorie</span>
                  <span className="font-medium text-stone-700 capitalize">
                    {legume.categorie === "commun" ? "Courant" : "Méconnu"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Mois dispo</span>
                  <span className="font-medium text-stone-700">
                    {legume.mois.length} mois/an
                  </span>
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
        </div>
      </div>
    </div>
  );
}
