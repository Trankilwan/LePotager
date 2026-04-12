"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface User {
  id: number;
  username: string;
  email: string;
}

interface UserContextValue {
  user: User | null;
  loading: boolean;
  favorites: string[]; // slugs des produits favoris
  hidden: string[];    // slugs des produits masqués
  // Actions
  logout: () => Promise<void>;
  toggleFavorite: (slug: string) => Promise<void>;
  toggleHidden: (slug: string) => Promise<void>;
  refreshUser: () => Promise<void>;
}

// ─── Context ───────────────────────────────────────────────────────────────────

const UserContext = createContext<UserContextValue | null>(null);

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser doit être utilisé dans un <UserProvider>");
  return ctx;
}

// ─── Provider ──────────────────────────────────────────────────────────────────

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // ── Chargement initial ──────────────────────────────────────
  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (!res.ok) {
        setUser(null);
        setFavorites([]);
        setHidden([]);
        return;
      }
      const data = await res.json();
      setUser(data.user);

      // Charger favoris & cachés en parallèle
      const [favRes, hidRes] = await Promise.all([
        fetch("/api/user/favorites"),
        fetch("/api/user/hidden"),
      ]);
      if (favRes.ok) {
        const favData = await favRes.json();
        setFavorites(favData.favorites ?? []);
      }
      if (hidRes.ok) {
        const hidData = await hidRes.json();
        setHidden(hidData.hidden ?? []);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  // ── Déconnexion ─────────────────────────────────────────────
  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setFavorites([]);
    setHidden([]);
  }, []);

  // ── Favoris (toggle optimiste) ──────────────────────────────
  const toggleFavorite = useCallback(
    async (slug: string) => {
      if (!user) return;
      const isFav = favorites.includes(slug);

      // Mise à jour optimiste
      setFavorites((prev) =>
        isFav ? prev.filter((s) => s !== slug) : [...prev, slug]
      );

      try {
        await fetch("/api/user/favorites", {
          method: isFav ? "DELETE" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug }),
        });
      } catch {
        // Rollback en cas d'erreur
        setFavorites((prev) =>
          isFav ? [...prev, slug] : prev.filter((s) => s !== slug)
        );
      }
    },
    [user, favorites]
  );

  // ── Masquer/Révéler (toggle optimiste) ─────────────────────
  const toggleHidden = useCallback(
    async (slug: string) => {
      if (!user) return;
      const isHidden = hidden.includes(slug);

      // Mise à jour optimiste
      setHidden((prev) =>
        isHidden ? prev.filter((s) => s !== slug) : [...prev, slug]
      );

      try {
        await fetch("/api/user/hidden", {
          method: isHidden ? "DELETE" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug }),
        });
      } catch {
        // Rollback en cas d'erreur
        setHidden((prev) =>
          isHidden ? [...prev, slug] : prev.filter((s) => s !== slug)
        );
      }
    },
    [user, hidden]
  );

  return (
    <UserContext.Provider
      value={{ user, loading, favorites, hidden, logout, toggleFavorite, toggleHidden, refreshUser }}
    >
      {children}
    </UserContext.Provider>
  );
}
