import type { Metadata } from "next";
import { partagePortfolio } from "@/lib/partage-portfolio";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import { ProjetSuivant, RetourPortfolio, SectionContact, SectionPrimaps } from "@/components/portfolio/sections";

export const metadata: Metadata = {
  title: { absolute: "Primaps · Portfolio de Romain Mornet" },
  description: "Primaps, le logiciel tout-en-un des restaurants : visite des écrans, démarche et compétences mobilisées.",
  alternates: { canonical: "/portfolio/primaps" },
  robots: { index: false, follow: false },
  ...partagePortfolio("/portfolio/primaps", "Primaps : SaaS pour restaurants, visite et démo en ligne", "Logiciel tout-en-un conçu et développé seul : fiche Google, site, réservations, commandes et fidélité. Démo à tester.", "/og/primaps-v2.jpg"),
};

export default function Page() {
  return (
    <div className="pf">
      <FondPortfolio />
      <RetourPortfolio />
      <SectionPrimaps page />
      <ProjetSuivant actuel="primaps" />
      <SectionContact />
    </div>
  );
}
