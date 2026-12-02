// Page /portfolio : version « candidature » des réalisations, pour les recruteurs.
// Les projets clients reprennent les études de cas (src/content/projets.ts).

/** Liens de candidature : un champ vide masque son bouton (rien d'inventé). */
export const CANDIDATURE = {
  cv: "",
  email: "mornet.romain2@gmail.com",
  demoPrimaps: "https://www.primaps.fr/invite/portfolio",
};

/** Le concept de Primaps en 4 temps, avec les fonctions de l'offre (lib/marketing/formules.ts de Primaps). */
export const CONCEPT_PRIMAPS = [
  {
    titre: "Être trouvé",
    icone: "trouve",
    points: [
      "Fiche Google optimisée",
      "À jour sur Bing, Apple Plans, TripAdvisor et PagesJaunes",
      "Recommandé quand on demande à ChatGPT où manger",
      "Carte des positions sur Google Maps et suivi de la visibilité",
    ],
  },
  {
    titre: "Donner envie",
    icone: "envie",
    points: [
      "Réponses aux avis Google en moins de 48 h, aidées par l'IA",
      "Site en plusieurs langues, choisi parmi les templates",
      "Menu QR multilangue",
      "1 post par semaine sur Instagram, Facebook et la fiche Google",
    ],
  },
  {
    titre: "Remplir la salle",
    icone: "salle",
    points: [
      "Réservations sans commission",
      "Plan de salle en direct pendant le service",
      "Click & collect payé en ligne, sans commission",
      "Boutons « Réserver » et « Commander » sur la fiche Google",
    ],
  },
  {
    titre: "Faire revenir",
    icone: "revenir",
    points: [
      "Roulette au comptoir pour récolter plus d'avis",
      "Carte de fidélité dans le portefeuille du téléphone",
      "Promos, relances par e-mail et parrainage",
      "Bilan mensuel",
    ],
  },
] as const;

/** Visite du produit : un écran réel de la démo (restaurant fictif « Bistrot Fernand ») par fonction, en clair et en sombre. */
export const VISITE_PRIMAPS = [
  {
    id: "aujourdhui",
    numero: "01 · Aujourd'hui",
    titre: "Tout le service sur un seul écran",
    texte: "C'est l'écran d'arrivée, pensé pour le coup de feu : il tient sans défilement sur ordinateur. Les commandes à accepter s'affichent comme des tickets de caisse, avec les réservations du jour, les avis sans réponse, le plat du jour sur l'ardoise et les chiffres du mois. Chaque carte mène à une seule action, en un geste.",
    points: ["Sans défilement sur ordinateur", "Tickets, ardoise : les objets du métier", "Une action par carte", "Clair et sombre"],
    src: "/portfolio/primaps/m-aujourdhui.webp",
    srcSombre: "/portfolio/primaps/m-aujourdhui-sombre.webp",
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
    src: "/portfolio/primaps/m-visibilite.webp",
    srcSombre: "/portfolio/primaps/m-visibilite-sombre.webp",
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
    src: "/portfolio/primaps/m-avis.webp",
    srcSombre: "/portfolio/primaps/m-avis-sombre.webp",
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
    src: "/portfolio/primaps/m-carte.webp",
    srcSombre: "/portfolio/primaps/m-carte-sombre.webp",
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
    src: "/portfolio/primaps/m-reservations.webp",
    srcSombre: "/portfolio/primaps/m-reservations-sombre.webp",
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
    src: "/portfolio/primaps/m-commandes.webp",
    srcSombre: "/portfolio/primaps/m-commandes-sombre.webp",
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
    src: "/portfolio/primaps/m-fidelite.webp",
    srcSombre: "/portfolio/primaps/m-fidelite-sombre.webp",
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
    src: "/portfolio/primaps/m-bilan.webp",
    srcSombre: "/portfolio/primaps/m-bilan-sombre.webp",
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

export type Template = {
  src: string;
  libelle: string;
  style: string;
  lien: string;
};

/** Tous les templates complets du catalogue Primaps (aucune « photo en attente »), aperçu réel en lien. */
export const TEMPLATES: Template[] = [
  {
    src: "/portfolio/templates/bistro-nina-bonita.webp",
    libelle: "Restaurant 1",
    style: "Bodega andalouse",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=nina-bonita&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-fernand.webp",
    libelle: "Restaurant 2",
    style: "Bistrot vitré sombre",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=fernand&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-ecusson-sombre.webp",
    libelle: "Restaurant 3",
    style: "Bar à vins pierre et terracotta",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=ecusson-sombre&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-ecusson-clair.webp",
    libelle: "Restaurant 4",
    style: "Bistrot parisien Didone",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=ecusson-clair&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-gastro.webp",
    libelle: "Restaurant 5",
    style: "Bistronomie laiton",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=gastro&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-comedie-clair.webp",
    libelle: "Restaurant 6",
    style: "Méditerranéen sable et ocre",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=comedie-clair&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-burger5.webp",
    libelle: "Restaurant 7",
    style: "Grill kraft et fumée",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=burger5&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-oriental2riad.webp",
    libelle: "Restaurant 8",
    style: "Riad en arches",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=oriental2riad&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-berlinois.webp",
    libelle: "Restaurant 9",
    style: "Classique vert forêt et or",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=berlinois&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-coffee-premium.webp",
    libelle: "Coffee shop 1",
    style: "Coffee shop premium",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=coffee-premium&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-whiskey.webp",
    libelle: "Bar 1",
    style: "Saloon whiskey",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=whiskey&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-asian-izakaya.webp",
    libelle: "Asiatique 1",
    style: "Izakaya laque et or",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=asian-izakaya&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-asia-sushi.webp",
    libelle: "Asiatique 2",
    style: "Sushi bar en scène",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=asia-sushi&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-asia-izakaya.webp",
    libelle: "Asiatique 3",
    style: "Izakaya de nuit, lanternes",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=asia-izakaya&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-asia-zen.webp",
    libelle: "Asiatique 4",
    style: "Table japonaise épurée",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=asia-zen&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-asian-zen.webp",
    libelle: "Asiatique 5",
    style: "Zen washi et vermillon",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=asian-zen&panel=1",
  },
  {
    src: "/portfolio/templates/bistro-asian-wok.webp",
    libelle: "Asiatique 6",
    style: "Wok terracotta",
    lien: "https://www.primaps.fr/preview-templates?s=bistro&v=asian-wok&panel=1",
  },
  {
    src: "/portfolio/templates/pizzeria-forno-sombre.webp",
    libelle: "Pizzeria 2",
    style: "Feu de bois nocturne",
    lien: "https://www.primaps.fr/preview-templates?s=pizzeria&v=forno-sombre&panel=1",
  },
  {
    src: "/portfolio/templates/snack-snack-pop.webp",
    libelle: "Snack 1",
    style: "Pop solaire",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=snack-pop&panel=1",
  },
  {
    src: "/portfolio/templates/snack-kebab2.webp",
    libelle: "Snack 2",
    style: "Kebab charbon et laiton",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=kebab2&panel=1",
  },
  {
    src: "/portfolio/templates/snack-oriental3.webp",
    libelle: "Snack 3",
    style: "Kebab en arche",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=oriental3&panel=1",
  },
  {
    src: "/portfolio/templates/snack-oriental2snack.webp",
    libelle: "Snack 4",
    style: "Affiche street",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=oriental2snack&panel=1",
  },
  {
    src: "/portfolio/templates/snack-crousti.webp",
    libelle: "Burger 1",
    style: "Diner juke-box",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=crousti&panel=1",
  },
  {
    src: "/portfolio/templates/snack-burger2.webp",
    libelle: "Burger 2",
    style: "Béton et affiches",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=burger2&panel=1",
  },
  {
    src: "/portfolio/templates/snack-burger3.webp",
    libelle: "Burger 3",
    style: "Steakhouse noir",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=burger3&panel=1",
  },
  {
    src: "/portfolio/templates/snack-burger4.webp",
    libelle: "Burger 4",
    style: "Comptoir pastel",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=burger4&panel=1",
  },
  {
    src: "/portfolio/templates/snack-crousti-turquoise.webp",
    libelle: "Burger 7",
    style: "Smash pop turquoise",
    lien: "https://www.primaps.fr/preview-templates?s=snack&v=crousti-turquoise&panel=1",
  },
  {
    src: "/portfolio/templates/fleuriste-fleuriste-jardin-clair.webp",
    libelle: "Fleuriste 1",
    style: "Atelier crème et vert",
    lien: "https://www.primaps.fr/preview-templates?s=fleuriste&v=fleuriste-jardin-clair&panel=1",
  },
  {
    src: "/portfolio/templates/fleuriste-fleuriste-serre-sombre.webp",
    libelle: "Fleuriste 2",
    style: "Serre nocturne",
    lien: "https://www.primaps.fr/preview-templates?s=fleuriste&v=fleuriste-serre-sombre&panel=1",
  },
  {
    src: "/portfolio/templates/fleuriste-fleuriste-atelier-clair.webp",
    libelle: "Fleuriste 3",
    style: "Atelier botanique",
    lien: "https://www.primaps.fr/preview-templates?s=fleuriste&v=fleuriste-atelier-clair&panel=1",
  },
  {
    src: "/portfolio/templates/decoration-decoration-papier.webp",
    libelle: "Décoration 1",
    style: "Éditorial papier",
    lien: "https://www.primaps.fr/preview-templates?s=decoration&v=decoration-papier&panel=1",
  },
  {
    src: "/portfolio/templates/patisserie-patisserie-pop-clair.webp",
    libelle: "Pâtisserie 1",
    style: "Pop gourmand",
    lien: "https://www.primaps.fr/preview-templates?s=patisserie&v=patisserie-pop-clair&panel=1",
  },
  {
    src: "/portfolio/templates/boulangerie-boulangerie-pop-clair.webp",
    libelle: "Boulangerie 1",
    style: "Boulangerie de quartier",
    lien: "https://www.primaps.fr/preview-templates?s=boulangerie&v=boulangerie-pop-clair&panel=1",
  },
];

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
    accroche: "Je dessine avant de coder, et je valide sur le terrain.",
    preuves: [
      { projet: "Primaps", texte: "Dashboard complet en clair et sombre, du téléphone au grand écran, confronté à un panel de 50 restaurateurs." },
      { projet: "Templates", texte: "Plus de 30 templates de sites, chacun avec sa direction artistique, ses composants et ses animations." },
      { projet: "Figma", texte: "Maquettes, prototypes et design system en tokens, repris tels quels dans le code." },
    ],
    outils: ["Figma", "Design system", "Prototypage", "Recherche utilisateur", "Accessibilité"],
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
      { projet: "Primaps", texte: "Tests unitaires et de bout en bout, intégration continue, déploiement sur Vercel, erreurs suivies avec Sentry." },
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
      { projet: "Terrain", texte: "Visites en restaurant et panel de 50 restaurateurs : 54 irritants relevés, traités un par un." },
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
    outils: ["Figma", "Design tokens", "Dark mode", "Responsive", "WCAG"],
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
      { projet: "Données reliées", texte: "Un plat ou un horaire changé une fois l'est sur le site, en commande et au menu QR." },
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
      { projet: "Agence", texte: "Une équipe d'agents IA qui m'assiste au quotidien, présentée plus bas." },
    ],
    outils: ["Claude API", "Gemini", "Prompt engineering", "Humain dans la boucle"],
  },
  {
    titre: "Qualité et production",
    couleur: "vert",
    icone: "qualite",
    accroche: "Un outil de service ne doit jamais tomber pendant le coup de feu.",
    preuves: [
      { projet: "Tests", texte: "Unitaires et de bout en bout, contrôles visuels automatiques à chaque largeur d'écran." },
      { projet: "Production", texte: "Erreurs suivies en direct, sauvegardes vérifiées, déploiement continu." },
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
      { projet: "Résultats", texte: "+100 % d'interactions Google en 3 mois au Bistrot des Musées." },
    ],
    outils: ["Product management", "Pricing", "SEO local", "Go-to-market"],
  },
];

/** Démarche et résultats, chiffres réels. */
export const DEMARCHE_PRIMAPS = {
  chiffres: [
    { valeur: "≈ 50", libelle: "restaurateurs en panel" },
    { valeur: "54", libelle: "retours traités un par un" },
    { valeur: "+100 %", libelle: "d'interactions sur la fiche du Bistrot des Musées en 3 mois" },
    { valeur: "2e", libelle: "sur Google Maps pour « bistrot Montpellier »" },
  ],
  principes: [
    "Partir du terrain : visites de restaurants et panel d'une cinquantaine de restaurateurs.",
    "Garder le plus simple : une fonction utilisée par 1 % des gens n'a pas sa place.",
    "Tout relier : la fiche Google remplit le site, la carte alimente le site et les commandes.",
    "Un écran se comprend en plein service, un geste par action.",
    "Un seul design system pour tout le produit, du téléphone au grand écran, en clair et en sombre.",
    "Chaque retouche validée en capture à chaque largeur, tests Vitest et contrôles Playwright.",
  ],
};

/** « Les templates, un par un » : la même visite en étapes que Primaps, avec les captures des templates. */
export const VISITE_TEMPLATES = [
  {
    id: "riad",
    numero: "01 · Restaurant marocain",
    titre: "Dar Yasmine, un riad qui s'ouvre au défilement",
    texte:
      "Sable, terre cuite, vert zellige et safran. En descendant, une enfilade d'arches s'ouvre comme une porte de riad, un plateau de mezzés en cuivre tourne, et la carte se range elle aussi sous des arches, avec la commande à emporter.",
    points: ["Arches qui s'ouvrent au défilement", "Plateau de mezzés qui tourne", "Reem Kufi + Figtree"],
    src: "/portfolio/templates/demo/restaurant-7-d.webp",
    tel: "/portfolio/templates/demo/restaurant-7-m.webp",
    alt: "Template Dar Yasmine, version ordinateur",
  },
  {
    id: "didot",
    numero: "02 · Bistrot parisien",
    titre: "Chez Marcel, l'élégance d'une carte imprimée",
    texte:
      "Papier crème, Didone à fort contraste et filets doubles : le site se lit comme une carte de bistrot imprimée. L'ardoise du jour est écrite à la craie et la galerie se compose en mosaïque éditoriale.",
    points: ["Didone à fort contraste", "Ardoise du jour à la craie", "Bodoni Moda + Libre Franklin"],
    src: "/portfolio/templates/demo/restaurant-3-d.webp",
    tel: "/portfolio/templates/demo/restaurant-3-m.webp",
    alt: "Template Chez Marcel, version ordinateur",
  },
  {
    id: "sushi",
    numero: "03 · Sushi bar",
    titre: "Kaizen, la carte mise en scène plat par plat",
    texte:
      "Une DA sombre et précise : des baguettes suivent le défilement, la carte présente chaque pièce comme sur un comptoir, et un tapis d'assiettes défile en bandeau.",
    points: ["Baguettes qui suivent le défilement", "Carte en scène", "Tapis d'assiettes en bandeau"],
    src: "/portfolio/templates/demo/asiatique-0-d.webp",
    tel: "/portfolio/templates/demo/asiatique-0-m.webp",
    alt: "Template Kaizen, version ordinateur",
  },
  {
    id: "charbon",
    numero: "04 · Kebab au feu de bois",
    titre: "Le Charbon, la broche se tranche au défilement",
    texte:
      "Charbon, braise, laiton et pierre. La broche se tranche à mesure qu'on descend, quatre gestes du métier défilent, puis une carte à composer (pain, viande, sauces) mène à la commande à emporter.",
    points: ["Broche tranchée au défilement", "Carte à composer", "Bricolage Grotesque + Manrope"],
    src: "/portfolio/templates/demo/snack-1-d.webp",
    tel: "/portfolio/templates/demo/snack-1-m.webp",
    alt: "Template Le Charbon, version ordinateur",
  },
  {
    id: "diner",
    numero: "05 · Diner américain",
    titre: "Bobby's, un juke-box en guise de carte",
    texte:
      "Vanille, cerise, bleu nuit et chrome. Le hero est une enseigne ovale avec un vinyle qui tourne, et la carte fonctionne comme un juke-box : une touche par plat, ajoutée au panier d'un clic.",
    points: ["Vinyle qui tourne", "Carte juke-box", "Shrikhand + Space Grotesk"],
    src: "/portfolio/templates/demo/snack-4-d.webp",
    tel: "/portfolio/templates/demo/snack-4-m.webp",
    alt: "Template Bobby's, version ordinateur",
  },
  {
    id: "beton",
    numero: "06 · Burgers de rue",
    titre: "Béton Burger, un mur d'affiches",
    texte:
      "Gris béton, encre et orange de chantier. Les plats phares sont collés comme des affiches de rue, le prochain « drop » est annoncé, chaque burger a sa fiche technique et la galerie est un collage.",
    points: ["Mur d'affiches", "Fiche technique par burger", "Big Shoulders + IBM Plex Mono"],
    src: "/portfolio/templates/demo/snack-5-d.webp",
    tel: "/portfolio/templates/demo/snack-5-m.webp",
    alt: "Template Béton Burger, version ordinateur",
  },
  {
    id: "taglio",
    numero: "07 · Pizza à la part",
    titre: "Pizza Pazza, le comptoir al taglio",
    texte:
      "Carrelage métro et néons sur bleu nuit, jaune d'œuf, rouge tomate. La plaque de parts défile à l'horizontale avec ses étiquettes de prix, la galerie prend la forme de tickets.",
    points: ["Plaque de parts qui défile", "Néons et carrelage", "Anton + Space Grotesk"],
    src: "/portfolio/templates/demo/pizzeria-1-d.webp",
    tel: "/portfolio/templates/demo/pizzeria-1-m.webp",
    alt: "Template Pizza Pazza, version ordinateur",
  },
  {
    id: "forno",
    numero: "08 · Pizzeria au feu de bois",
    titre: "Forno Nero, la pizza se compose sous vos yeux",
    texte:
      "Noir fumé, braise et cuivre. Le hero s'ouvre dans une arche de four, et sur la carte, les garnitures viennent se poser sur une base de pizza fixe à chaque plat survolé.",
    points: ["Arche de four", "Garnitures qui se posent", "Gloock + Hanken Grotesk"],
    src: "/portfolio/templates/demo/pizzeria-0-d.webp",
    tel: "/portfolio/templates/demo/pizzeria-0-m.webp",
    alt: "Template Forno Nero, version ordinateur",
  },
  {
    id: "serre",
    numero: "09 · Fleuriste",
    titre: "Lierre & Lys, une serre de nuit",
    texte:
      "La version spectaculaire du fleuriste : vert-noir, sauge et or pâle, de grandes images, une parallaxe douce et des halos de lumière. Les bouquets se commandent à emporter.",
    points: ["Parallaxe et halos", "Grandes images", "Fraunces + Inter"],
    src: "/portfolio/templates/demo/fleuriste-1-d.webp",
    tel: "/portfolio/templates/demo/fleuriste-1-m.webp",
    alt: "Template Lierre & Lys, version ordinateur",
  },
  {
    id: "papier",
    numero: "10 · Décoration intérieure",
    titre: "Ardoise, l'éditorial papier",
    texte:
      "Papier clair, un mot géant et un seul accent rouge brique : la mise en page d'un magazine de décoration, pour un studio qui vend son regard plus que ses produits.",
    points: ["Typographie géante", "Un seul accent de couleur", "Mise en page éditoriale"],
    src: "/portfolio/templates/demo/decoration-0-d.webp",
    tel: "/portfolio/templates/demo/decoration-0-m.webp",
    alt: "Template Ardoise, version ordinateur",
  },
];
