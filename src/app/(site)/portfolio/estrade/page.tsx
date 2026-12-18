import type { Metadata } from "next";
import { partagePortfolio } from "@/lib/partage-portfolio";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import { ProjetSuivant, RetourPortfolio, SectionContact, SectionEstrade } from "@/components/portfolio/sections";

export const metadata: Metadata = {
  title: { absolute: "Estrade, application vidéo · Portfolio de Romain Mornet" },
  description: "Une application vidéo pour les salles de sport, les studios et les organismes de formation : télé, téléphone et ordinateur. Démo à tester.",
  alternates: { canonical: "/portfolio/estrade" },
  robots: { index: false, follow: false },
  ...partagePortfolio("/portfolio/estrade", "Estrade, application vidéo · Portfolio de Romain Mornet", "Les cours filmés d'une salle, d'un studio ou d'un organisme de formation dans une appli à leur nom. Démo à tester.", "/og/portfolio-v2.jpg"),
};

export default function Page() {
  return (
    <div className="pf">
      <FondPortfolio />
      <RetourPortfolio />
      <SectionEstrade />
      <ProjetSuivant actuel="estrade" />
      <SectionContact />
    </div>
  );
}
