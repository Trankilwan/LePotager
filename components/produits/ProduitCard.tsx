"use client";

import Link from "next/link";
import clsx from "clsx";
import { Heart, EyeOff } from "lucide-react";
import { SAISONS, MOIS_LABELS, getSaisonsProduit } from "@/lib/produits";
import type { Produit } from "@/lib/types";
import { useUser } from "@/lib/UserContext";

interface Props {
  produit: Produit;
  highlight?: boolean; // produit de saison actuelle
}

export default function ProduitCard({ produit, highlight = false }: Props) {
  const saisons = getSaisonsProduit(produit);
  const primarySaison = saisons[0] ? SAISONS[saisons[0]] : null;
  const { user, favorites, hidden, toggleFavorite, toggleHidden } = useUser();

  // Ne pas afficher si l'utilisateur a masqué ce produit
  if (user && hidden.includes(produit.slug)) return null;

  const isFav = favorites.includes(produit.slug);

  return (
    <div className="relative group">
      <Link
        href={`/${produit.type}s/${produit.slug}`}
        className={clsx(
          "block rounded-2xl p-5 border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
          highlight
            ? "bg-white border-stone-200 shadow-sm"
            : "bg-white border-stone-100 shadow-sm hover:border-stone-200"
        )}
      >
        <div className="flex items-start justify-between mb-3">
          <span className="text-4xl">{produit.emoji}</span>
          <div className="flex flex-col items-end gap-1">
            {produit.categorie === "rare" && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                Méconnu
              </span>
            )}
            <span className={clsx(
              "text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded",
              produit.type === "fruit" ? "bg-rose-50 text-rose-600" :
              produit.type === "champignon" ? "bg-amber-50 text-amber-700" :
              "bg-emerald-50 text-emerald-700"
            )}>
              {produit.type}
            </span>
          </div>
        </div>

        <h3 className="font-semibold text-stone-800 group-hover:text-stone-900 mb-2">
          {produit.nom}
        </h3>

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

        <div className="flex gap-0.5 flex-wrap">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => {
            const dispo = produit.mois.includes(m);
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

      {/* Boutons favoris / masquer — visibles uniquement si connecté */}
      {user && (
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {/* Favori */}
          <button
            onClick={(e) => { e.preventDefault(); toggleFavorite(produit.slug); }}
            title={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
            className={clsx(
              "w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-150 shadow-md",
              isFav
                ? "bg-red-500 text-white hover:bg-red-400"
                : "bg-white/90 text-stone-400 hover:text-red-500 hover:bg-white"
            )}
          >
            <Heart size={13} fill={isFav ? "currentColor" : "none"} />
          </button>
          {/* Masquer */}
          <button
            onClick={(e) => { e.preventDefault(); toggleHidden(produit.slug); }}
            title="Masquer ce produit"
            className="w-7 h-7 rounded-lg bg-white/90 text-stone-400 hover:text-stone-700 hover:bg-white flex items-center justify-center transition-all duration-150 shadow-md"
          >
            <EyeOff size={13} />
          </button>
        </div>
      )}
    </div>
  );
}
