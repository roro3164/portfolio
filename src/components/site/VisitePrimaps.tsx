"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Iphone } from "./Appareils";
import { Clip } from "./Clip";

export type EtapeVisite = {
  id: string;
  numero: string;
  titre: string;
  texte: string;
  points: string[];
  /** Écran 1440 × 900 (ou affiche du clip). */
  src: string;
  /** Version sombre de l'écran : montrée quand la page est en sombre (`src` en clair). */
  srcSombre?: string;
  clip?: string;
  alt: string;
  /** Même rubrique sur téléphone (390 × 844), clair puis sombre. Sans : le site du restaurant défile. */
  tel?: string;
  telSombre?: string;
};

/** Écran de l'iPhone : la rubrique de l'étape active, ou le site du restaurant qui défile. */
function Telephone({ etapes, active }: { etapes: EtapeVisite[]; active: number }) {
  return (
    <div className="vp-tel-ecran">
      {etapes.map((e, i) => (
        <div key={e.id} className="vp-ecran" data-actif={i === active || undefined} aria-hidden={i !== active}>
          {e.tel ? (
            <>
              <Image src={e.tel} alt={`${e.alt}, sur téléphone`} fill sizes="170px" className="theme-img-clair object-cover object-top" />
              <Image src={e.telSombre ?? e.tel} alt={`${e.alt}, sur téléphone`} fill sizes="170px" className="theme-img-sombre object-cover object-top" />
            </>
          ) : (
            <Image
              src="/portfolio/primaps/m-site-mobile.webp"
              alt="Le site du Bistrot Fernand sur téléphone, créé avec Primaps"
              width={390}
              height={3200}
              sizes="170px"
              className="vp-defile"
            />
          )}
        </div>
      ))}
    </div>
  );
}

/** Écran du MacBook : toutes les captures empilées, seule l'active est visible (fondu). */
function Ordinateur({ etapes, active }: { etapes: EtapeVisite[]; active: number }) {
  return (
    <div className="vp-ordi">
      <Image src="/portfolio/primaps/macbook-cadre.webp" alt="" width={1446} height={1228} sizes="(min-width: 1024px) 720px, 92vw" className="h-auto w-full" />
      <div className="vp-ordi-ecran">
        {etapes.map((e, i) => (
          <div key={e.id} className="vp-ecran" data-actif={i === active || undefined} aria-hidden={i !== active}>
            {e.clip ? (
              <Clip src={e.clip} poster={e.src} label={e.alt} className="h-full object-cover object-top" />
            ) : (
              <>
                <Image src={e.src} alt={e.alt} fill sizes="(min-width: 1024px) 580px, 74vw" className={`object-cover object-top ${e.srcSombre ? "theme-img-clair" : ""}`} />
                {e.srcSombre ? <Image src={e.srcSombre} alt={e.alt} fill sizes="(min-width: 1024px) 580px, 74vw" className="theme-img-sombre object-cover object-top" /> : null}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Visite du produit : le texte défile à gauche, le MacBook reste épinglé à droite et change d'écran. */
export function VisitePrimaps({ etapes }: { etapes: EtapeVisite[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="vp grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
      <ol className="vp-etapes">
        {etapes.map((e, i) => (
          <li
            key={e.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            data-actif={i === active || undefined}
            className="vp-etape"
          >
            <p className="vp-numero">{e.numero}</p>
            <h3 className="h3 mt-3">{e.titre}</h3>
            <p className="mt-3 text-[16.5px] leading-relaxed text-[var(--muted)]">{e.texte}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {e.points.map((p) => (
                <li key={p} className="vp-puce">
                  {p}
                </li>
              ))}
            </ul>
            {/* Mobile et tablette : l'écran suit chaque étape */}
            <div className="mt-8 lg:hidden">
              <Ordinateur etapes={[e]} active={0} />
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="vp-epingle">
          <div className="relative">
            <div className="vp-halo" aria-hidden="true" />
            <Ordinateur etapes={etapes} active={active} />
            <div className="vp-tel">
              <Iphone>
                <Telephone etapes={etapes} active={active} />
              </Iphone>
            </div>
          </div>
          <div className="vp-progression" aria-hidden="true">
            {etapes.map((e, i) => (
              <span key={e.id} data-actif={i === active || undefined} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
