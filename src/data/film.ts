import type { CharacterId, Status } from "./quotes";

export const SITE_URL = "https://www.laclasseamericaine-leflim.fr";
export const SITE_NAME = "La Classe américaine — Le Grand Détournement";

export const WIKIPEDIA_URL =
  "https://fr.wikipedia.org/wiki/La_Classe_am%C3%A9ricaine";

export const ARCHIVE_DETAILS_URL =
  "https://archive.org/details/LaClasseAmricaine1993";

export const MEDIA_EMBEDS = {
  film: {
    title: "La Classe américaine : Le Grand Détournement (1993, 70 min)",
    embedUrl: "https://archive.org/embed/LaClasseAmricaine1993",
    fallbackUrl: ARCHIVE_DETAILS_URL,
    provider: "Internet Archive",
    note: "L'ancien lien Vimeo (26249810) n'existe plus ; le flim entier reste visionnable directement via Internet Archive.",
  },
  docu: {
    title: "La Classe américaine, le grand détournement : rencontre avec les réalisateurs",
    embedUrl: "https://www.dailymotion.com/embed/video/x8zvay",
    fallbackUrl: "https://www.dailymotion.com/video/x8zvay",
    provider: "Dailymotion (Télérama)",
    note: "Michel Hazanavicius et Dominique Mézerette racontent la fabrication du Grand Détournement.",
  },
  bonus: {
    title: "Derrick contre Superman (Eine grosse Fünf, septembre 1992)",
    embedUrl: "https://www.youtube-nocookie.com/embed/nRg0h7ULr9I",
    fallbackUrl: "https://www.youtube.com/watch?v=n8Lz62t7bKs",
    provider: "YouTube",
    note: "L'ancien lecteur Dailymotion (x14u5j) a été supprimé ; remplacé par la copie en ligne du court métrage (16 min, Dune / Canal+).",
  },
} as const;

export interface Character {
  id: CharacterId;
  name: string;
  actor?: string;
  voice?: string;
  note: string;
  witness: boolean;
  silence: string;
}

export const CHARACTERS: Record<CharacterId, Character> = {
  george: {
    id: "george",
    name: "George Abitbol",
    actor: "John Wayne",
    voice: "Raymond Loyer",
    note: "L'homme le plus classe du monde. Décédé.",
    witness: true,
    silence: "[Silence. Il n'a plus rien à ajouter.]",
  },
  dave: {
    id: "dave",
    name: "Dave",
    actor: "Paul Newman",
    voice: "Patrick Guillemin",
    note: "Journaliste. Ne lâche jamais une piste, même mauvaise.",
    witness: true,
    silence: "[Dave prend des notes.]",
  },
  peter: {
    id: "peter",
    name: "Peter",
    actor: "Dustin Hoffman",
    voice: "Jean-Claude Montalban",
    note: "Journaliste. Note tout, même le reste.",
    witness: true,
    silence: "[Peter ne dit rien.]",
  },
  steven: {
    id: "steven",
    name: "Steven",
    actor: "Robert Redford",
    voice: "Patrick Guillemin",
    note: "Journaliste. Toujours au téléphone.",
    witness: true,
    silence: "[Steven griffonne quelque chose.]",
  },
  jose: {
    id: "jose",
    name: "José",
    actor: "Burt Lancaster",
    voice: "Marc Cassot",
    note: "Ami de George. Coquet. Gastronome.",
    witness: true,
    silence: "[José ajuste sa cravate.]",
  },
  dino: {
    id: "dino",
    name: "Dino",
    actor: "Dean Martin",
    voice: "Joël Martineau",
    note: "Cow-boy. Ami intime de George.",
    witness: true,
    silence: "[Dino ne témoigne pas sans son avocat.]",
  },
  frankie: {
    id: "frankie",
    name: "Frankie",
    actor: "Frank Sinatra",
    voice: "Roger Rudel",
    note: "A connu George. Préfère ne pas en parler.",
    witness: true,
    silence: "[Le témoin préfère ne pas en parler.]",
  },
  patron: {
    id: "patron",
    name: "Le patron du journal",
    actor: "Jason Robards",
    voice: "Marc Cassot",
    note: "Veut savoir.",
    witness: true,
    silence: "[Le patron veut savoir.]",
  },
  welles: {
    id: "welles",
    name: "Orson Welles",
    actor: "lui-même",
    voice: "Marc Cassot",
    note: "N'aime pas les voleurs et les fils de pute.",
    witness: true,
    silence: "[Orson Welles toise l'objectif.]",
  },
  recitant: {
    id: "recitant",
    name: "Le bulletin radio",
    note: "Voix de la radio.",
    witness: false,
    silence: "[Grésillements.]",
  },
  carton: {
    id: "carton",
    name: "L'avertissement",
    voice: "Raymond Loyer",
    note: "Carton d'ouverture.",
    witness: false,
    silence: "[Noir.]",
  },
};

export const WITNESSES = Object.values(CHARACTERS).filter((c) => c.witness);

export interface Credit {
  role: string;
  names: string[];
  status: Status;
}

export const CREDITS: Credit[] = [
  { role: "Un flim de", names: ["Michel Hazanavicius", "Dominique Mézerette"], status: "attested" },
  { role: "Scénario", names: ["Michel Hazanavicius", "Dominique Mézerette"], status: "attested" },
  { role: "Montage", names: ["Jean-Michel Kuess", "Guy Rondi"], status: "attested" },
  { role: "Musique", names: ["Laurent Petitgirard"], status: "attested" },
  { role: "Production", names: ["Ève Vercel", "Robert Nador", "Michel Lecourt"], status: "attested" },
  { role: "Sociétés de production", names: ["Dune", "Canal+"], status: "attested" },
  { role: "Première diffusion", names: ["Canal+, 31 décembre 1993, 20 h 35"], status: "attested" },
  { role: "Rediffusion", names: ["Festival, 2004"], status: "attested" },
  { role: "Projection", names: ["Centre Pompidou, 11 avril 2009"], status: "attested" },
  { role: "Durée", names: ["70 min"], status: "attested" },
];

export interface VoiceCredit {
  name: string;
  roles: string[];
  status: Status;
}

export const VOICES: VoiceCredit[] = [
  { name: "Raymond Loyer", roles: ["George Abitbol", "l'avertissement"], status: "attested" },
  { name: "Jean-Claude Montalban", roles: ["Peter"], status: "attested" },
  { name: "Patrick Guillemin", roles: ["Steven", "Dave"], status: "attested" },
  { name: "Marc Cassot", roles: ["José", "le patron du journal", "Orson Welles", "Jacques", "Yves", "Ernest"], status: "attested" },
  { name: "Joël Martineau", roles: ["Dino"], status: "attested" },
  { name: "Roger Rudel", roles: ["Frankie", "Hugues"], status: "attested" },
  { name: "Christine Delaroche", roles: ["Isabelle"], status: "attested" },
  { name: "Évelyne Grandjean", roles: ["Jacqueline"], status: "attested" },
  { name: "Alain Chabat", roles: ["Gorge profonde"], status: "attested" },
  { name: "Jean-Éric Bielle", roles: ["Julien Lepers"], status: "attested" },
  { name: "Gérard Rouzier", roles: ["l'ami de Dino"], status: "attested" },
];

export const ON_SCREEN_ACTORS = [
  "John Wayne",
  "Paul Newman",
  "Dustin Hoffman",
  "Robert Redford",
  "Burt Lancaster",
  "Dean Martin",
  "Frank Sinatra",
  "Jason Robards",
  "Orson Welles",
];

export interface SourceFilm {
  title: string;
  frenchTitle?: string;
  year: number;
}

export const SOURCE_FILMS: SourceFilm[] = [
  { title: "The Crimson Pirate", year: 1952 },
  { title: "Blood Alley", year: 1955 },
  { title: "Band of Angels", year: 1957 },
  { title: "Rio Bravo", year: 1959 },
  { title: "Bullitt", year: 1968 },
  { title: "Chisum", year: 1970 },
  { title: "The Cheyenne Social Club", year: 1970 },
  { title: "The Candidate", year: 1972 },
  { title: "The Cowboys", year: 1972 },
  { title: "All the President's Men", frenchTitle: "Les Hommes du président", year: 1976 },
  { title: "When Time Ran Out", year: 1980 },
];
