import type { Metadata } from "next";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import {
  SectionCompetences,
  SectionContact,
  SectionHero,
  SectionParcours,
  SectionPrimaps,
  SectionProjets,
  SectionTemplates,
} from "@/components/portfolio/sections";

// Portfolio de candidature : pas dans le menu ni dans le sitemap, non indexé.
export const metadata: Metadata = {
  title: { absolute: "Romain Mornet · Portfolio, développeur full-stack et designer" },
  description:
    "Projets de Romain Mornet : Primaps (SaaS pour restaurants), agence d'agents IA, templates de sites et boutiques e-commerce.",
  alternates: { canonical: "/portfolio" },
  robots: { index: false, follow: false },
};

/** Accueil du portfolio : qui je suis, mon parcours, mes compétences, Primaps et les templates en étapes, puis les autres projets. */
export default function Portfolio() {
  return (
    <div className="pf">
      <FondPortfolio />
      <SectionHero />
      <SectionParcours />
      <SectionCompetences />
      <SectionPrimaps />
      <SectionTemplates />
      <SectionProjets seulement={["agence", "projets-clients"]} titre="Autres projets" />
      <SectionContact />
    </div>
  );
}
