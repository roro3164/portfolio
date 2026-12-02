import type { Metadata } from "next";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import {
  SectionCompetences,
  SectionContact,
  SectionHero,
  SectionParcours,
  SectionProjets,
} from "@/components/portfolio/sections";

// Portfolio de candidature : pas dans le menu ni dans le sitemap, non indexé.
export const metadata: Metadata = {
  title: { absolute: "Romain Mornet · Portfolio, développeur full-stack et designer" },
  description:
    "Projets de Romain Mornet : Primaps (SaaS pour restaurants), agence d'agents IA, templates de sites et boutiques e-commerce.",
  alternates: { canonical: "/portfolio" },
  robots: { index: false, follow: false },
};

/** Accueil du portfolio : qui je suis, mon parcours, mes compétences, puis un résumé de chaque projet. */
export default function Portfolio() {
  return (
    <div className="pf">
      <FondPortfolio />
      <SectionHero />
      <SectionParcours />
      <SectionCompetences />
      <SectionProjets />
      <SectionContact />
    </div>
  );
}
