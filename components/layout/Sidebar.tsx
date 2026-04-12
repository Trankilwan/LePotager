"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Leaf, CalendarDays, LayoutGrid, Search, LogIn, LogOut, UserPlus } from "lucide-react";
import clsx from "clsx";
import { SAISONS } from "@/lib/produits";
import type { Saison } from "@/lib/types";
import { useSearch } from "@/components/search/SearchContext";
import { useUser } from "@/lib/UserContext";

const saisonOrder: Saison[] = ["printemps", "ete", "automne", "hiver"];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { open } = useSearch();
  const { user, loading: userLoading, logout } = useUser();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <aside
      className="fixed top-0 left-0 h-screen bg-stone-900 text-stone-100 flex flex-col overflow-y-auto sidebar-scroll z-40"
      style={{ width: "var(--sidebar-width)" }}
    >
      {/* Logo */}
      <div className="px-5 py-6 border-b border-stone-700/50">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Leaf size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-white text-sm leading-tight">Saisons</p>
            <p className="text-stone-400 text-xs">& Légumes</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-6">

        {/* Recherche */}
        <button
          onClick={open}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-stone-400 bg-stone-800/60 hover:bg-stone-800 hover:text-stone-200 transition-all duration-150 group"
        >
          <Search size={15} className="shrink-0" />
          <span className="flex-1 text-left">Rechercher...</span>
          <kbd className="text-xs bg-stone-700 text-stone-400 px-1.5 py-0.5 rounded group-hover:bg-stone-600">
            ⌘K
          </kbd>
        </button>

        {/* Aujourd'hui */}
        <div>
          <NavLink href="/" active={isActive("/") && pathname === "/"}>
            <span className="text-lg">🌿</span>
            <span>Aujourd&apos;hui</span>
          </NavLink>
        </div>

        {/* Saisons */}
        <div>
          <SectionTitle>Saisons</SectionTitle>
          <div className="space-y-1 mt-2">
            {saisonOrder.map((s) => {
              const cfg = SAISONS[s];
              return (
                <NavLink
                  key={s}
                  href={`/saisons/${s}`}
                  active={isActive(`/saisons/${s}`)}
                  accentColor={cfg.color}
                >
                  <span className="text-lg">{cfg.emoji}</span>
                  <span>{cfg.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>

        {/* Légumes */}
        <div>
          <SectionTitle>Légumes</SectionTitle>
          <div className="space-y-1 mt-2">
            <NavLink href="/legumes" active={isActive("/legumes")}>
              <LayoutGrid size={16} className="shrink-0" />
              <span>Tous les légumes</span>
            </NavLink>
          </div>
        </div>

        {/* Fruits */}
        <div>
          <SectionTitle>Fruits</SectionTitle>
          <div className="space-y-1 mt-2">
            <NavLink href="/fruits" active={isActive("/fruits")}>
              <LayoutGrid size={16} className="shrink-0" />
              <span>Tous les fruits</span>
            </NavLink>
          </div>
        </div>

        {/* Champignons */}
        <div>
          <SectionTitle>Champignons</SectionTitle>
          <div className="space-y-1 mt-2">
            <NavLink href="/champignons" active={isActive("/champignons")}>
              <LayoutGrid size={16} className="shrink-0" />
              <span>Tous les champignons</span>
            </NavLink>
          </div>
        </div>

        <div className="pt-2">
          <NavLink href="/calendrier" active={isActive("/calendrier")}>
            <CalendarDays size={16} className="shrink-0" />
            <span>Calendrier</span>
          </NavLink>
        </div>
      </nav>

      {/* Section Compte */}
      <div className="px-3 py-4 border-t border-stone-700/50">
        <SectionTitle>Mon compte</SectionTitle>
        <div className="mt-2 space-y-1">
          {userLoading ? (
            <div className="px-3 py-2 text-xs text-stone-500">Chargement...</div>
          ) : user ? (
            <>
              {/* Utilisateur connecté */}
              <Link
                href="/profil"
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                  isActive("/profil")
                    ? "bg-stone-700/80 text-white"
                    : "text-stone-300 hover:bg-stone-800 hover:text-stone-100"
                )}
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <span className="truncate">{user.username}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-stone-500 hover:bg-stone-800 hover:text-red-400 transition-all duration-150"
              >
                <LogOut size={15} className="shrink-0" />
                <span>Déconnexion</span>
              </button>
            </>
          ) : (
            <>
              {/* Non connecté */}
              <NavLink href="/auth/login" active={isActive("/auth/login")}>
                <LogIn size={15} className="shrink-0" />
                <span>Se connecter</span>
              </NavLink>
              <NavLink href="/auth/register" active={isActive("/auth/register")}>
                <UserPlus size={15} className="shrink-0" />
                <span>S&apos;inscrire</span>
              </NavLink>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider px-3">
      {children}
    </p>
  );
}

function NavLink({
  href,
  active,
  accentColor,
  children,
}: {
  href: string;
  active: boolean;
  accentColor?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
        active
          ? "bg-stone-700/80 text-white"
          : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
      )}
      style={active && accentColor ? { borderLeft: `3px solid ${accentColor}`, paddingLeft: "9px" } : {}}
    >
      {children}
    </Link>
  );
}
