// Page /portfolio : version « candidature » des réalisations, pour les recruteurs.
// Les projets clients reprennent les études de cas (src/content/projets.ts).

/** Liens de candidature : un champ vide masque son bouton (rien d'inventé). */
export const CANDIDATURE = {
  cv: "",
  email: "mornet.romain2@gmail.com",
  demoPrimaps: "https://www.primaps.fr/invite/portfolio",
};

/** Le concept de Primaps en 4 temps : uniquement des fonctions construites et présentes dans le code. */
export const CONCEPT_PRIMAPS = [
  {
    titre: "Être trouvé",
    resume: "Fiche Google gérée depuis Primaps et position mesurée sur Google Maps, rue par rue.",
    icone: "trouve",
    points: ["Fiche Google Business Profile connectée en OAuth", "Position mesurée sur une grille de 49 points", "Vues, appels, itinéraires et clics suivis"],
  },
  {
    titre: "Donner envie",
    resume: "Réponses aux avis préparées par l'IA, site créé depuis la fiche Google, publications Google.",
    icone: "envie",
    points: ["Réponses aux avis préparées par l'IA, validées avant envoi", "Site prérempli, choisi parmi 32 templates", "Publications sur la fiche Google"],
  },
  {
    titre: "Remplir la salle",
    resume: "Réservations et click & collect sans commission, plan de salle en direct pendant le service.",
    icone: "salle",
    points: ["Réservations sans commission, plan de salle à l'échelle", "Click & collect payé en ligne avec Stripe", "Menu QR des tables"],
  },
  {
    titre: "Faire revenir",
    resume: "Roulette au comptoir, carte de fidélité Google Wallet, relances et bilan mensuel.",
    icone: "revenir",
    points: ["Roulette au comptoir", "Carte de fidélité Google Wallet, parrainage", "Promos et relances par e-mail, bilan mensuel"],
  },
] as const;

/** Visite du produit : un écran réel de la démo (restaurant fictif « Bistrot Fernand ») par fonction, en clair et en sombre. */
export const VISITE_PRIMAPS = [
  {
    id: "aujourdhui",
    numero: "01 · Aujourd'hui",
    titre: "Tout le service sur un seul écran",
    texte: "Le premier écran du restaurateur résume sa journée et tient sans défilement sur ordinateur. Les commandes à accepter s'affichent comme des tickets de caisse, avec les réservations du jour, les avis sans réponse, le plat du jour sur l'ardoise et les chiffres du mois. Chaque carte mène à une seule action, en un geste.",
    points: ["Sans défilement sur ordinateur", "Tickets, ardoise : les objets du métier", "Une action par carte", "Clair et sombre"],
    src: "/portfolio/primaps/eclat-aujourdhui.webp",
    srcSombre: "/portfolio/primaps/eclat-aujourdhui-sombre.webp",
    tel: "/portfolio/primaps/tel-aujourdhui.webp",
    telSombre: "/portfolio/primaps/tel-aujourdhui-sombre.webp",
    alt: "Primaps, écran Aujourd'hui : commandes, réservations, avis et plat du jour du Bistrot Fernand",
  },
  {
    id: "visibilite",
    numero: "02 · Visibilité locale",
    titre: "Où le restaurant apparaît sur Google Maps, rue par rue",
    texte: "Primaps interroge Google sur une grille de 49 points autour du restaurant et affiche sa position à chaque endroit, face à ses concurrents. Le restaurateur voit où il perd des clients et quoi faire pour remonter. Juste à côté, les chiffres de Google : vues, appels, itinéraires et clics vers le site.",
    points: ["Grille de 49 positions", "Classement des concurrents", "Recherches suivies", "Actions des clients sur la fiche"],
    src: "/portfolio/primaps/eclat-visibilite.webp",
    srcSombre: "/portfolio/primaps/eclat-visibilite-sombre.webp",
    tel: "/portfolio/primaps/tel-visibilite.webp",
    telSombre: "/portfolio/primaps/tel-visibilite-sombre.webp",
    alt: "Primaps, carte des positions Google Maps autour du Bistrot Fernand",
  },
  {
    id: "avis",
    numero: "03 · Fiche Google et avis",
    titre: "Répondre à chaque avis, avec l'aide de l'IA",
    texte: "La fiche Google et ses avis sont réunis dans une seule rubrique. Les avis sans réponse arrivent en premier ; Claude prépare une réponse dans le ton du restaurant, que le restaurateur relit, ajuste et envoie. Les horaires, photos et publications de la fiche se modifient au même endroit, sans passer par Google.",
    points: ["Réponses préparées par l'IA", "Rien ne part sans validation", "Publications Google", "Fiche modifiable ici"],
    src: "/portfolio/primaps/eclat-avis.webp",
    srcSombre: "/portfolio/primaps/eclat-avis-sombre.webp",
    tel: "/portfolio/primaps/tel-avis.webp",
    telSombre: "/portfolio/primaps/tel-avis-sombre.webp",
    alt: "Primaps, réponse à un avis Google préparée par l'IA",
  },
  {
    id: "carte",
    numero: "04 · Ma carte",
    titre: "Une seule carte, reprise partout",
    texte: "Les plats se modifient sur place, avec ou sans photo. Une carte papier s'importe depuis une simple photo et l'IA corrige les fautes. Cette carte unique alimente le menu du site, la commande à emporter et le menu QR des tables : un prix changé une fois est à jour partout, une rupture se signale d'un geste.",
    points: ["Import depuis une photo", "Correction par l'IA", "Menu QR des tables", "Reliée au site et aux commandes"],
    src: "/portfolio/primaps/eclat-carte.webp",
    srcSombre: "/portfolio/primaps/eclat-carte-sombre.webp",
    tel: "/portfolio/primaps/tel-carte.webp",
    telSombre: "/portfolio/primaps/tel-carte-sombre.webp",
    alt: "Primaps, Ma carte : plats, catégories et ruptures du Bistrot Fernand",
  },
  {
    id: "site",
    numero: "05 · Site et constructeur",
    titre: "Un vrai site, prérempli et modifiable en un clic",
    texte: "Le site arrive déjà rempli par la fiche Google et la carte. Plus de 30 templates dessinés pour les restaurants, snacks, pizzerias, boulangeries et fleuristes ; le commerçant clique sur un texte ou une photo pour le changer directement sur la page, et passe d'un template à l'autre sans rien perdre. Les formulaires s'ouvrent dans l'éditeur.",
    points: ["Contenu prérempli", "Plus de 30 templates", "Tout se modifie au clic", "Changement de template sans perte"],
    src: "/portfolio/clips/editeur.jpg",
    clip: "/portfolio/clips/editeur.mp4",
    alt: "Primaps, constructeur de site : clic sur le titre, choix du template, puis le formulaire",
  },
  {
    id: "reservations",
    numero: "06 · Réservations",
    titre: "Le service du soir, table par table",
    texte: "Chaque restaurant a son plan de salle à l'échelle : salle, bar, terrasse. Les réservations du site et de la fiche Google s'y placent automatiquement table par table, et le plan montre en direct les tables libres, réservées, occupées ou en retard. Rappels par e-mail, liste d'attente et aucune commission par couvert.",
    points: ["Plan de salle à l'échelle", "Placement automatique", "Retards et liste d'attente", "Sans commission"],
    src: "/portfolio/primaps/eclat-reservations.webp",
    srcSombre: "/portfolio/primaps/eclat-reservations-sombre.webp",
    tel: "/portfolio/primaps/tel-reservations.webp",
    telSombre: "/portfolio/primaps/tel-reservations-sombre.webp",
    alt: "Primaps, plan de salle du Bistrot Fernand avec les réservations du soir",
  },
  {
    id: "commandes",
    numero: "07 · Click & collect",
    titre: "Les commandes à emporter, en colonnes",
    texte: "Les commandes passées sur le site arrivent avec une alerte sonore en cuisine. Elles avancent en colonnes colorées par étape, de « à accepter » à « prête », et le client est prévenu à chaque passage. Les ruptures se règlent en un geste, et le paiement se fait en ligne ou sur place.",
    points: ["Alerte sonore en cuisine", "Colonnes colorées par étape", "Client prévenu", "Sans commission"],
    src: "/portfolio/primaps/eclat-commandes.webp",
    srcSombre: "/portfolio/primaps/eclat-commandes-sombre.webp",
    tel: "/portfolio/primaps/tel-commandes.webp",
    telSombre: "/portfolio/primaps/tel-commandes-sombre.webp",
    alt: "Primaps, commandes à emporter rangées par étape",
  },
  {
    id: "fidelite",
    numero: "08 · Fidélité et roulette",
    titre: "Faire revenir les clients",
    texte: "Le client scanne le QR du comptoir, tourne la roue et gagne un lot, puis ajoute sa carte de fidélité dans le portefeuille de son téléphone. Le restaurateur choisit un style (classique, street, club) qui habille d'un coup la roue, la carte et les pancartes à imprimer, aux couleurs et au logo du restaurant. Promos et relances par e-mail s'y ajoutent.",
    points: ["Roulette au comptoir", "Carte dans le portefeuille du téléphone", "Un style pour roue, carte et pancartes", "Promos et relances"],
    src: "/portfolio/primaps/eclat-fidelite-v2.webp",
    srcSombre: "/portfolio/primaps/eclat-fidelite-v2-sombre.webp",
    tel: "/portfolio/primaps/tel-fidelite.webp",
    telSombre: "/portfolio/primaps/tel-fidelite-sombre.webp",
    alt: "Primaps, Fidélité et roulette : style, roue et carte du Bistrot Fernand",
  },
  {
    id: "bilan",
    numero: "09 · Bilan du mois",
    titre: "Ce que Primaps rapporte, chiffres à l'appui",
    texte: "Chaque mois, un bilan sous forme de ticket : clients venus par Primaps, avis, réservations, commandes, cartes de fidélité, chacun comparé au mois précédent. Il signale ce qui baisse avec l'action à faire, estime le chiffre d'affaires et le temps gagnés, et s'exporte en PDF pour le comptable.",
    points: ["Écarts avec le mois précédent", "Ce qui baisse et quoi faire", "Chiffre d'affaires et temps gagnés", "Export PDF"],
    src: "/portfolio/primaps/eclat-bilan.webp",
    srcSombre: "/portfolio/primaps/eclat-bilan-sombre.webp",
    tel: "/portfolio/primaps/tel-bilan.webp",
    telSombre: "/portfolio/primaps/tel-bilan-sombre.webp",
    alt: "Primaps, Bilan du mois du Bistrot Fernand",
  },
];

/** Cartes de fidélité (style Apple / Google Wallet) générées aux couleurs de chaque restaurant. */
export const CARTES_FIDELITE = [
  { src: "/portfolio/primaps/carte-fernand.webp", nom: "Bistrot Fernand" },
  { src: "/portfolio/primaps/carte-forno.webp", nom: "Forno Rosso" },
  { src: "/portfolio/primaps/carte-petrin.webp", nom: "Maison Pétrin" },
  { src: "/portfolio/primaps/carte-spot.webp", nom: "Le Spot" },
];

/** Clips des templates, en tête de la grille. */
/**
 * Les 3 templates en vidéo, chacun avec sa fiche de direction artistique.
 * Couleurs et polices relevées dans le code des templates Primaps (presets nina-bonita, fleuriste « jardin » clair, crousti).
 */
export type ClipTemplate = {
  clip: string;
  src: string;
  libelle: string;
  lien: string;
  /** Clé de la police de titre chargée sur la page (next/font). */
  police: "playfair" | "cormorant" | "fredoka";
  polices: string;
  couleurs: { hex: string; nom: string }[];
  signature: string;
};

/** « Tester les templates » : la démo remplie de chaque template, affichée dans un MacBook et un iPhone. */
// En local, la démo pointe vers l'aperçu Primaps du Mac (la page n'est pas encore en ligne) ;
// le site en ligne pointe toujours vers primaps.fr.
/** En local : l'aperçu Primaps qui tourne sur la machine (port 3013) ; en ligne : primaps.fr. */
export const DEMO_BASE = `${process.env.NEXT_PUBLIC_DEMO_PRIMAPS ?? (process.env.NODE_ENV === "development" ? "http://localhost:3013" : "https://www.primaps.fr")}/preview-templates/demo`;
export type DemoMetier = { id: string; libelle: string; templates: [nom: string, style: string][] };
// Même ordre que METIERS dans app/preview-templates/demo/page.tsx (Primaps) : l'index i y renvoie.
export const DEMOS_METIERS: DemoMetier[] = [
  {
    id: "restaurant",
    libelle: "Restaurant",
    templates: [
      ["Casa Alma", "Bodega andalouse"],
      ["Bistrot Fernand", "Bistrot vitré sombre"],
      ["La Cave d'Émile", "Bar à vins pierre et terracotta"],
      ["Chez Marcel", "Bistrot parisien Didone"],
      ["Maison Laurier", "Bistronomie laiton"],
      ["Le Mistral", "Méditerranéen sable et ocre"],
      ["Le Fumoir", "Grill kraft et fumée"],
      ["Dar Yasmine", "Riad en arches"],
      ["Old Barrel", "Saloon whiskey"],
    ],
  },
  {
    id: "asiatique",
    libelle: "Asiatique",
    templates: [
      ["Kaizen", "Sushi bar en scène"],
      ["Izakaya Hoshi", "Izakaya de nuit, lanternes"],
      ["Hinoki", "Table japonaise épurée"],
      ["Wok Street", "Wok terracotta"],
    ],
  },
  {
    id: "snack",
    libelle: "Snack et burger",
    templates: [
      ["Le Spot", "Pop solaire"],
      ["Le Charbon", "Kebab charbon et laiton"],
      ["Antalya Grill", "Kebab en arche"],
      ["Döner Club", "Affiche street"],
      ["Bobby's", "Diner juke-box"],
      ["Béton Burger", "Béton et affiches"],
      ["Black Angus", "Steakhouse noir"],
      ["Bun Bun", "Comptoir pastel"],
      ["Smash Club", "Smash pop turquoise"],
    ],
  },
  {
    id: "pizzeria",
    libelle: "Pizzeria",
    templates: [
      ["Forno Nero", "Feu de bois nocturne"],
      ["Pizza Pazza", "Al taglio, carrelage et néons"],
    ],
  },
  {
    id: "boulangerie",
    libelle: "Boulangerie et pâtisserie",
    templates: [
      ["Maison Manon", "Boulangerie de quartier"],
      ["Le Fournil", "Fournil à l'ancienne"],
      ["Choux & Cie", "Pop gourmand"],
      ["Maison Praline", "Maison pâtissière"],
    ],
  },
  {
    id: "fleuriste",
    libelle: "Fleuriste",
    templates: [
      ["Lierre & Lys", "Atelier crème et vert"],
      ["Lierre & Lys", "Serre nocturne"],
      ["Lierre & Lys", "Atelier botanique"],
    ],
  },
  {
    id: "decoration",
    libelle: "Décoration",
    templates: [
      ["Décoration 1", "Éditorial papier"],
    ],
  },
];

export const CLIPS_TEMPLATES: ClipTemplate[] = [
  {
    clip: "/portfolio/clips/tpl-nina.mp4",
    src: "/portfolio/clips/tpl-nina.jpg",
    libelle: "Restaurant 1",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=nina-bonita&panel=1",
    police: "playfair",
    polices: "Playfair Display + Poppins",
    couleurs: [
      { hex: "#173d14", nom: "Vert andalou" },
      { hex: "#fcc908", nom: "Or des titres" },
      { hex: "#ffffff", nom: "Texte sur verre" },
    ],
    signature: "Bodega de nuit : vidéo en ouverture, titres or sur vert profond, cartes en verre sombre.",
  },
  {
    clip: "/portfolio/clips/tpl-fleuriste.mp4",
    src: "/portfolio/clips/tpl-fleuriste.jpg",
    libelle: "Fleuriste 1",
    lien: "https://www.primaps.fr/preview-templates?s=fleuriste&v=fleuriste-jardin-clair&panel=1",
    police: "cormorant",
    polices: "Cormorant Garamond + Jost",
    couleurs: [
      { hex: "#fdfaf4", nom: "Papier" },
      { hex: "#3f5a2e", nom: "Feuillage" },
      { hex: "#e8c9c4", nom: "Pétale" },
    ],
    signature: "Éditorial botanique : photos en arche, médaillon, serif fine et beaucoup d'air.",
  },
  {
    clip: "/portfolio/clips/tpl-burger.mp4",
    src: "/portfolio/clips/tpl-burger.jpg",
    libelle: "Burger 7",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=crousti-turquoise&panel=1",
    police: "fredoka",
    polices: "Fredoka + Poppins",
    couleurs: [
      { hex: "#2fa8ad", nom: "Turquoise" },
      { hex: "#f4e04d", nom: "Soleil" },
    ],
    signature: "Street pop : aplats francs, typo ronde et grasse, carte pensée pour commander vite.",
  },
];

/** Comment je dessine un template : ce que chaque template du catalogue respecte. */
export const PRINCIPES_DESIGN = [
  {
    icone: "identite",
    titre: "Une identité dès le premier écran",
    texte: "Le hero porte toute la direction artistique : on reconnaît le template avant même de défiler.",
    points: ["Arches et motifs sur mesure", "Vidéo ou photo plein cadre", "Typographies choisies par métier"],
  },
  {
    icone: "systeme",
    titre: "Un système, pas des pages",
    texte: "Chaque section existe en plusieurs variantes dans une bibliothèque commune. Un template, c'est un assemblage de ces briques.",
    points: ["Header, hero, carte, galerie, avis", "Briques réutilisées partout", "Variantes combinables entre elles"],
  },
  {
    icone: "mouvement",
    titre: "Le mouvement au service du contenu",
    texte: "Les animations guident l'œil vers le plat, la carte ou le bouton réserver, jamais l'inverse.",
    points: ["Arche épinglée, cartes empilées", "Rangées qui glissent au défilement", "Coupées si le visiteur le demande"],
  },
  {
    icone: "edition",
    titre: "Pensé pour être modifié",
    texte: "Le commerçant change un texte ou une photo d'un clic, et le rendu reste identique partout.",
    points: ["Édition au clic, sans code", "Même rendu site, éditeur, mobile", "Changement de template sans perte"],
  },
] as const;

/** Parcours, repris de la page À propos du site Romain DesignCode. */
export const PARCOURS = [
  {
    titre: "Autodidacte",
    texte: "J'ai commencé seul, le code comme le design.",
  },
  {
    titre: "Diplôme en développement web",
    texte: "Pour compléter ce parcours d'autodidacte par une formation reconnue.",
  },
  {
    titre: "Certification en design UI/UX",
    texte: "La seconde casquette : la même personne dessine l'interface, la code et la met en ligne.",
  },
  {
    titre: "Romain DesignCode, puis Primaps",
    texte: "Des boutiques Shopify et des sites vitrine pour des entreprises de toute la France. En travaillant avec des restaurants, j'ai vu qu'ils avaient tous le même besoin : j'ai créé Primaps.",
  },
];


export const STACK_PRIMAPS = [
  "Next.js",
  "React",
  "TypeScript",
  "Supabase (Postgres, RLS)",
  "Stripe",
  "Resend",
  "Vercel",
  "Sentry",
  "Tailwind CSS",
];

export const AGENCE = {
  src: "/portfolio/clips/agence.jpg",
  clip: "/portfolio/clips/agence.mp4",
  points: [
    "Un orchestrateur répartit chaque demande entre sept « chefs » spécialisés : produit, templates, sites clients, prospection, devis, marketing, support.",
    "Chaque chef charge des rôles métier (design, Shopify, SEO, tests…) et lance des sous-agents en parallèle pour les gros volumes.",
    "Chaque agent travaille dans son propre worktree Git, sur sa branche, et livre une pull request avec un aperçu local.",
    "Un bureau en pixel art et une messagerie montrent en temps réel qui travaille sur quoi : je parle à chaque chef dans sa conversation, je vois sa réponse s'écrire et je valide ses livrables ; rien ne part en production sans mon accord.",
  ],
  stack: [
    "Claude Code",
    "Agents et sous-agents",
    "MCP",
    "Git worktrees",
    "Supabase Realtime",
    "Scripts Bash / Node",
  ],
};

/** Voxel TV : l'application d'origine, faite pour la maison. La démo est dans public/voxel, assemblée par scripts/voxel/fabriquer.mjs. */
export const VOXEL = {
  intro:
    "Les applis vidéo noient les bons films dans la masse. J'ai conçu la mienne, pour chez moi : elle s'ouvre sur ce qu'on regardait, et tout se fait à la télécommande.",
  usages: [
    { titre: "Pensée pour la télécommande", texte: "Quatre flèches et OK. L'élément visé s'allume en turquoise, la grande image suit sans qu'on clique." },
    { titre: "Trouver sans chercher", texte: "Un top du moment, des genres qui se combinent, et le nombre de titres qui change à chaque filtre." },
    { titre: "« Alexa, mets Interstellar »", texte: "L'enceinte allume la télé, ouvre l'appli et lance le film là où on l'avait laissé." },
    { titre: "Chacun son profil", texte: "Sa liste, ses reprises et ses recommandations, les mêmes sur tous les écrans de la maison." },
  ],
  travail: [
    "Tout est parti de mon canapé : je regarde, je note ce qui gêne, je corrige, je réinstalle. L'interface, le parcours et les applications viennent de là, avec l'IA pour écrire le code.",
    "C'est un projet personnel, utilisé chaque jour à la maison. La version iPhone n'a été essayée que sur simulateur. La démo est la vraie appli, avec un petit catalogue de films connus ; une image fixe remplace la vidéo.",
  ],
  stack: ["Kotlin / Jetpack Compose", "Fire TV et Android", "Electron (Mac et Windows)", "SwiftUI", "LG webOS", "Supabase", "Alexa"],
};

/** Estrade : l'application vidéo pour les pros. La démo est dans public/estrade, ses maisons sont fictives. */
export const ESTRADE = {
  intro:
    "Une salle de sport, un studio ou un organisme de formation filme ses cours, puis les perd dans un dossier partagé. Estrade les range dans une appli à leur nom, sur la télé, le téléphone et l'ordinateur.",
  usages: [
    { titre: "À leur nom, à leurs couleurs", texte: "Logo, couleur et rubriques changent d'une maison à l'autre. Changez de maison juste au-dessus : c'est la même appli." },
    { titre: "On reprend où on s'est arrêté", texte: "Une séance commencée sur le téléphone continue sur la télé, au même endroit." },
    { titre: "Faite pour la télécommande", texte: "Sur la télé, tout se fait avec quatre flèches et OK. Essayez : cliquez dans l'écran, puis utilisez les flèches du clavier." },
    { titre: "Sans les mains", texte: "« Alexa, dis à Estrade de mettre le cours de boxe. » La télé s'allume et la vidéo démarre, pratique avec des gants." },
  ],
  travail: [
    "J'ai conçu l'interface, le parcours et les applications, avec l'IA pour écrire le code. Chaque support a ses propres écrans : on ne tient pas un téléphone comme on regarde une télé.",
    "L'appli tourne chaque jour chez moi, sur la télé, le téléphone et l'ordinateur. La démo en reprend l'interface avec trois maisons fictives.",
  ],
  stack: ["Kotlin / Jetpack Compose", "Fire TV et Android", "SwiftUI", "Electron", "LG webOS", "Supabase", "Alexa"],
};

export type Template = {
  src: string;
  libelle: string;
  style: string;
  lien: string;
};

/** Tous les templates complets du catalogue Primaps (aucune « photo en attente »), aperçu réel en lien. */
export const TEMPLATES: Template[] = DEMOS_METIERS.flatMap((m) =>
  m.templates.map(([libelle, style], i) => ({
    src: `/portfolio/templates/demo/${m.id}-${i}-d.webp`,
    libelle,
    style,
    lien: `${DEMO_BASE}?m=${m.id}&i=${i}`,
  })),
);

/** « Du design à la production » : six domaines, chacun prouvé par des projets en ligne. */
export type Competence = {
  titre: string;
  couleur: "violet" | "bleu" | "vert" | "rose" | "or" | "cyan" | "rouge";
  icone: "design" | "front" | "back" | "ia" | "ecommerce" | "seo" | "ux" | "api" | "qualite" | "produit";
  accroche: string;
  preuves: { projet: string; texte: string }[];
  outils: string[];
};
export const COMPETENCES: Competence[] = [
  {
    titre: "Design UI/UX",
    couleur: "violet",
    icone: "design",
    accroche: "Comprendre le vrai besoin avant de dessiner, puis des écrans sobres qui font gagner du temps.",
    preuves: [
      { projet: "Recherche utilisateur", texte: "Observer le terrain et poser les bonnes questions pour trouver le besoin réel derrière la demande exprimée." },
      { projet: "Primaps", texte: "Des écrans sobres et efficaces : une action par carte, l'essentiel visible sans défilement." },
            { projet: "Figma", texte: "Composants, variables et prototypes interactifs pour tester un parcours avant de le coder." },
    ],
    outils: ["Figma", "Composants et variables", "Prototypage", "Entretiens utilisateurs", "Design system"],
  },
  {
    titre: "Front-end",
    couleur: "bleu",
    icone: "front",
    accroche: "Des interfaces rapides, animées avec retenue, solides sur mobile.",
    preuves: [
      { projet: "Primaps", texte: "Éditeur de site visuel : on clique sur un élément pour le modifier, on change de template sans rien perdre." },
      { projet: "Primaps", texte: "Application installable, commandes et réservations en temps réel, alerte sonore en cuisine." },
      { projet: "Portfolio", texte: "Ce site : thème clair et sombre, démos et templates embarqués en direct dans les appareils." },
    ],
    outils: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Motion"],
  },
  {
    titre: "Back-end et données",
    couleur: "vert",
    icone: "back",
    accroche: "Des données propres, isolées client par client et reliées entre elles.",
    preuves: [
      { projet: "Primaps", texte: "Base Postgres multi-établissements, chaque client isolé par Row Level Security, migrations versionnées." },
      { projet: "Primaps", texte: "Moteur de réservation : plan de salle, placement automatique des tables, rappels planifiés." },
      { projet: "Primaps", texte: "Abonnements et paiements Stripe, webhooks, e-mails transactionnels, cartes Google Wallet." },
    ],
    outils: ["Supabase", "PostgreSQL", "API REST", "Stripe", "Webhooks", "pg_cron"],
  },
  {
    titre: "IA et agents",
    couleur: "rose",
    icone: "ia",
    accroche: "L'IA là où elle fait gagner du temps, toujours sous contrôle humain.",
    preuves: [
      { projet: "Agence IA", texte: "Une équipe d'agents IA : un agent par métier, un orchestrateur qui répartit les tâches et suit leur avancement." },
      { projet: "Primaps", texte: "Réponses aux avis Google rédigées par Claude puis validées par le restaurateur ; carte importée depuis une photo." },
      { projet: "Visuels", texte: "Images générées puis détourées avec Gemini et Canva, intégrées directement dans les templates." },
    ],
    outils: ["Claude API", "Claude Code", "MCP", "Gemini", "Prompt engineering"],
  },
  {
    titre: "E-commerce",
    couleur: "or",
    icone: "ecommerce",
    accroche: "Des catalogues de milliers de produits, tenus à jour sans ressaisie.",
    preuves: [
      { projet: "LumiNice", texte: "Boutique Shopify de 15 000 produits, stock et prix synchronisés chaque heure avec l'API du fournisseur." },
      { projet: "Maison Ribier", texte: "Catalogue de lunettes de luxe repris marque par marque : 455 produits, plus de 4 400 photos posées." },
      { projet: "Shopify", texte: "Thèmes Liquid sur mesure, filtres par univers, parcours d'achat testé jusqu'au paiement." },
    ],
    outils: ["Shopify", "Liquid", "API fournisseurs", "Traitement d'images", "GitHub Actions"],
  },
  {
    titre: "SEO et mise en production",
    couleur: "cyan",
    icone: "seo",
    accroche: "Être trouvé sur Google, et que tout tienne une fois en ligne.",
    preuves: [
      { projet: "Bistrot des Musées", texte: "Site et fiche Google suivis : deux fois plus d'apparitions sur Google, 2e sur Maps pour « bistrot Montpellier »." },
      { projet: "LumiNice", texte: "14 900 redirections et données structurées pour garder le référencement de l'ancien site." },
      { projet: "Primaps", texte: "Plus de 450 fichiers de tests Vitest, une centaine de scénarios Playwright, intégration continue, Sentry." },
    ],
    outils: ["SEO technique", "SEO local", "Vitest", "Playwright", "Vercel", "Sentry"],
  },
];

/** Compétences mobilisées sur Primaps : ce qui a été construit, et avec quoi. */
export const COMPETENCES_PRIMAPS: Competence[] = [
  {
    titre: "Recherche et UX",
    couleur: "bleu",
    icone: "ux",
    accroche: "Partir de ce que vit un restaurateur pendant le service.",
    preuves: [
      { projet: "Terrain", texte: "Observer le service en restaurant et poser les bonnes questions pour trouver le vrai besoin derrière chaque demande." },
      { projet: "Mise en route", texte: "5 étapes : la fiche Google préremplit le site, la carte et les horaires." },
      { projet: "Coup de feu", texte: "L'essentiel du service visible sans défilement, sur ordinateur comme sur tablette." },
    ],
    outils: ["Recherche terrain", "Tests utilisateurs", "Parcours", "Architecture de l'info"],
  },
  {
    titre: "UI et design system",
    couleur: "or",
    icone: "design",
    accroche: "Une interface cohérente sur dix rubriques, qui parle le langage du métier.",
    preuves: [
      { projet: "Design system", texte: "Composants partagés par les 10 rubriques, en thème clair et sombre." },
      { projet: "Langage visuel", texte: "Tickets de caisse, ardoise, carte de fidélité, roue cadeau : des objets que le restaurateur connaît." },
      { projet: "Responsive", texte: "Du téléphone de 375 px au grand écran, contrastes et cibles tactiles vérifiés." },
    ],
    outils: ["Design tokens", "Dark mode", "Responsive", "Accessibilité"],
  },
  {
    titre: "Front-end",
    couleur: "vert",
    icone: "front",
    accroche: "Un éditeur de site aussi simple qu'un clic sur la page.",
    preuves: [
      { projet: "Éditeur", texte: "On modifie au clic sur la page, on change de template sans rien perdre." },
      { projet: "Templates", texte: "Plus de 30 templates sur mesure, de la restauration au fleuriste, avec leurs animations." },
      { projet: "Temps réel", texte: "Application installable, commandes en direct avec alerte sonore en cuisine." },
    ],
    outils: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion"],
  },
  {
    titre: "Architecture et données",
    couleur: "rouge",
    icone: "back",
    accroche: "Une seule source de vérité, isolée client par client.",
    preuves: [
      { projet: "Multi-établissements", texte: "Chaque client isolé par Row Level Security dans Postgres." },
      { projet: "Données reliées", texte: "Un plat ou un horaire changé une fois l'est sur le site, en commande et au menu QR des tables." },
      { projet: "Réservations", texte: "Plan de salle à l'échelle, placement automatique des tables, rappels planifiés." },
    ],
    outils: ["Supabase", "PostgreSQL", "RLS", "pg_cron", "API REST"],
  },
  {
    titre: "Intégrations",
    couleur: "bleu",
    icone: "api",
    accroche: "Brancher Primaps sur les outils que le restaurant utilise déjà.",
    preuves: [
      { projet: "Google", texte: "Fiche, avis et statistiques synchronisés en OAuth avec Google Business Profile." },
      { projet: "Paiements", texte: "Abonnements Stripe, e-mails transactionnels, cartes de fidélité Google Wallet." },
      { projet: "Classement", texte: "Position sur Google Maps mesurée sur 49 points autour du restaurant, cartographiée." },
    ],
    outils: ["Google APIs", "OAuth 2.0", "Stripe", "Resend", "Mapbox"],
  },
  {
    titre: "IA appliquée",
    couleur: "or",
    icone: "ia",
    accroche: "L'IA fait le brouillon, le restaurateur garde la main.",
    preuves: [
      { projet: "Avis", texte: "Réponses rédigées par Claude, toujours relues et validées par le restaurateur." },
      { projet: "Carte", texte: "Carte papier importée depuis une photo, fautes corrigées automatiquement." },
      { projet: "Agence", texte: "Une équipe d'agents IA qui m'assiste au quotidien (voir le projet Agence IA)." },
    ],
    outils: ["Claude API", "Gemini", "Prompt engineering", "Humain dans la boucle"],
  },
  {
    titre: "Qualité et production",
    couleur: "vert",
    icone: "qualite",
    accroche: "Un outil utilisé en plein service doit rester fiable.",
    preuves: [
      { projet: "Tests", texte: "Plus de 450 fichiers de tests Vitest et une centaine de scénarios Playwright." },
      { projet: "Production", texte: "Erreurs suivies avec Sentry, déploiement continu sur Vercel, 150 migrations SQL versionnées." },
    ],
    outils: ["Vitest", "Playwright", "Sentry", "GitHub Actions", "Vercel"],
  },
  {
    titre: "Produit et business",
    couleur: "rouge",
    icone: "produit",
    accroche: "Un produit vendu et utilisé, pas une maquette.",
    preuves: [
      { projet: "Offre", texte: "Tarification à 49 € et 99 € par mois, site de vente primaps.fr, démo en lecture seule." },
      { projet: "Résultats", texte: "Au Bistrot des Musées : deux fois plus d'apparitions sur Google et +56 % d'appels en 3 mois." },
    ],
    outils: ["Product management", "Pricing", "SEO local", "Go-to-market"],
  },
];

/** Démarche et résultats, chiffres réels. */
export const DEMARCHE_PRIMAPS = {
  chiffres: [
    { valeur: "×2", libelle: "d'apparitions sur Google pour le Bistrot des Musées" },
    { valeur: "+56 %", libelle: "d'appels reçus par le restaurant en 3 mois" },
    { valeur: "174", libelle: "clics vers son site en 3 mois" },
    { valeur: "2e", libelle: "sur Google Maps pour « bistrot Montpellier »" },
  ],
  principes: [
    "Partir du terrain : visites de restaurants et retours des restaurateurs qui utilisent Primaps.",
    "Garder le plus simple : une fonction rarement utilisée n'a pas sa place dans l'interface.",
    "Tout relier : la fiche Google préremplit le site, la carte alimente le site, les commandes et le menu QR.",
    "Un écran se comprend en plein service : une action par carte, un geste par action.",
    "Un seul design system pour les 10 rubriques, du téléphone au grand écran, en clair et en sombre.",
    "Tester avant de livrer : plus de 450 fichiers de tests Vitest, une centaine de scénarios Playwright, 150 migrations SQL versionnées."
  ],
};
