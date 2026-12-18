"use client";

import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";

export type Parler = { dire: (message: object) => void };

/** Une démo (dossier public/…) dans un écran : dessinée à sa vraie taille, puis réduite à la place disponible. */
export function EcranDemo({ src, largeur, hauteur, titre, message, ref }: { src: string; largeur: number; hauteur: number; titre: string; message?: object; ref?: Ref<Parler> }) {
  const boite = useRef<HTMLDivElement>(null);
  const cadre = useRef<HTMLIFrameElement>(null);
  const [echelle, setEchelle] = useState(0);
  const [depart] = useState(src);
  const cle = JSON.stringify(message);
  const dire = (m: object) => cadre.current?.contentWindow?.postMessage(m, window.location.origin);
  useImperativeHandle(ref, () => ({ dire }));
  useEffect(() => {
    const b = boite.current;
    if (!b) return;
    const o = new ResizeObserver(() => setEchelle(b.clientWidth / largeur));
    o.observe(b);
    return () => o.disconnect();
  }, [largeur]);
  useEffect(() => {
    if (cle) dire(JSON.parse(cle));
  }, [cle]);
  return (
    <div ref={boite} className="relative w-full overflow-hidden bg-[#050607]" style={{ aspectRatio: `${largeur} / ${hauteur}` }}>
      <iframe
        ref={cadre}
        src={depart}
        title={titre}
        loading="lazy"
        onLoad={() => message && dire(message)}
        className="absolute left-0 top-0 origin-top-left border-0"
        style={{ width: largeur, height: hauteur, transform: `scale(${echelle})` }}
      />
    </div>
  );
}

/** Une télé en CSS : dalle, cadre fin et pied. */
export function Tele({ children }: { children: ReactNode }) {
  return (
    <div>
      <div className="rounded-[14px] bg-[#08090b] p-[6px] shadow-[0_0_0_1px_#3b3d44,0_50px_90px_-40px_#000] sm:rounded-[18px] sm:p-[9px]">
        <div className="overflow-hidden rounded-[9px]">{children}</div>
      </div>
      <div className="mx-auto h-5 w-[16%] bg-[linear-gradient(90deg,#2a2c31,#4a4d55_45%,#24262a)] sm:h-7" aria-hidden="true" />
      <div className="mx-auto h-1.5 w-[34%] rounded-full bg-[linear-gradient(90deg,#24262a,#555861_50%,#24262a)]" aria-hidden="true" />
    </div>
  );
}
