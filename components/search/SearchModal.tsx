"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { produits, SAISONS, getSaisonsProduit } from "@/lib/produits";
import { useSearch } from "./SearchContext";
import clsx from "clsx";

export default function SearchModal() {
  const { isOpen, close } = useSearch();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = query.trim().length === 0
    ? []
    : produits.filter((p) =>
        p.nom.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8);

  // Focus input à l'ouverture
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Reset sélection quand query change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Raccourci clavier Cmd+K / Ctrl+K
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        isOpen ? close() : useSearchOpen();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  function useSearchOpen() {
    // déclenché via le contexte, géré par les boutons
  }

  // Navigation clavier dans les résultats
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") { close(); return; }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    }
    if (e.key === "Enter" && results[selectedIndex]) {
      navigate(results[selectedIndex]);
    }
  }

  function navigate(produit: any) {
    router.push(`/${produit.type}s/${produit.slug}`);
    close();
  }

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        onClick={close}
      />

      {/* Modale */}
      <div className="fixed inset-x-4 top-[10%] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-lg z-50">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-100">
            <Search size={18} className="text-stone-400 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Rechercher un produit..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 text-base text-stone-800 placeholder:text-stone-400 bg-transparent outline-none"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-stone-400 hover:text-stone-600">
                <X size={16} />
              </button>
            )}
            <button
              onClick={close}
              className="text-stone-400 hover:text-stone-600 md:hidden"
            >
              <span className="text-sm">Annuler</span>
            </button>
            <kbd className="hidden md:inline-flex items-center gap-0.5 text-xs text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded">
              esc
            </kbd>
          </div>

          {/* Résultats */}
          {query.trim().length > 0 && (
            <div className="max-h-80 overflow-y-auto">
              {results.length === 0 ? (
                <div className="text-center py-10 text-stone-400">
                  <p className="text-2xl mb-2">🥲</p>
                  <p className="text-sm">Aucun produit trouvé pour &ldquo;{query}&rdquo;</p>
                </div>
              ) : (
                <ul className="py-2">
                  {results.map((produit, i) => {
                    const saisons = getSaisonsProduit(produit);
                    const isSelected = i === selectedIndex;
                    return (
                      <li key={produit.slug}>
                        <button
                          onClick={() => navigate(produit)}
                          onMouseEnter={() => setSelectedIndex(i)}
                          className={clsx(
                            "w-full flex items-center gap-3 px-4 py-3 transition-colors text-left",
                            isSelected ? "bg-stone-100" : "hover:bg-stone-50"
                          )}
                        >
                          <span className="text-2xl shrink-0">{produit.emoji}</span>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-stone-800 text-sm">{produit.nom} <span className="text-[10px] text-stone-400 font-normal uppercase">({produit.type})</span></p>
                            <div className="flex gap-1.5 mt-0.5 flex-wrap">
                              {saisons.map((s) => {
                                const cfg = SAISONS[s];
                                return (
                                  <span
                                    key={s}
                                    className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                                    style={{ backgroundColor: cfg.colorLight, color: cfg.colorDark }}
                                  >
                                    {cfg.emoji} {cfg.label}
                                  </span>
                                );
                              })}
                                {produit.categorie === "rare" && (
                                  <span className="text-xs px-1.5 py-0.5 rounded-full font-medium bg-violet-50 text-violet-700">
                                    Méconnu
                                  </span>
                                )}
                            </div>
                          </div>
                          <ArrowRight size={14} className={clsx("shrink-0 transition-opacity", isSelected ? "opacity-60" : "opacity-0")} />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}

          {/* Aide clavier — desktop */}
          {query.trim().length === 0 && (
            <div className="px-4 py-4 text-xs text-stone-400 flex items-center gap-4 hidden md:flex">
              <span><kbd className="bg-stone-100 px-1.5 py-0.5 rounded">↑↓</kbd> naviguer</span>
              <span><kbd className="bg-stone-100 px-1.5 py-0.5 rounded">↵</kbd> ouvrir</span>
              <span><kbd className="bg-stone-100 px-1.5 py-0.5 rounded">esc</kbd> fermer</span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
