"use client";

import { useState } from "react";
import { Iphone } from "@/components/site/Appareils";
import { EcranDemo, Tele } from "@/components/site/EcranDemo";

const MAISONS = [
  { id: "force", nom: "Salle de sport" },
  { id: "lumen", nom: "Studio de yoga" },
  { id: "orvanne", nom: "Organisme de formation" },
];

/** Estrade à essayer : une télé et un téléphone, habillés aux couleurs de la maison choisie. */
export function VitrineEstrade() {
  const [maison, setMaison] = useState("force");
  const src = `/estrade/index.html?c=${maison}`;
  return (
    <div>
      <div role="group" aria-label="Choisir une maison" className="flex flex-wrap gap-2.5">
        {MAISONS.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === maison}
            onClick={() => setMaison(m.id)}
            className="pf-pilule"
          >
            {m.nom}
          </button>
        ))}
      </div>
      <div className="relative mt-8 pb-10 lg:pb-16">
        <div className="lg:mr-[7%]">
          <Tele>
            <EcranDemo src={src} message={{ client: maison }} largeur={1280} hauteur={720} titre="Démo d'Estrade sur une télé" />
          </Tele>
        </div>
        <div className="mx-auto mt-10 w-[270px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[21%]">
          <Iphone>
            <EcranDemo src={src} message={{ client: maison }} largeur={390} hauteur={844} titre="Démo d'Estrade sur un téléphone" />
          </Iphone>
        </div>
      </div>
    </div>
  );
}
