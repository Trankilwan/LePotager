"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, CalendarDays, LayoutGrid } from "lucide-react";
import clsx from "clsx";
import { SAISONS } from "@/lib/legumes";
import type { Saison } from "@/lib/types";

const saisonOrder: Saison[] = ["printemps", "ete", "automne", "hiver"];

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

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

        {/* Aujourd'hui */}
        <div>
          <NavLink href="/" active={isActive("/") && pathname === "/"}>
            <span className="text-lg">🌿</span>
            <span>Aujourd'hui</span>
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
            <NavLink href="/calendrier" active={isActive("/calendrier")}>
              <CalendarDays size={16} className="shrink-0" />
              <span>Calendrier</span>
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-stone-700/50">
        <p className="text-xs text-stone-500 text-center">
          🇫🇷 Saisonnalité France
        </p>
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
