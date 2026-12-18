import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import {
  Bot,
  BrainCircuit,
  CalendarCheck,
  Code2,
  Database,
  PenTool,
  Gift,
  Search,
  Sparkles,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  PlayCircle,
  Users,
  Plug,
  ShieldCheck,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import { DuoAppareils, Iphone, Macbook } from "@/components/site/Appareils";
import { Clip } from "@/components/site/Clip";
import { MurTemplates } from "@/components/site/MurTemplates";
import { VitrineEstrade } from "@/components/site/VitrineEstrade";
import { EcransVoxel, VitrineVoxel } from "@/components/site/VitrineVoxel";
import { VitrineTemplates } from "@/components/site/VitrineTemplates";
import { VisitePrimaps } from "@/components/site/VisitePrimaps";
import { LogoPrimaps } from "@/components/site/LogoPrimaps";
import { PortraitSplit } from "@/components/site/PortraitSplit";
import { Coche, Fleche } from "@/components/site/Sections";
import {
  AGENCE,
  CANDIDATURE,
  CARTES_FIDELITE,
  COMPETENCES,
  type Competence,
  DEMOS_METIERS,
  CONCEPT_PRIMAPS,
  COMPETENCES_PRIMAPS,
  DEMARCHE_PRIMAPS,
  ESTRADE,
  PARCOURS,
  PRINCIPES_DESIGN,
  VISITE_PRIMAPS,
  VOXEL,
  TEMPLATES,
} from "@/content/portfolio";
import { ETUDES } from "@/content/projets";
import { SITE } from "@/lib/site";

// Portfolio de candidature : pas dans le menu ni dans le sitemap, non indexé.
/** Une capture pas encore livrée est masquée plutôt qu'affichée cassée. */
const existe = (src: string) =>
  fs.existsSync(path.join(process.cwd(), "public", src));

const ICONES_CONCEPT = {
  trouve: Search,
  envie: Sparkles,
  salle: CalendarCheck,
  revenir: Gift,
};


const ICONES_COMPETENCES = {
  design: PenTool,
  front: Code2,
  back: Database,
  ia: BrainCircuit,
  ecommerce: ShoppingBag,
  seo: Search,
  ux: Users,
  api: Plug,
  qualite: ShieldCheck,
  produit: Rocket,
} as const;

/** Carte d'un domaine de compétences : icône et titre, accroche, preuves étiquetées, outils. */
function CarteCompetence({ c }: { c: Competence }) {
  const Icone = ICONES_COMPETENCES[c.icone];
  return (
    <li data-couleur={c.couleur} className="reveal carte-laser lent pf-lueur relative flex flex-col p-6">
      <span className="pf-spot" aria-hidden="true" />
      <div className="flex items-center gap-3.5">
        <span className="icone-service" aria-hidden="true">
          <Icone className="h-[18px] w-[18px]" strokeWidth={2} />
        </span>
        <h3 className="text-[1.15rem] font-bold text-white">{c.titre}</h3>
      </div>
      <p className="mt-4 text-[15.5px] font-medium leading-snug text-[var(--fort)]">{c.accroche}</p>
      <ul className="pf-preuves mt-5">
        {c.preuves.map((p) => (
          <li key={p.texte}>
            <span className="pf-preuve-projet">{p.projet}</span>
            <span>{p.texte}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-auto flex flex-wrap gap-2 pt-6">
        {c.outils.map((o) => (
          <li key={o} className="chip-teinte" data-couleur={c.couleur}>
            {o}
          </li>
        ))}
      </ul>
    </li>
  );
}

// Les 4 couleurs des cartes 01-04 (violet, vert, bleu, rose), puis or et cyan.
/** Les 4 couleurs Primaps. */
const TEINTES = ["p-bleu", "p-jaune", "p-vert", "p-rouge"];

function Pastilles({ items, couleurs = false }: { items: string[]; couleurs?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s, i) => (
        <li key={s} className="chip-teinte" data-couleur={couleurs ? TEINTES[i % TEINTES.length] : undefined}>
          {couleurs && <i aria-hidden="true" />}
          {s}
        </li>
      ))}
    </ul>
  );
}

function Liens({ centre = false }: { centre?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${centre ? "justify-center" : ""}`}
    >
      {CANDIDATURE.cv && (
        <a
          href={CANDIDATURE.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <FileText className="h-[18px] w-[18px]" aria-hidden="true" />
          Mon CV
        </a>
      )}
      <a
        href={`mailto:${CANDIDATURE.email}`}
        className={`btn ${CANDIDATURE.cv ? "btn-ghost" : "btn-primary"}`}
      >
        <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
        Me contacter
      </a>
      <a
        href={SITE.reseaux.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost"
      >
        <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
        LinkedIn
      </a>
      <a
        href={SITE.reseaux.github}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost"
      >
        <Github className="h-[18px] w-[18px]" aria-hidden="true" />
        GitHub
      </a>
    </div>
  );
}
export function SectionHero() {
  return (
    <>
      <section className="relative overflow-x-clip">
        <div
          className="halo -right-40 top-10 h-[480px] w-[480px]"
          aria-hidden="true"
        />
        <div className="wrap relative grid items-center gap-12 pb-2 pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:pb-0 lg:pt-16">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Portfolio · {SITE.ville}
            </p>
            <h1 className="h1 mt-5 max-w-4xl !text-[clamp(2.3rem,4.8vw,4rem)]">
              Romain Mornet, développeur <span className="whitespace-nowrap">full-stack</span>{" "}
              <span className="grad">&amp; designer</span>.
            </h1>
            <p className="lead mt-6 max-w-2xl">
              Je crée des SaaS, des sites internet et des boutiques en ligne,
              et je prends en charge toute la chaîne : comprendre le besoin,
              dessiner les écrans dans Figma, les développer en React et
              Next.js, puis faire venir les visiteurs grâce au SEO. Du logiciel
              de gestion pour restaurants aux boutiques Shopify de plusieurs
              milliers de produits.
            </p>
            <p className="mt-4 text-[15px] text-[var(--muted)]">
              Recherche un poste ou une mission en développement full-stack, IA
              ou UI/UX, à {SITE.ville} ou Toulouse.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["Next.js", "TypeScript", "Supabase / PostgreSQL", "Claude et Gemini", "Shopify"].map((t) => (
                <li key={t} className="vp-puce">{t}</li>
              ))}
            </ul>
            <div className="mt-9">
              <Liens />
            </div>
          </div>
          <div className="pf-portrait relative -mx-5 sm:-mx-2 lg:-mr-16 lg:-ml-4">
            <PortraitSplit priority />
          </div>
        </div>
      </section>
    </>
  );
}

export function SectionPrimaps({ page = false }: { page?: boolean }) {
  const Titre = page ? "h1" : "h2";
  return (
    <>
      <section
        id="primaps"
        className="section scroll-mt-24 !pt-6"
        aria-labelledby="primaps-titre"
      >
        <div className="wrap">
          <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow">SaaS</p>
              <Titre id="primaps-titre" className="h2 mt-4">
                <LogoPrimaps /> : le logiciel tout-en-un des restaurants
              </Titre>
              {page ? (
                <>
              <p className="lead mt-5 max-w-2xl">
                  Un restaurant jongle d&apos;habitude entre une fiche Google, un
                  site, un outil de réservation, une plateforme de commande et une
                  carte de fidélité en papier, qui ne se parlent pas. Primaps
                  réunit tout dans un seul tableau de bord et relie chaque étape :
                  le client qui le trouve sur Google réserve sur son site, puis
                  revient grâce à sa carte de fidélité.
                </p>
                <p className="mt-4 text-[15px] text-[var(--faint)]">
                  Conçu, designé et développé seul, de la base de données à
                  l&apos;interface.
                </p>
                  </>
              ) : (
                <p className="lead mt-5 max-w-2xl">
                  Fiche Google, site, réservations, commandes et fidélité réunis
                  dans un seul tableau de bord, et reliés entre eux. Conçu,
                  designé et développé seul, de la base de données à
                  l&apos;interface.
                </p>
              )}
            </div>
            <div className="lg:justify-self-end">
              {CANDIDATURE.demoPrimaps ? (
                <a
                  href={CANDIDATURE.demoPrimaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary pf-faisceau pf-faisceau-primaps !min-h-[56px] !px-7"
                >
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  Tester la démo
                </a>
              ) : null}
            </div>
          </div>

          {page ? (
          <ol className="boucle mt-14">
            {CONCEPT_PRIMAPS.map((c, i) => {
              const Icone = ICONES_CONCEPT[c.icone];
              return (
                <li key={c.titre} className="boucle-carte pf-lueur reveal">
                  <span className="pf-spot" aria-hidden="true" />
                  <span className="boucle-num">0{i + 1}</span>
                  <span className="boucle-icone">
                    <Icone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[19px] font-semibold text-[var(--fort)]">
                    {c.titre}
                  </h3>
                  <ul className="mt-4">
                    {c.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
          ) : (
            <ol className="reveal card pf-verre pf-lueur relative mt-12 grid gap-7 overflow-hidden !p-6 sm:!p-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              <span className="pf-spot" aria-hidden="true" />
              {CONCEPT_PRIMAPS.map((c, i) => {
                const Icone = ICONES_CONCEPT[c.icone];
                return (
                  <li key={c.titre} className="relative">
                    <span className="flex items-center gap-2.5 font-mono text-[12.5px] text-[var(--accent)]">
                      <Icone className="h-4 w-4" aria-hidden="true" />
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-[17px] font-semibold text-[var(--fort)]">{c.titre}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{c.resume}</p>
                  </li>
                );
              })}
            </ol>
          )}

          <div className="mt-24 max-w-2xl">
            <p className="eyebrow">Le produit en vrai</p>
            <h3 className="h2 mt-4">Une visite, fonction par fonction</h3>

          </div>
          <div className="mt-6 lg:mt-0">
            <VisitePrimaps etapes={VISITE_PRIMAPS} />
          </div>
          {CANDIDATURE.demoPrimaps ? (
            <div className="mt-14 flex justify-center">
              <a
                href={CANDIDATURE.demoPrimaps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary pf-faisceau !min-h-[56px] !px-7"
              >
                <PlayCircle className="h-5 w-5" aria-hidden="true" />
                Tester Primaps
              </a>
            </div>
          ) : null}

          {page && (
          <div className="reveal mt-16 grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
            <div className="mx-auto w-[230px] lg:mx-0">
              <Iphone>
                <Clip
                  src="/portfolio/clips/roulette.mp4"
                  poster="/portfolio/clips/roulette.jpg"
                  label="La roulette Primaps sur téléphone : la roue tourne et le client gagne un café"
                  className="aspect-[520/1126]"
                />
              </Iphone>
            </div>
            <div>
              <p className="vp-numero">Côté client</p>
              <h3 className="h3 mt-3">La roue et la carte, sur le téléphone du client</h3>
              <p className="mt-3 max-w-xl text-[16.5px] leading-relaxed text-[var(--muted)]">
                Ce que voit le client : la roue qui tourne après le scan du QR,
                puis sa carte de fidélité, générée aux couleurs du restaurant,
                à tampons ou à points, qui s&apos;ajoute au portefeuille de son
                téléphone.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {["Tampons ou points", "Portefeuille du téléphone", "Aux couleurs du restaurant"].map((p) => (
                  <li key={p} className="vp-puce">
                    {p}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 grid max-w-[760px] grid-cols-2 gap-4 sm:grid-cols-4">
                {CARTES_FIDELITE.map((c) => (
                  <li key={c.src}>
                    <Image
                      src={c.src}
                      alt={`Carte de fidélité ${c.nom}`}
                      width={642}
                      height={1322}
                      sizes="(min-width: 1024px) 180px, (min-width: 640px) 22vw, 44vw"
                      className="h-auto w-full rounded-2xl shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]"
                    />
                    <p className="mt-2 text-center text-[13.5px] text-[var(--muted)]">
                      {c.nom}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          )}

          {page ? (
            <>
          {/* Démarche et résultats */}
          <div className="mt-24 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow">Ma démarche</p>
              <h3 className="h2 mt-4">Du terrain à l&apos;écran</h3>
              <p className="eyebrow mt-10">Restaurant partenaire</p>
              <dl className="pf-chiffres mt-6">
                {DEMARCHE_PRIMAPS.chiffres.map((c) => (
                  <div key={c.libelle}>
                    <dt className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-none tracking-tight text-[var(--fort)]">{c.valeur}</dt>
                    <dd className="mt-2 text-[14.5px] leading-snug text-[var(--muted)]">{c.libelle}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ul className="space-y-5 lg:pt-12">
              {DEMARCHE_PRIMAPS.principes.map((p) => (
                <li key={p} className="flex gap-4 text-[16.5px] leading-relaxed text-[var(--prose)]">
                  <Coche />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Les compétences mobilisées sur Primaps */}
          <div className="mt-24 max-w-2xl">
            <p className="eyebrow">Compétences mobilisées</p>
            <h3 className="h2 mt-4">Ce que Primaps m&apos;a demandé</h3>
            <p className="lead mt-5">
              Un produit complet, mené seul de la recherche terrain à la
              production : ce que j&apos;ai construit, et avec quels outils.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {COMPETENCES_PRIMAPS.map((c) => (
              <CarteCompetence key={c.titre} c={c} />
            ))}
          </ul>
            </>
          ) : (
            <div className="mt-16">
              <p className="eyebrow mb-6">Restaurant partenaire</p>
              <dl className="pf-chiffres pf-chiffres-ligne">
                {DEMARCHE_PRIMAPS.chiffres.map((c) => (
                  <div key={c.libelle}>
                    <dt className="text-[clamp(1.7rem,3vw,2.3rem)] font-bold leading-none tracking-tight text-[var(--fort)]">{c.valeur}</dt>
                    <dd className="mt-2 text-[14px] leading-snug text-[var(--muted)]">{c.libelle}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/portfolio/primaps" className="group mt-10 inline-flex items-center gap-2 font-semibold text-[var(--accent)]">
                Voir le projet en détail : démarche, compétences mobilisées, côté client
                <Fleche className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function SectionAgence() {
  return (
    <>
      <section
        id="agence"
        className="section scroll-mt-24 !pt-6"
        aria-labelledby="agence-titre"
      >
        <div className="wrap">
          <div className="carte-laser pf-lueur lent relative flex flex-col overflow-hidden p-7 [--radius:28px] md:p-12 lg:grid lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
            <span className="pf-spot" aria-hidden="true" />
            {/* Sur téléphone, la vidéo passe juste sous le titre (order) ; sur ordinateur, elle est à droite. */}
            <div className="contents lg:relative lg:block">
              <div>
                <p className="eyebrow flex items-center gap-2">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  IA appliquée
                </p>
                <h1 id="agence-titre" className="h2 mt-4">
                  Une agence d&apos;agents IA qui travaille sur Primaps
                </h1>
              </div>
              <ul className="order-3 mt-8 space-y-3 lg:mt-6">
                {AGENCE.points.map((p) => (
                  <li
                    key={p}
                    className="flex gap-3 text-[16px] leading-relaxed text-[var(--muted)]"
                  >
                    <Coche />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="order-4 mt-7">
                <Pastilles items={AGENCE.stack} couleurs />
              </div>
            </div>
            {existe(AGENCE.src) && (
              <Macbook className="relative order-2 mt-8 lg:-mr-6 lg:mt-0">
                <Clip
                  src={AGENCE.clip}
                  poster={AGENCE.src}
                  label="Le bureau de l'agence en pixel art, puis la messagerie : un chef qui écrit sa réponse en direct, la file des conversations et un livrable à valider"
                />
              </Macbook>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/** Bas des deux applis vidéo : les usages, mon travail, et le lien vers l'autre appli. */
function AppliVideo({ appli, lien }: { appli: typeof ESTRADE; lien: { href: string; texte: string } }) {
  return (
    <>
      <ul className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {appli.usages.map((u) => (
          <li key={u.titre} className="reveal border-t border-[rgba(var(--voile),0.14)] pt-6">
            <h2 className="text-[1.3rem] font-bold leading-tight text-[var(--fort)]">{u.titre}</h2>
            <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-[var(--muted)]">{u.texte}</p>
          </li>
        ))}
      </ul>
      <div className="reveal mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <h2 className="h2 !text-[clamp(1.7rem,3vw,2.4rem)]">Ce que j&apos;ai fait</h2>
        <div>
          {appli.travail.map((t) => (
            <p key={t} className="mb-4 max-w-[62ch] text-[16.5px] leading-relaxed text-[var(--muted)]">{t}</p>
          ))}
          <div className="mt-7">
            <Pastilles items={appli.stack} couleurs />
          </div>
          <Link href={lien.href} className="pf-pilule mt-8">
            {lien.texte}
            <Fleche />
          </Link>
        </div>
      </div>
    </>
  );
}

/** Voxel TV : l'application d'origine, à essayer avec sa télécommande. */
export function SectionVoxel() {
  return (
    <section id="voxel" className="section scroll-mt-24 !pt-6" aria-labelledby="voxel-titre">
      <div className="wrap">
        <p className="eyebrow">Projet personnel</p>
        <h1 id="voxel-titre" className="h2 mt-4 max-w-3xl">
          Voxel TV, l&apos;appli vidéo que j&apos;ai faite pour chez moi
        </h1>
        <p className="lead mt-5 max-w-2xl">{VOXEL.intro}</p>
        <div className="mt-10">
          <VitrineVoxel />
        </div>
        <div className="mt-20">
          <h2 className="h2 max-w-2xl !text-[clamp(1.7rem,3vw,2.4rem)]">Commencé sur la télé, fini sur le téléphone</h2>
          <div className="mt-10">
            <EcransVoxel />
          </div>
        </div>
        <p className="mt-8 text-center text-[13px] text-[var(--muted)]">Affiches, images et logos des films : TMDB. Démo sans vidéo, non approuvée ni certifiée par TMDB.</p>
        <AppliVideo appli={VOXEL} lien={{ href: "/portfolio/estrade", texte: "Estrade, la même interface pour les pros" }} />
      </div>
    </section>
  );
}

/** Estrade : l'application vidéo, à essayer dans la page. */
export function SectionEstrade() {
  return (
    <section id="estrade" className="section scroll-mt-24 !pt-6" aria-labelledby="estrade-titre">
      <div className="wrap">
        <p className="eyebrow">Application vidéo</p>
        <h1 id="estrade-titre" className="h2 mt-4 max-w-3xl">
          Estrade, vos cours filmés dans votre propre appli
        </h1>
        <p className="lead mt-5 max-w-2xl">{ESTRADE.intro}</p>
        <div className="mt-10">
          <VitrineEstrade />
        </div>
        <AppliVideo appli={ESTRADE} lien={{ href: "/portfolio/voxel", texte: "Voxel TV, l'appli d'origine" }} />
      </div>
    </section>
  );
}

export function SectionTemplates({ page = false }: { page?: boolean }) {
  const Titre = page ? "h1" : "h2";
  return (
    <>
      {TEMPLATES.length > 0 && (
        <section
          id="templates"
          className="section scroll-mt-24 !pt-6"
          aria-labelledby="templates-titre"
        >
          <div className="wrap">
            <p className="eyebrow">Design de templates</p>
            <Titre id="templates-titre" className="h2 mt-4 max-w-3xl">
              {TEMPLATES.length} templates de sites, chacun avec sa direction
              artistique
            </Titre>
            <p className="lead mt-5 max-w-2xl">
              Restaurants, snacks, pizzerias, fleuristes, boulangerie… Je les
              dessine et je les intègre dans le constructeur de Primaps, à
              partir d&apos;une bibliothèque de sections et d&apos;effets
              communs : chaque texte et chaque photo se modifie au clic.
            </p>
          </div>
          <div className="mt-12">
            <MurTemplates templates={TEMPLATES} />
          </div>
          <div className="wrap">
            <div className="reveal card pf-verre pf-lueur relative mt-14 overflow-hidden !p-5 sm:!p-8 lg:!p-10">
              <span className="pf-spot" aria-hidden="true" />
              <div className="grid gap-8">
                <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
                  <div>
                  <p className="eyebrow">Tester les templates</p>
                  <h3 className="h2 mt-4 !text-[clamp(1.7rem,3vw,2.4rem)]">
                    Choisissez un métier, passez d&apos;un template à l&apos;autre
                  </h3>
                  </div>
                  <p className="text-[16px] leading-relaxed text-[var(--muted)] lg:justify-self-end lg:max-w-md">
                    Chaque démo est un vrai site rempli avec une maison fictive,
                    en version ordinateur et téléphone : on la fait défiler avec
                    ses animations, et les flèches changent de template.
                  </p>
                </div>
                <VitrineTemplates metiers={DEMOS_METIERS} />
              </div>
            </div>
          </div>
          <div className="wrap">
            <div className="reveal card pf-verre pf-lueur relative mt-16 overflow-hidden !p-6 sm:!p-8">
              <span className="pf-spot" aria-hidden="true" />
              <p className="eyebrow">Ma méthode de design</p>
              <ol className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {PRINCIPES_DESIGN.map((p, i) => (
                  <li key={p.titre}>
                    <p className="font-mono text-[12.5px] text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-[17px] font-semibold leading-snug text-[var(--fort)]">{p.titre}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{p.texte}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export function SectionClients() {
  return (
    <>
      <section
        id="clients"
        className="section scroll-mt-24 !pt-6"
        aria-labelledby="clients-titre"
      >
        <div className="wrap">
          <p className="eyebrow">Projets clients</p>
          <h1 id="clients-titre" className="h2 mt-4 max-w-3xl">
            Des sites livrés pour des commerçants
          </h1>
          <p className="lead mt-5 max-w-2xl">
            Pour chaque projet : le problème, ce que j&apos;ai fait, le
            résultat.
          </p>

          <div className="mt-14 space-y-24 lg:space-y-32">
            {ETUDES.map((p, i) => (
              <article
                key={p.slug}
                id={p.slug}
                className="reveal grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`relative lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                >
                  <Link
                    href={`/realisations/${p.slug}`}
                    aria-label={`Étude de cas ${p.nom}`}
                    className="block transition-transform duration-500 hover:-translate-y-1"
                  >
                    <DuoAppareils
                      ordinateur={{
                        ...p.ordinateur,
                        alt: `Site ${p.nom} sur ordinateur`,
                      }}
                      telephone={{
                        ...p.telephone,
                        alt: `Site ${p.nom} sur mobile`,
                      }}
                      telephoneAGauche={i % 2 === 1}
                    />
                  </Link>
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                  <p className="font-mono text-[13px] text-[var(--accent)]">
                    {String(i + 1).padStart(2, "0")} / {String(ETUDES.length).padStart(2, "0")}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="pack-etiquette">{p.type}</span>
                    <span className="chip-teinte">
                      {p.secteur} · {p.ville}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[1.9rem] font-bold leading-tight tracking-tight">
                    {p.nom}
                  </h3>
                  <p className="mt-3 text-[16.5px] leading-relaxed text-white">{p.accroche}</p>
                  {p.chiffres.length > 0 && (
                    <dl className="mt-6 grid grid-cols-2 gap-3">
                      {p.chiffres.slice(0, 4).map((c) => (
                        <div key={c.libelle} className="card pf-verre !rounded-2xl !p-4">
                          <dt className="sr-only">{c.libelle}</dt>
                          <dd className="grad text-[1.45rem] font-bold leading-none">{c.valeur}</dd>
                          <dd className="mt-1.5 text-[13px] leading-snug text-[var(--muted)]">{c.libelle}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <details className="group/etude mt-6 border-t border-white/10 pt-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-white [&::-webkit-details-marker]:hidden">
                      Le problème, ce que j&apos;ai fait, le résultat
                      <span className="text-[var(--accent)] transition-transform group-open/etude:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--muted)]">
                      <span className="font-semibold text-white">Le problème. </span>
                      {p.defi}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {p.solution.map((r) => (
                        <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-[var(--muted)]">
                          <Coche />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--muted)]">
                      <span className="font-semibold text-white">Le résultat. </span>
                      {p.resultat}
                    </p>
                  </details>
                  <div className="mt-6">
                    <Pastilles items={p.stack} />
                  </div>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex items-center gap-2 font-semibold text-[var(--accent)]">
                    Voir le site en ligne
                    <Fleche className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function SectionParcours() {
  return (
    <>
      <section id="parcours" className="section scroll-mt-24 !pt-10" aria-labelledby="parcours-titre">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">À propos</p>
            <h2 id="parcours-titre" className="h2 mt-4">
              Une double casquette, design et code
            </h2>
            <p className="lead mt-5 max-w-md">
              C&apos;est ce qui fait la différence : la même personne dessine le site, le code et le met en ligne.
            </p>
          </div>
          <ol className="relative grid gap-4 border-l border-white/10 pl-8">
            {PARCOURS.map((e, i) => (
              <li key={e.titre} className="reveal relative">
                <span className="absolute -left-[41px] top-5 grid h-5 w-5 place-items-center rounded-full border border-[var(--violet)] bg-[var(--bg)]" aria-hidden="true">
                  <i className="block h-2 w-2 rounded-full bg-[var(--violet-2)] shadow-[0_0_12px_var(--violet)]" />
                </span>
                <div className="card pf-verre pf-lueur relative p-6">
                  <span className="pf-spot" aria-hidden="true" />
                  <p className="font-mono text-[12.5px] text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-[1.15rem] font-bold text-white">{e.titre}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-[var(--muted)]">{e.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

export function SectionCompetences() {
  return (
    <>
      <section
        id="competences"
        className="section scroll-mt-24 pt-0"
        aria-labelledby="competences-titre"
      >
        <div className="wrap">
          <p className="eyebrow">Compétences</p>
          <h2 id="competences-titre" className="h2 mt-4">
            Du design à la production
          </h2>
          <p className="lead mt-5 max-w-2xl">
            Six domaines que je pratique au quotidien, chacun prouvé par un projet en ligne.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {COMPETENCES.map((c) => (
              <CarteCompetence key={c.titre} c={c} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function SectionContact() {
  return (
    <>
      <section className="section pt-0" aria-labelledby="contact-titre">
        <div className="wrap">
          <div className="carte-laser pf-lueur lent relative overflow-hidden px-6 py-14 text-center [--radius:28px] sm:px-12">
            <span className="pf-spot" aria-hidden="true" />
            <div
              className="halo -left-32 -top-40 h-[420px] w-[620px]"
              aria-hidden="true"
            />
            <h2 id="contact-titre" className="h2 relative mx-auto max-w-2xl">
              Un poste ou une mission à me proposer ?
            </h2>
            <p className="lead relative mx-auto mt-5 max-w-xl">
              Développement full-stack, IA ou UI/UX, en poste ou en freelance, à{" "}
              {SITE.ville} ou Toulouse.
            </p>
            <div className="relative mt-9">
              <Liens centre />
            </div>
            <p className="relative mt-6 text-[14.5px] text-[var(--muted)]">
              {CANDIDATURE.email}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}


/** Les projets, dans l'ordre des pages dédiées. */
export const PROJETS = [
  {
    slug: "primaps",
    eyebrow: "SaaS · projet principal",
    titre: "Primaps",
    texte:
      "Le logiciel tout-en-un des restaurants : fiche Google, site, réservations, commandes et fidélité reliés dans un seul tableau de bord. Conçu, designé et codé seul.",
    points: ["En service chez de vrais restaurants", "×2 d'apparitions sur Google", "Démo à tester en ligne"],
    image: "/portfolio/primaps/eclat-aujourdhui-sombre.webp",
    alt: "Le tableau de bord Primaps, écran Aujourd'hui",
  },
  {
    slug: "agence",
    eyebrow: "IA appliquée",
    titre: "Agence d'agents IA",
    texte:
      "Une équipe d'agents IA qui travaille sur Primaps : un orchestrateur, sept chefs spécialisés, chacun sur sa branche Git. Rien ne part en production sans mon accord.",
    points: ["Claude Code et MCP", "Sous-agents en parallèle", "Suivi en temps réel"],
    image: AGENCE.src,
    alt: "Le bureau de l'agence d'agents IA en pixel art",
  },
  {
    slug: "voxel",
    eyebrow: "Projet personnel",
    titre: "Voxel TV",
    texte: VOXEL.intro,
    points: ["Pensée pour la télécommande", "Télé, téléphone, ordinateur", "Commande à la voix"],
    image: "/voxel/accueil-tele.webp",
    alt: "Accueil de Voxel TV",
  },
  {
    slug: "estrade",
    eyebrow: "Application vidéo",
    titre: "Estrade",
    texte: ESTRADE.intro,
    points: ["Télé, téléphone, ordinateur", "Trois maisons à essayer", "Commande à la voix"],
    image: "/estrade/apercu.webp",
    alt: "Estrade sur une télé, aux couleurs d'une salle de sport",
  },
  {
    slug: "templates",
    eyebrow: "Design de templates",
    titre: `${TEMPLATES.length} templates de sites`,
    texte:
      "Une direction artistique par template, du bistrot au kebab, construits sur une bibliothèque commune de sections et d'effets. À tester en direct, sur ordinateur et téléphone.",
    points: ["7 métiers", "Modifiables au clic", "Démo en direct"],
    image: "/portfolio/templates/demo/snack-5-d.webp",
    alt: "Template Béton Burger sur ordinateur",
  },
  {
    slug: "projets-clients",
    eyebrow: "Projets clients",
    titre: "Des sites livrés pour des commerçants",
    texte: "Boutiques Shopify et site vitrine en ligne : LumiNice, Maison Ribier et le Bistrot des Musées, avec le problème, la solution et le résultat.",
    points: ["15 000 produits en ligne", "4 400 photos posées", "×2 d'apparitions sur Google"],
    image: ETUDES[0]?.couverture ?? "",
    alt: "Boutique en ligne LumiNice",
  },
] as const;

/** Accueil : un court résumé de chaque projet, chacun mène à sa page. */
export function SectionProjets({ seulement, titre = "Ce que j'ai construit" }: { seulement?: string[]; titre?: string } = {}) {
  const liste = seulement ? PROJETS.filter((p) => seulement.includes(p.slug)) : PROJETS;
  return (
    <section id="projets" className="section scroll-mt-24 pt-0" aria-labelledby="projets-titre">
      <div className="wrap">
        <p className="eyebrow">Projets</p>
        <h2 id="projets-titre" className="h2 mt-4">{titre}</h2>
        <ul className={`mt-10 grid gap-5 md:grid-cols-2 ${liste.length === 4 ? "xl:grid-cols-3" : ""}`}>
          {liste.map((p, i) => (
            <li key={p.slug} className={`reveal ${liste.length === 4 && i === 0 ? "md:col-span-2 xl:col-span-3" : liste.length === 4 && i === 3 ? "md:col-span-2 xl:col-span-1" : ""}`}>
              <Link
                href={`/portfolio/${p.slug}`}
                className={`pf-projet carte-laser lent pf-lueur group relative grid h-full overflow-hidden ${liste.length === 4 && i === 0 ? "pf-projet-large lg:grid-cols-[1.15fr_0.85fr]" : ""}`}
              >
                <span className="pf-spot" aria-hidden="true" />
                <div className={`pf-projet-visuel ${liste.length === 4 && i === 0 ? "lg:order-2" : ""}`}>
                  <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 640px, 92vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="relative flex flex-col p-6 sm:p-8">
                  <p className="eyebrow">{p.eyebrow}</p>
                  <h3 className="mt-3 text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-tight tracking-tight text-[var(--fort)]">{p.titre}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--muted)]">{p.texte}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.points.map((x) => (
                      <li key={x} className="vp-puce">{x}</li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 pt-1 font-semibold text-[var(--accent)]">
                    Voir le projet
                    <Fleche className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Haut d'une page projet : retour au portfolio. */
export function RetourPortfolio() {
  return (
    <div className="wrap pt-8">
      <Link href="/portfolio" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--muted)] hover:text-[var(--fort)]">
        <Fleche className="rotate-180 transition-transform group-hover:-translate-x-1" />
        Portfolio
      </Link>
    </div>
  );
}

/** Bas d'une page projet : le projet suivant. */
export function ProjetSuivant({ actuel }: { actuel: (typeof PROJETS)[number]["slug"] }) {
  const i = PROJETS.findIndex((p) => p.slug === actuel);
  const p = PROJETS[(i + 1) % PROJETS.length];
  return (
    <section className="section pt-0" aria-label="Projet suivant">
      <div className="wrap">
        <Link href={`/portfolio/${p.slug}`} className="pf-suivant carte-laser lent pf-lueur group relative">
          <span className="pf-spot" aria-hidden="true" />
          <span className="pf-suivant-image">
            <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 900px, 92vw" className="object-cover object-top" />
          </span>
          <span className="pf-suivant-texte block">
            <span className="eyebrow">Projet suivant</span>
            <span className="mt-3 block text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[var(--fort)]">{p.titre}</span>
            <span className="mt-3 line-clamp-3 text-[15.5px] leading-relaxed text-[var(--prose)]">{p.texte}</span>
            <span className="pf-pilule mt-6">
              Voir le projet
              <Fleche />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}

/** Accueil : les autres projets en cartes compactes (Voxel, Estrade, l'agence, puis chaque projet client). */
export function SectionAutresProjets() {
  const agence = PROJETS.find((p) => p.slug === "agence")!;
  const voxel = PROJETS.find((p) => p.slug === "voxel")!;
  const estrade = PROJETS.find((p) => p.slug === "estrade")!;
  const cartes = [
    { href: "/portfolio/voxel", eyebrow: voxel.eyebrow, titre: voxel.titre, texte: "L'appli vidéo que j'ai faite pour chez moi : télé, téléphone, ordinateur et commande à la voix.", image: voxel.image, alt: voxel.alt },
    { href: "/portfolio/estrade", eyebrow: estrade.eyebrow, titre: estrade.titre, texte: "Les cours filmés d'une salle, d'un studio ou d'un organisme de formation, dans une appli à leur nom.", image: estrade.image, alt: estrade.alt },
    { href: "/portfolio/agence", eyebrow: agence.eyebrow, titre: agence.titre, texte: "Une équipe d'agents IA qui travaille sur Primaps, chacun sur sa branche, sous mon contrôle.", image: agence.image, alt: agence.alt },
    ...ETUDES.map((e) => ({
      href: `/portfolio/projets-clients#${e.slug}`,
      eyebrow: e.type,
      titre: e.nom,
      texte: e.accroche,
      image: e.couverture,
      alt: `Site ${e.nom}`,
    })),
  ];
  return (
    <section id="projets" className="section scroll-mt-24 pt-0" aria-labelledby="projets-titre">
      <div className="wrap">
        <p className="eyebrow">Projets</p>
        <h2 id="projets-titre" className="h2 mt-4">Autres projets</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {cartes.map((c) => (
            <li key={c.href} className="reveal">
              <Link href={c.href} className="pf-projet carte-laser lent pf-lueur group relative flex h-full flex-col overflow-hidden">
                <span className="pf-spot" aria-hidden="true" />
                <div className="pf-projet-visuel">
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width: 1280px) 400px, (min-width: 640px) 46vw, 92vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="relative flex flex-1 flex-col p-5">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--accent)]">{c.eyebrow}</p>
                  <h3 className="mt-2 text-[1.2rem] font-bold leading-tight text-[var(--fort)]">{c.titre}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{c.texte}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-4 text-[14.5px] font-semibold text-[var(--accent)]">
                    Voir le projet
                    <Fleche className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
