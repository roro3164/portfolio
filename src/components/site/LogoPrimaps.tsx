// Logo Primaps, identique à celui de primaps.fr : le pin et sa cible, puis
// « Pri » dans la couleur du texte et « maps » en bleu.
export function LogoPrimaps({ taille = "1em", className = "" }: { taille?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.12em] whitespace-nowrap align-[-0.18em] ${className}`} style={{ fontSize: taille }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- symbole inline, à la taille du texte */}
      <img src="/logos/primaps-pin.webp" alt="" aria-hidden="true" width={256} height={256} className="h-[1.3em] w-[1.3em] object-contain" />
      <span className="font-bold tracking-[-0.03em]">
        Pri<span style={{ color: "#3B7BFF" }}>maps</span>
      </span>
    </span>
  );
}
