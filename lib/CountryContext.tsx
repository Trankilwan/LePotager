"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { CountryMeta, Produit } from "@/lib/types";

interface CountryContextType {
  countryCode: string;
  countryMeta: CountryMeta | null;
  produits: Produit[];
  loading: boolean;
  setCountryCode: (code: string) => void;
}

const CountryContext = createContext<CountryContextType>({
  countryCode: "fr",
  countryMeta: null,
  produits: [],
  loading: true,
  setCountryCode: () => {},
});

export function useCountry() {
  return useContext(CountryContext);
}

// Détection du pays via IP (API gratuite)
async function detectCountry(): Promise<string> {
  try {
    const res = await fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(3000) });
    const data = await res.json();
    return (data.country_code || "FR").toLowerCase();
  } catch {
    return "fr"; // Fallback France
  }
}

export function CountryProvider({ children }: { children: ReactNode }) {
  const [countryCode, setCountryCodeState] = useState("fr");
  const [countryMeta, setCountryMeta] = useState<CountryMeta | null>(null);
  const [produits, setProduits] = useState<Produit[]>([]);
  const [loading, setLoading] = useState(true);

  function setCountryCode(code: string) {
    setCountryCodeState(code);
    // Sauvegarder en cookie pour les prochaines visites
    document.cookie = `lepotager_country=${code};path=/;max-age=${60 * 60 * 24 * 365}`;
  }

  // Détection initiale
  useEffect(() => {
    async function init() {
      // 1. Vérifier le cookie
      const cookieMatch = document.cookie.match(/lepotager_country=([a-z]{2})/);
      let detectedCode = cookieMatch ? cookieMatch[1] : null;

      // 2. Sinon, détecter par IP
      if (!detectedCode) {
        detectedCode = await detectCountry();
      }

      setCountryCodeState(detectedCode);
    }
    init();
  }, []);

  // Charger les données quand le pays change
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        // Charger les données du pays via API route
        const res = await fetch(`/api/country/${countryCode}`);
        if (res.ok) {
          const data = await res.json();
          setCountryMeta(data.meta);
          setProduits(data.produits);
        } else {
          // Fallback France
          const fallback = await fetch(`/api/country/fr`);
          const data = await fallback.json();
          setCountryMeta(data.meta);
          setProduits(data.produits);
        }
      } catch {
        // Si l'API échoue, ne rien faire (garder les données précédentes)
      }
      setLoading(false);
    }
    loadData();
  }, [countryCode]);

  return (
    <CountryContext.Provider value={{ countryCode, countryMeta, produits, loading, setCountryCode }}>
      {children}
    </CountryContext.Provider>
  );
}
