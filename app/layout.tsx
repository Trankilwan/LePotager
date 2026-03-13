import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "Saisons & Légumes — Cuisiner au fil des saisons",
  description:
    "Découvrez quels légumes sont de saison en France, mois par mois. Mangez local, mangez de saison.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 min-h-screen" style={{ marginLeft: "var(--sidebar-width)" }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
