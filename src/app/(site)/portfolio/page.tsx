import type { Metadata } from "next";
import { partagePortfolio } from "@/lib/partage-portfolio";
import { FondPortfolio } from "@/components/site/FondPortfolio";
import {
  SectionCompetences,
  SectionContact,
  SectionHero,
  SectionParcours,
  SectionAutresProjets,
  SectionPrimaps,
  SectionTemplates,
} from "@/components/portfolio/sections";

// Portfolio de candidature : pas dans le menu ni dans le sitemap, non indexé.
export const metadata: Metadata = {
  title: { absolute: "Romain Mornet · Portfolio, développeur full-stack et designer" },
  description:
    "Projets de Romain Mornet : Primaps (SaaS pour restaurants), agence d'agents IA, templates de sites et boutiques e-commerce.",
  alternates: { canonical: "/portfolio" },
  robots: { index: false, follow: false },
  ...partagePortfolio("/portfolio", "Portfolio : Romain Mornet, développeur full-stack et designer UI/UX", "SaaS, sites web et e-commerce : Primaps, templates, agents IA et projets clients.", "/og/portfolio-v2.jpg"),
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
      <SectionAutresProjets />
      <SectionContact />
    </div>
  );
}
