import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import BottomNav from "@/components/layout/BottomNav";
import SearchModal from "@/components/search/SearchModal";
import { SearchProvider } from "@/components/search/SearchContext";
import { CountryProvider } from "@/lib/CountryContext";
import { UserProvider } from "@/lib/UserContext";

export const metadata: Metadata = {
  title: "LePotager — Cuisiner au fil des saisons",
  description:
    "Découvrez quels légumes sont de saison en France, mois par mois. Mangez local, mangez de saison.",
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🌿</text></svg>',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <UserProvider>
          <CountryProvider>
            <SearchProvider>
              <div className="flex min-h-screen">
                {/* Sidebar — desktop uniquement */}
                <div className="hidden md:block">
                  <Sidebar />
                </div>

                {/* Contenu principal */}
                <main className="flex-1 min-h-screen md:ml-[260px] pb-16 md:pb-0">
                  {children}
                </main>
              </div>

              {/* Bottom nav — mobile uniquement */}
              <BottomNav />

              {/* Modale de recherche globale */}
              <SearchModal />
            </SearchProvider>
          </CountryProvider>
        </UserProvider>
      </body>
    </html>
  );
}
