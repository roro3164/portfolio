"use client";

import { useEffect, useRef, useState } from "react";
import { Iphone, Macbook } from "./Appareils";
import { DEMO_BASE, type DemoMetier } from "@/content/portfolio";

/** Une couleur par bouton métier, comme les pastilles de technos de l'agence. */
/** Les 4 couleurs Primaps. */
const TEINTES = ["p-bleu", "p-jaune", "p-vert", "p-rouge"];

// « Tester les templates » : la vraie démo d'un template (primaps.fr, sans sa barre) tourne à la fois dans un grand
// MacBook (1440 × 900) et dans un iPhone posé devant (390 × 844, version téléphone) ; l'iPhone seul sur téléphone.
// Boutons métier au-dessus, flèches et points sous la scène.

/** Capture du template (affichée tout de suite), puis le vrai site en iframe par-dessus une fois chargé. */
function Ecran({ src, poster, largeur, hauteur, titre }: { src: string | null; poster: string; largeur: number; hauteur: number; titre: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [echelle, setEchelle] = useState(0);
  const [charge, setCharge] = useState<string | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setEchelle(e.contentRect.width / largeur));
    ro.observe(el);
    return () => ro.disconnect();
  }, [largeur]);
  return (
    <div ref={ref} className="vt-ecran" style={{ aspectRatio: `${largeur} / ${hauteur}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- capture locale déjà optimisée, changée à chaque clic */}
      <img src={poster} alt="" aria-hidden="true" className="vt-poster" decoding="async" />
      {src && echelle > 0 && (
        <iframe
          key={src}
          src={src}
          title={titre}
          onLoad={() => setCharge(src)}
          style={{ width: largeur, height: hauteur, transform: `scale(${echelle})`, opacity: charge === src ? 1 : 0 }}
        />
      )}
    </div>
  );
}

export function VitrineTemplates({ metiers }: { metiers: DemoMetier[] }) {
  const [m, setM] = useState(0);
  const [i, setI] = useState(0);
  const [large, setLarge] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const maj = () => setLarge(mq.matches);
    maj();
    mq.addEventListener("change", maj);
    return () => mq.removeEventListener("change", maj);
  }, []);

  const metier = metiers[m];
  const n = metier.templates.length;
  const [nom, style] = metier.templates[i];
  const src = `${DEMO_BASE}?m=${metier.id}&i=${i}&cadre=1`;
  const poster = (k: number, t: "d" | "m") => `/portfolio/templates/demo/${metier.id}-${k}-${t}.webp`;

  // Le vrai site ne tourne que quand la section est à l'écran, et seulement après une courte pause :
  // en cliquant vite, on voit les captures sans charger chaque site ; hors écran, plus aucune iframe.
  const racine = useRef<HTMLDivElement>(null);
  const [aLEcran, setALEcran] = useState(false);
  const [vivant, setVivant] = useState<string | null>(null);
  // Deux sites complets qui tournent ralentissent la page : le vrai site ne démarre que quand on vise un écran.
  const [actif, setActif] = useState(false);
  useEffect(() => {
    const el = racine.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setALEcran(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!aLEcran || !actif) {
      setVivant(null);
      if (!aLEcran) setActif(false);
      return;
    }
    const t = window.setTimeout(() => setVivant(src), 450);
    return () => window.clearTimeout(t);
  }, [src, aLEcran, actif]);
  // Captures des templates voisins chargées d'avance : la flèche affiche tout de suite le suivant.
  useEffect(() => {
    for (const k of [(i + 1) % n, (i - 1 + n) % n]) {
      new Image().src = poster(k, large ? "d" : "m");
      if (large) new Image().src = poster(k, "m");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, m, large]);
  const aller = (d: number) => setI((x) => (x + d + n) % n);

  return (
    <div ref={racine} className="vt">
      <div className="vt-metiers" role="tablist" aria-label="Métier">
        {metiers.map((x, k) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            data-couleur={TEINTES[k % TEINTES.length]}
            aria-selected={k === m}
            onClick={() => {
              setM(k);
              setI(0);
            }}
          >
            {x.libelle}
            <span>{x.templates.length}</span>
          </button>
        ))}
      </div>

      {/* Le même template, ordinateur et téléphone : l'iPhone posé devant le MacBook. */}
      <div
        className="vt-scene"
        data-actif={actif || undefined}
        onPointerEnter={() => setActif(true)}
        onFocus={() => setActif(true)}
        onClick={() => setActif(true)}
      >
        <span className="vt-halo" aria-hidden="true" />
        {large && (
          <Macbook className="vt-mac">
            <Ecran src={vivant === src ? src : null} poster={poster(i, "d")} largeur={1440} hauteur={900} titre={`${nom}, version ordinateur`} />
          </Macbook>
        )}
        <Iphone className="vt-iphone">
          <Ecran src={vivant === src ? src : null} poster={poster(i, "m")} largeur={390} hauteur={844} titre={`${nom}, version téléphone`} />
        </Iphone>
        <span className="vt-sol" aria-hidden="true" />
        {!actif && (
          <span className="vt-indice" aria-hidden="true">
            <span className="vt-indice-souris">Survolez l&apos;écran pour faire défiler le vrai site</span>
            <span className="vt-indice-doigt">Touchez l&apos;écran pour faire défiler le vrai site</span>
          </span>
        )}
      </div>

      <div className="vt-pilote">
        <button type="button" onClick={() => aller(-1)} aria-label="Template précédent" className="vt-fleche vt-fleche-prec">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
        <div className="vt-nom" aria-live="polite">
          <b key={`${m}-${i}`}>{nom}</b>
          <span>{style}</span>
        </div>
        <div className="vt-compte">
          <span>
            {String(i + 1).padStart(2, "0")} <i>/ {String(n).padStart(2, "0")}</i>
          </span>
          <div className="vt-points">
            {metier.templates.map(([t, st], k) => (
              <button
                key={k}
                type="button"
                aria-label={`${t}, ${st}`}
                aria-current={k === i || undefined}
                onClick={() => setI(k)}
              />
            ))}
          </div>
        </div>
        <button type="button" onClick={() => aller(1)} aria-label="Template suivant" className="vt-fleche vt-fleche-suite">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
        <a className="vt-plein" href={`${DEMO_BASE}?m=${metier.id}&i=${i}`} target="_blank" rel="noopener noreferrer">
          Plein écran ↗
        </a>
      </div>
    </div>
  );
}
