import type { Metadata } from "next";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import { ProjetSuivant, RetourPortfolio, SectionContact, SectionPrimaps } from "@/components/portfolio/sections";

export const metadata: Metadata = {
  title: { absolute: "Primaps · Portfolio de Romain Mornet" },
  description: "Primaps, le logiciel tout-en-un des restaurants : visite des écrans, démarche et compétences mobilisées.",
  alternates: { canonical: "/portfolio/primaps" },
  robots: { index: false, follow: false },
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
