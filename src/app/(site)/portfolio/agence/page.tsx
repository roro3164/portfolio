import type { Metadata } from "next";
import { partagePortfolio } from "@/lib/partage-portfolio";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import { ProjetSuivant, RetourPortfolio, SectionContact, SectionAgence } from "@/components/portfolio/sections";

export const metadata: Metadata = {
  title: { absolute: "Agence d'agents IA · Portfolio de Romain Mornet" },
  description: "Une agence d'agents IA qui travaille sur Primaps : orchestrateur, chefs spécialisés, sous-agents.",
  alternates: { canonical: "/portfolio/agence" },
  robots: { index: false, follow: false },
  ...partagePortfolio("/portfolio/agence", "Agence d'agents IA · Portfolio de Romain Mornet", "Une équipe d'agents IA qui travaille sur Primaps : orchestrateur, chefs spécialisés, sous-agents.", "/og/portfolio-v2.jpg"),
};

export default function Page() {
  return (
    <div className="pf">
      <FondPortfolio />
      <RetourPortfolio />
      <SectionAgence />
      <ProjetSuivant actuel="agence" />
      <SectionContact />
    </div>
  );
}
