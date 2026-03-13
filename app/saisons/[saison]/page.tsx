import { notFound } from "next/navigation";
import { SAISONS, getLegumesDeSaison, MOIS_LABELS } from "@/lib/legumes";
import type { Saison } from "@/lib/types";
import LegumeCard from "@/components/legumes/LegumeCard";

interface Props {
  params: Promise<{ saison: string }>;
}

export function generateStaticParams() {
  return [
    { saison: "printemps" },
    { saison: "ete" },
    { saison: "automne" },
    { saison: "hiver" },
  ];
}

export default async function SaisonPage({ params }: Props) {
  const { saison } = await params;

  if (!["printemps", "ete", "automne", "hiver"].includes(saison)) {
    notFound();
  }

  const s = saison as Saison;
  const cfg = SAISONS[s];
  const tousLegumes = getLegumesDeSaison(s);
  const communs = tousLegumes.filter((l) => l.categorie === "commun");
  const rares = tousLegumes.filter((l) => l.categorie === "rare");

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className={`bg-gradient-to-br ${cfg.gradient} px-5 py-10 md:px-8 md:py-16 relative overflow-hidden`}>
        <div className="relative z-10">
          <p className="text-white/80 text-xs md:text-sm font-medium uppercase tracking-widest mb-2">
            Saison
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            {cfg.emoji} {cfg.label}
          </h1>
          <p className="text-white/80 text-sm md:text-lg max-w-xl">
            <strong className="text-white">{tousLegumes.length} légumes</strong> disponibles
            au {cfg.label.toLowerCase()} — mois&nbsp;:&nbsp;
            {cfg.mois.map((m) => MOIS_LABELS[m]).join(", ")}.
          </p>
        </div>
        <div className="absolute right-0 top-0 w-48 h-48 md:w-72 md:h-72 rounded-full opacity-10 bg-white translate-x-16 -translate-y-16 md:translate-x-24 md:-translate-y-24" />
      </div>

      <div className="px-4 md:px-8 py-6 md:py-10 max-w-6xl">
        {/* Légumes courants */}
        <section className="mb-8 md:mb-12">
          <div className="mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-stone-800">
              Légumes courants
            </h2>
            <p className="text-stone-500 text-xs md:text-sm mt-0.5 md:mt-1">
              {communs.length} légumes populaires
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {communs.map((l) => (
              <LegumeCard key={l.slug} legume={l} />
            ))}
          </div>
        </section>

        {/* Légumes méconnus */}
        {rares.length > 0 && (
          <section>
            <div className="mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-stone-800">
                🔍 Légumes méconnus
              </h2>
              <p className="text-stone-500 text-xs md:text-sm mt-0.5 md:mt-1">
                {rares.length} légumes à redécouvrir
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {rares.map((l) => (
                <LegumeCard key={l.slug} legume={l} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
