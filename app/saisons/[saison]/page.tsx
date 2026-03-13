import { notFound } from "next/navigation";
import {
  SAISONS,
  getLegumesDeSaison,
  MOIS_LABELS,
} from "@/lib/legumes";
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
      <div className={`bg-gradient-to-br ${cfg.gradient} px-8 py-16 relative overflow-hidden`}>
        <div className="relative z-10">
          <p className="text-white/80 text-sm font-medium uppercase tracking-widest mb-2">
            Saison
          </p>
          <h1 className="text-5xl font-bold text-white mb-4">
            {cfg.emoji} {cfg.label}
          </h1>
          <p className="text-white/80 text-lg max-w-xl">
            <strong className="text-white">{tousLegumes.length} légumes</strong> sont disponibles
            au {cfg.label.toLowerCase()} en France.
            Mois de saison :{" "}
            {cfg.mois.map((m) => MOIS_LABELS[m]).join(", ")}.
          </p>
        </div>
        <div className="absolute right-0 top-0 w-72 h-72 rounded-full opacity-10 bg-white translate-x-24 -translate-y-24" />
      </div>

      <div className="px-8 py-10 max-w-6xl">
        {/* Légumes courants */}
        <section className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-stone-800">
              Légumes courants
            </h2>
            <p className="text-stone-500 text-sm mt-1">
              {communs.length} légumes populaires disponibles ce {saison === "ete" ? "cet" : "au"}{" "}
              {cfg.label.toLowerCase()}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {communs.map((l) => (
              <LegumeCard key={l.slug} legume={l} />
            ))}
          </div>
        </section>

        {/* Légumes méconnus */}
        {rares.length > 0 && (
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-stone-800">
                🔍 Légumes méconnus
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                {rares.length} légumes moins connus à découvrir ce {cfg.label.toLowerCase()}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
