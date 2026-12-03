import type { Metadata } from "next";
import { partagePortfolio } from "@/lib/partage-portfolio";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import { ProjetSuivant, RetourPortfolio, SectionContact, SectionClients } from "@/components/portfolio/sections";

export const metadata: Metadata = {
  title: { absolute: "Projets clients · Portfolio de Romain Mornet" },
  description: "Sites livrés pour des commerçants : LumiNice, Maison Ribier, Bistrot des Musées.",
  alternates: { canonical: "/portfolio/projets-clients" },
  robots: { index: false, follow: false },
  ...partagePortfolio("/portfolio/projets-clients", "Projets clients · Portfolio de Romain Mornet", "Sites livrés pour des commerçants : LumiNice, Maison Ribier, Bistrot des Musées.", "/og/portfolio-v2.jpg"),
};

export default function Page() {
  return (
    <div className="pf">
      <FondPortfolio />
      <RetourPortfolio />
      <SectionClients />
      <ProjetSuivant actuel="projets-clients" />
      <SectionContact />
    </div>
  );
}
