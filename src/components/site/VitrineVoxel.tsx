"use client";

import { useRef } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Mic, Power, Undo2 } from "lucide-react";
import { Iphone, Macbook } from "@/components/site/Appareils";
import { EcranDemo, Tele, type Parler } from "@/components/site/EcranDemo";

const FLECHES = [
  { touche: "ArrowUp", nom: "Haut", Icone: ChevronUp, place: "left-1/2 top-1 -translate-x-1/2" },
  { touche: "ArrowDown", nom: "Bas", Icone: ChevronDown, place: "bottom-1 left-1/2 -translate-x-1/2" },
  { touche: "ArrowLeft", nom: "Gauche", Icone: ChevronLeft, place: "left-1 top-1/2 -translate-y-1/2" },
  { touche: "ArrowRight", nom: "Droite", Icone: ChevronRight, place: "right-1 top-1/2 -translate-y-1/2" },
];

const PHRASES = [
  { id: "tt0816692", texte: "Alexa, mets Interstellar" },
  { id: "tt0903747", texte: "Alexa, mets Breaking Bad" },
];

const ROND = "grid place-items-center rounded-full text-[#dfe7e7] transition active:scale-95 focus-visible:outline-2 focus-visible:outline-[#57e6e2]";

/** Voxel à essayer : la télé, sa télécommande, et l'enceinte qui l'allume à la voix. */
export function VitrineVoxel() {
  const tele = useRef<Parler>(null);
  const dire = (m: object) => tele.current?.dire(m);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_150px] lg:gap-10">
      <Tele>
        <EcranDemo ref={tele} src="/voxel/tele.html?r=tv" largeur={1280} hauteur={720} titre="Démo de Voxel TV sur une télé" />
      </Tele>
      <div
        role="group"
        aria-label="Télécommande"
        className="mx-auto flex w-[270px] items-center justify-between gap-4 rounded-[40px] bg-[linear-gradient(160deg,#2b2e34,#131518)] p-4 shadow-[inset_0_1px_0_#ffffff26,0_0_0_1px_#3b3d44,0_30px_50px_-28px_#000] lg:w-[150px] lg:flex-col lg:gap-5 lg:rounded-[48px] lg:px-3 lg:py-6"
      >
        <button type="button" aria-label="Allumer ou éteindre" onClick={() => dire({ marche: true })} className={`${ROND} h-12 w-12 bg-[#ffffff14] hover:bg-[#ffffff26]`}>
          <Power size={20} strokeWidth={2.4} />
        </button>
        <div className="relative h-[124px] w-[124px] shrink-0 rounded-full bg-[#0b0c0e] shadow-[inset_0_2px_6px_#000,0_0_0_1px_#ffffff14]">
          {FLECHES.map(({ touche, nom, Icone, place }) => (
            <button key={touche} type="button" aria-label={nom} onClick={() => dire({ touche })} className={`${ROND} absolute h-9 w-9 hover:text-[#7cf3ef] ${place}`}>
              <Icone size={18} strokeWidth={2.4} />
            </button>
          ))}
          <button type="button" onClick={() => dire({ touche: "Enter" })} className={`${ROND} absolute inset-0 m-auto h-12 w-12 bg-[linear-gradient(#34383f,#1d2024)] text-[14px] font-bold hover:text-[#7cf3ef]`}>
            OK
          </button>
        </div>
        <button type="button" aria-label="Retour" onClick={() => dire({ touche: "Escape" })} className={`${ROND} h-12 w-12 bg-[#ffffff14] hover:bg-[#ffffff26]`}>
          <Undo2 size={20} strokeWidth={2.4} />
        </button>
      </div>
      <div role="group" aria-label="Commande vocale" className="flex flex-wrap gap-2.5 lg:col-span-2">
        {PHRASES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => dire({ alexa: p.id })}
            className="pf-pilule"
          >
            <Mic size={18} />
            « {p.texte} »
          </button>
        ))}
      </div>
    </div>
  );
}

/** Les autres écrans : l'ordinateur ouvert sur les filtres, le téléphone sur l'accueil. Ils suivent ce qui se passe sur la télé. */
export function EcransVoxel() {
  return (
    <div className="relative pb-6 lg:pb-12">
      <div className="lg:mr-[12%]">
        <Macbook>
          <EcranDemo src="/voxel/ordi.html?r=mac" largeur={1280} hauteur={800} titre="Démo de Voxel TV sur un ordinateur" />
        </Macbook>
      </div>
      <div className="mx-auto mt-10 w-[270px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[21%]">
        <Iphone>
          <EcranDemo src="/voxel/telephone.html?r=tel" largeur={390} hauteur={844} titre="Démo de Voxel TV sur un téléphone" />
        </Iphone>
      </div>
    </div>
  );
}
