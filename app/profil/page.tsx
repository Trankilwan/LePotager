"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, EyeOff, Eye, Mail, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/lib/UserContext";
import { produits as allProduitsData } from "@/lib/produits";

type Tab = "favoris" | "masques";

export default function ProfilPage() {
  const router = useRouter();
  const { user, loading, favorites, hidden, toggleFavorite, toggleHidden } = useUser();
  const [activeTab, setActiveTab] = useState<Tab>("favoris");

  // Redirection si non connecté
  if (!loading && !user) {
    router.push("/auth/login");
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center text-stone-400">
          <div className="text-4xl mb-3 animate-spin">🌿</div>
          <p className="text-sm">Chargement...</p>
        </div>
      </div>
    );
  }

  const allProduits = allProduitsData;

  const produitsFavoris = allProduits.filter((p) => favorites.includes(p.slug));
  const produitsMasques = allProduits.filter((p) => hidden.includes(p.slug));

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-stone-900 to-stone-800 px-5 py-8 md:px-10 md:py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-stone-400 hover:text-stone-200 text-sm mb-6 transition-colors"
        >
          <ArrowLeft size={15} />
          Retour à l&apos;accueil
        </Link>

        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {user?.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{user?.username}</h1>
            <div className="flex items-center gap-1.5 text-stone-400 text-sm mt-1">
              <Mail size={13} />
              <span>{user?.email}</span>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="flex gap-4 mt-6">
          <div className="bg-white/10 rounded-xl px-4 py-3 text-center">
            <p className="text-2xl font-bold text-white">{favorites.length}</p>
            <p className="text-stone-400 text-xs mt-0.5">Favoris</p>
          </div>
          <div className="bg-white/10 rounded-xl px-4 py-3 text-center">
            <p className="text-2xl font-bold text-white">{hidden.length}</p>
            <p className="text-stone-400 text-xs mt-0.5">Masqués</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 md:px-10 pt-6">
        <div className="flex gap-2 bg-stone-200 rounded-xl p-1 w-fit">
          <button
            onClick={() => setActiveTab("favoris")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
              activeTab === "favoris"
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            <Heart size={14} fill={activeTab === "favoris" ? "#ef4444" : "none"} className={activeTab === "favoris" ? "text-red-500" : ""} />
            Mes favoris ({favorites.length})
          </button>
          <button
            onClick={() => setActiveTab("masques")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
              activeTab === "masques"
                ? "bg-white text-stone-900 shadow-sm"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            <EyeOff size={14} />
            Masqués ({hidden.length})
          </button>
        </div>
      </div>

      {/* Contenu */}
      <div className="px-5 md:px-10 py-6">
        {activeTab === "favoris" && (
          <>
            {produitsFavoris.length === 0 ? (
              <div className="text-center py-16 text-stone-400">
                <div className="text-4xl mb-3">❤️</div>
                <p className="font-medium">Aucun favori pour l&apos;instant</p>
                <p className="text-sm mt-1">
                  Survolez une carte produit et cliquez sur ❤️ pour l&apos;ajouter à vos favoris.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {produitsFavoris.map((p) => (
                  <div
                    key={p.slug}
                    className="bg-white rounded-2xl border border-stone-200 p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <span className="text-3xl">{p.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/${p.type}s/${p.slug}`}
                        className="font-semibold text-stone-800 hover:text-green-700 transition-colors block truncate"
                      >
                        {p.nom}
                      </Link>
                      <p className="text-xs text-stone-400 capitalize">{p.type}</p>
                    </div>
                    <button
                      onClick={() => toggleFavorite(p.slug)}
                      title="Retirer des favoris"
                      className="w-8 h-8 rounded-lg bg-red-50 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all duration-150 shrink-0"
                    >
                      <Heart size={14} fill="currentColor" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "masques" && (
          <>
            {produitsMasques.length === 0 ? (
              <div className="text-center py-16 text-stone-400">
                <div className="text-4xl mb-3">🙈</div>
                <p className="font-medium">Aucun produit masqué</p>
                <p className="text-sm mt-1">
                  Survolez une carte produit et cliquez sur 🙈 pour le masquer de votre vue.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {produitsMasques.map((p) => (
                  <div
                    key={p.slug}
                    className="bg-white rounded-2xl border border-stone-200 p-4 flex items-center gap-3 shadow-sm opacity-60 hover:opacity-100 transition-opacity"
                  >
                    <span className="text-3xl grayscale">{p.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/${p.type}s/${p.slug}`}
                        className="font-semibold text-stone-700 hover:text-green-700 transition-colors block truncate"
                      >
                        {p.nom}
                      </Link>
                      <p className="text-xs text-stone-400 capitalize">{p.type}</p>
                    </div>
                    <button
                      onClick={() => toggleHidden(p.slug)}
                      title="Remettre ce produit visible"
                      className="w-8 h-8 rounded-lg bg-stone-100 text-stone-500 hover:bg-green-500 hover:text-white flex items-center justify-center transition-all duration-150 shrink-0"
                    >
                      <Eye size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
