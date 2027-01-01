export type Status = "attested" | "uncertain";

export type CharacterId =
  | "george"
  | "dave"
  | "peter"
  | "steven"
  | "jose"
  | "dino"
  | "frankie"
  | "patron"
  | "welles"
  | "recitant"
  | "carton";

export interface Quote {
  slug: string;
  n: number;
  text: string;
  speaker: CharacterId | null;
  to?: string;
  scene: string;
  textStatus: Status;
  speakerStatus: Status;
  filmChecked: boolean;
  source: string;
}

/**
 * Attested quotes from the 1993 film (cross-checked against fan subtitles,
 * cyclim.se annotated script, V1 and French Wikipedia). Enforced by scripts/check-quotes.mjs.
 */
export const QUOTES: Quote[] = [
  {
    slug: "monde-de-merde",
    n: 1,
    text: "Ah, monde de merde\u202f!",
    speaker: "george",
    scene: "Ses derniers mots, au large de Pom Pom Galli.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; V1 (2011) ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "attention-cyclimse",
    n: 2,
    text: "Attention\u202f! ce flim n'est pas un flim sur le cyclimse. Merci de votre compréhension.",
    speaker: "carton",
    scene: "L'avertissement d'ouverture, lu en voix off.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "V1 (2011) ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "l-homme-le-plus-classe-du-monde",
    n: 3,
    text: "…l'homme le plus classe du monde depuis plus de 15 ans.",
    speaker: "recitant",
    scene: "Le bulletin radio que Dave écoute en voiture.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "le-train-de-tes-injures",
    n: 4,
    text: "Le train de tes injures roule sur le rail de mon indifférence.",
    speaker: "george",
    scene: "Une altercation.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; V1 (2011) ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "plutot-que-d-etre-sourd",
    n: 5,
    text: "Je préfère partir plutôt que d'entendre ça plutôt que d'être sourd.",
    speaker: "george",
    scene: "Une sortie.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; V1 (2011) ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "la-coquetterie-et-la-classe",
    n: 6,
    text: "Tu fais un amalgame entre la coquetterie et la classe.",
    speaker: "george",
    to: "José",
    scene: "À José.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Script cyclim.se ; Wikipédia",
  },
  {
    slug: "trop-bien-sape",
    n: 7,
    text: "…L'homme trop bien sapé, Abitbol\u202f!",
    speaker: "jose",
    to: "George",
    scene: "Il accueille George.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "les-menageres",
    n: 8,
    text: "Tu baises les ménagères\u202f? c'est bien, tu dois avoir le cul qui brille\u202f!",
    speaker: "george",
    to: "José",
    scene: "À José.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "V1 (2011) ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "les-bonbons",
    n: 9,
    text: "J'ai les bonbons qui collent au papier.",
    speaker: "george",
    scene: "Une confidence.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; V1 (2011) ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "les-ravioles",
    n: 10,
    text: "Mêle-toi de tes affaires. La patronne, Mme Felipe, se coupe les nichons pour en faire des ravioles.",
    speaker: "george",
    scene: "Au restaurant.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "ton-bifteck",
    n: 11,
    text: "…tes excuses tu peux te les coller au cul, tout comme ton bifteck…",
    speaker: "george",
    scene: "Des excuses refusées.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "la-puissance-intellectuelle",
    n: 12,
    text: "C'est ça, la puissance intellectuelle. Bac + 2, les enfants.",
    speaker: "george",
    scene: "Un constat.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "dans-deux-secondes",
    n: 13,
    text: "Ce que je vois, c'est que je vais te botter le cul dans deux secondes.",
    speaker: "george",
    scene: "Une mise en garde.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "a-qui-tu-parles",
    n: 14,
    text: "Eh, tu sais à qui tu parles, là\u202f?",
    speaker: "george",
    scene: "Une question d'usage.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; V1 (2011) ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "les-anglais-ont-debarque",
    n: 15,
    text: "Les Anglais ont débarqué. On va être obligés de passer par derrière…",
    speaker: "george",
    scene: "Un plan d'évasion.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "l-effet-special-de-la-sonnette",
    n: 16,
    text: "L'effet spéciau de la sonnette\u202f: dring dring\u202f!",
    speaker: "peter",
    scene: "À la porte.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "c-est-francais",
    n: 18,
    text: "Pas mal, non\u202f? C'est français.",
    speaker: "welles",
    scene: "Juste après «\u202fC'est moi, Orson Welles.\u202f»",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; script cyclim.se ; Wikipédia",
  },
  {
    slug: "les-voleurs",
    n: 19,
    text: "Les voleurs et les fils de pute.",
    speaker: "welles",
    scene: "Sur ce qu'il n'aime pas.",
    textStatus: "attested",
    speakerStatus: "attested",
    filmChecked: false,
    source: "Sous-titres fans ; V1 (2011) ; script cyclim.se ; Wikipédia",
  },
];

export function quoteBySlug(slug: string): Quote | undefined {
  return QUOTES.find((q) => q.slug === slug);
}

export function attributedSpeaker(q: Quote): CharacterId | null {
  return q.speaker && q.speakerStatus === "attested" ? q.speaker : null;
}
