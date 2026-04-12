"use client";

import { useCountry } from "@/lib/CountryContext";
import { X, Check } from "lucide-react";
import { useEffect } from "react";

const COUNTRIES = [
  { code: "fr", flag: "🇫🇷", name: "France" },
  { code: "it", flag: "🇮🇹", name: "Italia" },
  { code: "es", flag: "🇪🇸", name: "España" },
  { code: "de", flag: "🇩🇪", name: "Deutschland" },
  { code: "gb", flag: "🇬🇧", name: "United Kingdom" },
  { code: "ma", flag: "🇲🇦", name: "Maroc" },
  { code: "mx", flag: "🇲🇽", name: "México" },
  { code: "br", flag: "🇧🇷", name: "Brasil" },
  { code: "in", flag: "🇮🇳", name: "India" },
  { code: "jp", flag: "🇯🇵", name: "日本" },
];

interface CountrySelectorProps {
  onClose: () => void;
}

export default function CountrySelector({ onClose }: CountrySelectorProps) {
  const { countryCode, setCountryCode } = useCountry();

  // Fermer avec Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function handleSelect(code: string) {
    setCountryCode(code);
    onClose();
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.65)" }}
      onClick={onClose}
    >
      {/* Panneau */}
      <div
        className="relative w-full max-w-sm bg-stone-900 border border-stone-700 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-700/60">
          <div>
            <h2 className="text-sm font-bold text-white">Choisir un pays</h2>
            <p className="text-xs text-stone-400 mt-0.5">
              Les produits de saison s&apos;adapteront à votre sélection
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {/* Liste des pays */}
        <div className="p-3 max-h-[60vh] overflow-y-auto">
          <div className="space-y-1">
            {COUNTRIES.map((c) => {
              const isSelected = c.code === countryCode;
              return (
                <button
                  key={c.code}
                  onClick={() => handleSelect(c.code)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isSelected
                      ? "bg-emerald-600/20 text-emerald-400 border border-emerald-600/40"
                      : "text-stone-300 hover:bg-stone-800 hover:text-white border border-transparent"
                  }`}
                >
                  <span className="text-xl">{c.flag}</span>
                  <span className="flex-1 text-left">{c.name}</span>
                  {isSelected && (
                    <Check size={15} className="text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
