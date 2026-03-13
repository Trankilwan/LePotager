import Link from "next/link";
import clsx from "clsx";
import { SAISONS, MOIS_LABELS, getSaisonsLegume } from "@/lib/legumes";
import type { Legume } from "@/lib/types";

interface Props {
  legume: Legume;
  highlight?: boolean; // légume de saison actuelle
}

export default function LegumeCard({ legume, highlight = false }: Props) {
  const saisons = getSaisonsLegume(legume);
  const primarySaison = saisons[0] ? SAISONS[saisons[0]] : null;

  return (
    <Link
      href={`/legumes/${legume.slug}`}
      className={clsx(
        "group block rounded-2xl p-5 border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
        highlight
          ? "bg-white border-stone-200 shadow-sm"
          : "bg-white border-stone-100 shadow-sm hover:border-stone-200"
      )}
    >
      {/* Emoji + badge catégorie */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-4xl">{legume.emoji}</span>
        {legume.categorie === "rare" && (
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
            Méconnu
          </span>
        )}
      </div>

      {/* Nom */}
      <h3 className="font-semibold text-stone-800 group-hover:text-stone-900 mb-1">
        {legume.nom}
      </h3>

      {/* Saisons badges */}
      <div className="flex flex-wrap gap-1 mb-3">
        {saisons.map((s) => {
          const cfg = SAISONS[s];
          return (
            <span
              key={s}
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{ backgroundColor: cfg.colorLight, color: cfg.colorDark }}
            >
              {cfg.emoji} {cfg.label}
            </span>
          );
        })}
      </div>

      {/* Mois disponibles */}
      <div className="flex gap-0.5 flex-wrap">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
          const dispo = legume.mois.includes(m);
          return (
            <span
              key={m}
              className={clsx(
                "text-xs px-1 py-0.5 rounded font-mono",
                dispo
                  ? "text-white font-semibold"
                  : "text-stone-300 bg-stone-50"
              )}
              style={dispo && primarySaison ? { backgroundColor: primarySaison.color } : {}}
            >
              {MOIS_LABELS[m]}
            </span>
          );
        })}
      </div>
    </Link>
  );
}
