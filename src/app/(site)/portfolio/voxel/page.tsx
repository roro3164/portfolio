import type { Metadata } from "next";
import { partagePortfolio } from "@/lib/partage-portfolio";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import { ProjetSuivant, RetourPortfolio, SectionContact, SectionVoxel } from "@/components/portfolio/sections";

export const metadata: Metadata = {
  title: { absolute: "Voxel TV, application vidéo · Portfolio de Romain Mornet" },
  description: "Une application vidéo faite pour la maison : télé, téléphone, ordinateur et commande à la voix. Démo à tester avec la télécommande.",
  alternates: { canonical: "/portfolio/voxel" },
  robots: { index: false, follow: false },
  ...partagePortfolio("/portfolio/voxel", "Voxel TV, application vidéo · Portfolio de Romain Mornet", "L'appli vidéo que j'ai faite pour chez moi : télé, téléphone, ordinateur et commande à la voix. Démo à tester.", "/og/portfolio-v2.jpg"),
};

export default function Page() {
  return (
    <div className="pf">
      <FondPortfolio />
      <RetourPortfolio />
      <SectionVoxel />
      <ProjetSuivant actuel="voxel" />
      <SectionContact />
    </div>
  );
}
