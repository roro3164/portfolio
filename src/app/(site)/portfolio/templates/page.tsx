import type { Metadata } from "next";
import { partagePortfolio } from "@/lib/partage-portfolio";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import { ProjetSuivant, RetourPortfolio, SectionContact, SectionTemplates } from "@/components/portfolio/sections";

export const metadata: Metadata = {
  title: { absolute: "Templates de sites · Portfolio de Romain Mornet" },
  description: "Templates de sites par métier, chacun avec sa direction artistique, à tester en direct.",
  alternates: { canonical: "/portfolio/templates" },
  robots: { index: false, follow: false },
  ...partagePortfolio("/portfolio/templates", "Templates de sites · Portfolio de Romain Mornet", "Templates de sites par métier, chacun avec sa direction artistique, à tester en direct.", "/og/portfolio-v2.jpg"),
};

export default function Page() {
  return (
    <div className="pf">
      <FondPortfolio />
      <RetourPortfolio />
      <SectionTemplates page />
      <ProjetSuivant actuel="templates" />
      <SectionContact />
    </div>
  );
}
