import type { Metadata } from "next";
import "./globals.css";
import DemoBanner from "@/components/layout/DemoBanner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Le Comptoir du Barbier — Barbershop Paris",
  description: "Barbershop traditionnel au cœur de Paris. Coupes, barbes, rasages et soins. Réservation en ligne.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-noir text-blanc font-body antialiased">
        <DemoBanner />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
