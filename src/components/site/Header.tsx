"use client";

import { Mail } from "lucide-react";
import { CTA } from "@/lib/offre";
import { IconeCta } from "@/components/site/IconeCta";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { CANDIDATURE } from "@/content/portfolio";
import { Logo } from "./Logo";
import { BasculeTheme } from "./BasculeTheme";

const SOMMAIRE_PORTFOLIO = [
  { href: "/portfolio#parcours", label: "À propos" },
  { href: "/portfolio#competences", label: "Compétences" },
  { href: "/portfolio#primaps", label: "Primaps" },
  { href: "/portfolio/voxel", label: "Voxel TV" },
  { href: "/portfolio/estrade", label: "Estrade" },
  { href: "/portfolio/agence", label: "Agence IA" },
  { href: "/portfolio#templates", label: "Templates" },
  { href: "/portfolio/projets-clients", label: "Projets clients" },
];

export function Header() {
  const [ouvert, setOuvert] = useState(false);
  const [resserre, setResserre] = useState(false);

  // Comme sur l'ancien site : transparent en haut de page, pilule de verre au défilement.
  useEffect(() => {
    const surDefilement = () => setResserre(window.scrollY > 40);
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });
    return () => window.removeEventListener("scroll", surDefilement);
  }, []);
  const chemin = usePathname();

  useEffect(() => setOuvert(false), [chemin]);
  useEffect(() => {
    document.body.style.overflow = ouvert ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ouvert]);

  const actif = (href: string) => chemin === href || chemin.startsWith(`${href}/`);

  // Portfolio (candidatures) : le header ne mène qu'aux sections de la page, jamais au reste du site.
  const portfolio = chemin === "/portfolio" || chemin.startsWith("/portfolio/");
  const liens = portfolio ? SOMMAIRE_PORTFOLIO : NAV;
  // Huit liens au portfolio : il passe au bouton menu plus tôt que le reste du site.
  const cacheGrand = portfolio ? "xl:hidden" : "lg:hidden";

  return (
    <header className="sticky top-0 z-50 pt-3">
      <div className="wrap">
      <div
        className={`entete flex h-[62px] items-center justify-between gap-6 rounded-full pr-2 ${
          resserre || ouvert ? `entete-verre mx-auto pl-6 ${portfolio ? "" : "xl:w-[88%]"}` : "mx-auto w-full pl-0"
        }`}
      >
        {portfolio ? (
          <Link href="/portfolio" className="whitespace-nowrap text-[17px] font-bold tracking-tight text-[var(--fort)]">
            {SITE.fondateur}
          </Link>
        ) : (
          <Logo hauteur={28} href="/" />
        )}

        <nav aria-label="Navigation principale" className={portfolio ? "hidden xl:block" : "hidden lg:block"}>
          <ul className="flex items-center gap-0.5">
            {liens.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={actif(l.href) ? "page" : undefined}
                  className={`lien-neon whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] ${portfolio ? "2xl:px-3" : "xl:px-3.5"} ${
                    actif(l.href) ? "text-[var(--fort)]" : "text-[var(--nav)]"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <BasculeTheme />
          {portfolio ? (
            <a href={`mailto:${CANDIDATURE.email}`} className="btn btn-primary hidden !min-h-[44px] !px-5 !text-[14.5px] sm:inline-flex">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Me contacter
            </a>
          ) : (
            <Link href={CTA.href} className="btn btn-primary hidden !min-h-[44px] !px-5 !text-[14.5px] sm:inline-flex">
              <IconeCta className="h-4 w-4" aria-hidden="true" />
              {CTA.court}
            </Link>
          )}
          <button
            type="button"
            className={`mr-1 grid h-11 w-11 place-items-center rounded-full border border-[var(--line-2)] ${cacheGrand}`}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOuvert((o) => !o)}
          >
            <span className="relative block h-3 w-[18px]">
              <span className={`absolute left-0 h-[1.5px] w-full bg-[var(--fort)] transition-transform ${ouvert ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-[var(--fort)] transition-transform ${ouvert ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!ouvert}
        className={`menu-verre fixed inset-x-0 bottom-0 top-[80px] z-40 overflow-y-auto ${cacheGrand}`}
      >
        <nav aria-label="Navigation mobile" className="wrap flex flex-col py-6">
          {liens.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOuvert(false)}
              className="border-b border-[var(--line)] py-4 text-2xl font-semibold tracking-tight"
            >
              {l.label}
            </Link>
          ))}
          {portfolio ? (
            <a href={`mailto:${CANDIDATURE.email}`} className="btn btn-primary mt-8 w-full">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Me contacter
            </a>
          ) : (
            <>
              <Link href={CTA.href} className="btn btn-primary mt-8 w-full">
                <IconeCta className="h-4 w-4" aria-hidden="true" />
                {CTA.court}
              </Link>
              <a href="https://www.primaps.fr" className="btn btn-ghost mt-3 w-full">
                Vous êtes un restaurant ? Primaps
              </a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
