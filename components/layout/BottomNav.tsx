"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Home, CalendarDays, LayoutGrid, Search } from "lucide-react";
import clsx from "clsx";
import { SAISONS, getSaisonDuMois } from "@/lib/produits";
import type { Saison } from "@/lib/types";
import { useSearch } from "@/components/search/SearchContext";

const saisonOrder: Saison[] = ["printemps", "ete", "automne", "hiver"];

export default function BottomNav() {
  const pathname = usePathname();
  const { open: openSearch } = useSearch();
  const [saisonsOpen, setSaisonsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const moisActuel = new Date().getMonth() + 1;
  const saisonActuelle = getSaisonDuMois(moisActuel);

  // Fermer le sous-menu si on clique en dehors
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setSaisonsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fermer le sous-menu à la navigation
  useEffect(() => {
    setSaisonsOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div ref={ref} className="md:hidden">
      {/* Sous-menu saisons */}
      <div
        className={clsx(
          "fixed bottom-16 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
          saisonsOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <div className="mx-4 bg-stone-900 rounded-2xl shadow-xl border border-stone-700 overflow-hidden">
          {saisonOrder.map((s) => {
            const cfg = SAISONS[s];
            const active = pathname === `/saisons/${s}`;
            return (
              <Link
                key={s}
                href={`/saisons/${s}`}
                className={clsx(
                  "flex items-center gap-3 px-5 py-3.5 transition-colors",
                  active
                    ? "bg-stone-700 text-white"
                    : "text-stone-300 hover:bg-stone-800"
                )}
              >
                <span className="text-xl">{cfg.emoji}</span>
                <span className="font-medium">{cfg.label}</span>
                {s === saisonActuelle && (
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-stone-600 text-stone-300">
                    Maintenant
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Barre de navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-stone-900 border-t border-stone-700/60 flex items-center h-16 px-2 safe-area-bottom">

        <NavItem href="/" active={isActive("/")} label="Accueil">
          <Home size={20} />
        </NavItem>

        {/* Saisons avec sous-menu */}
        <button
          onClick={() => setSaisonsOpen((v) => !v)}
          className={clsx(
            "flex-1 flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-colors",
            pathname.startsWith("/saisons") || saisonsOpen
              ? "text-white"
              : "text-stone-500"
          )}
        >
          <span className="text-xl leading-none">
            {SAISONS[saisonActuelle].emoji}
          </span>
          <span className="text-[10px] font-medium">Saisons</span>
        </button>

        <NavItem href="/legumes" active={isActive("/legumes")} label="Légumes">
          <LayoutGrid size={20} />
        </NavItem>

        <button
          onClick={openSearch}
          className="flex-1 flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-colors text-stone-500"
        >
          <Search size={20} />
          <span className="text-[10px] font-medium">Recherche</span>
        </button>

        <NavItem
          href="/calendrier"
          active={isActive("/calendrier")}
          label="Calendrier"
        >
          <CalendarDays size={20} />
        </NavItem>
      </nav>
    </div>
  );
}

function NavItem({
  href,
  active,
  label,
  children,
}: {
  href: string;
  active: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "flex-1 flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-colors",
        active ? "text-white" : "text-stone-500"
      )}
    >
      {children}
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
}
