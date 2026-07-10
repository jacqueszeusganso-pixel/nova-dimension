import { Artist, Value, Release, Stat, PressItem, Testimonial } from './types';

export const BRAND = {
  name: 'Nova Dimension',
  slogan: 'Nous ne suivons pas les tendances. Nous créons les icônes de demain.',
  description:
    "Nova Dimension est une agence artistique dédiée à la découverte, au développement et au rayonnement de talents rares capables de marquer durablement la culture.",
  mission:
    "Transformer des talents prometteurs en références incontournables grâce à une direction artistique exigeante, une stratégie de communication innovante et un management d'excellence.",
  vision:
    "Nous imaginons un monde où le talent ne reste jamais dans l'ombre. Notre vision est de bâtir une nouvelle génération d'artistes dont l'influence dépassera les frontières, les tendances et les époques.",
  conceptTitle: 'Nova Faces',
  conceptDescription:
    'Une plateforme où chaque modèle est présenté comme une véritable œuvre artistique.',
  conceptQuote:
    "Nous ne recherchons pas les visages les plus connus. Nous révélons ceux que personne n'a encore appris à regarder.",
  founder: {
    name: 'Guy-Yoland',
    role: 'Fondateur de Nova Dimension',
  },
  address: 'PK10, Libreville — Gabon',
  contact: {
    whatsappCall: '+241 66 57 17 92',
    whatsappCallLink: 'https://wa.me/24166571792',
    whatsappOnly: '+212 697 82 18 00',
    whatsappOnlyLink: 'https://wa.me/212697821800',
    email: 'gyrendirva@gmail.com',
    tiktok: '@nova.dimension87',
    tiktokLink: 'https://www.tiktok.com/@nova.dimension87',
  },
};

export const NOVA_VALUES: Value[] = [
  { id: 'excellence', title: 'Excellence', description: 'Viser les plus hauts standards dans chaque projet.' },
  { id: 'authenticite', title: 'Authenticité', description: "Préserver l'identité unique de chaque artiste." },
  { id: 'innovation', title: 'Innovation', description: 'Créer plutôt que suivre les tendances.' },
  { id: 'discipline', title: 'Discipline', description: "Croire que le talent s'épanouit grâce au travail et à la rigueur." },
  { id: 'creativite', title: 'Créativité', description: "Repousser les limites de l'expression artistique." },
  { id: 'integrite', title: 'Intégrité', description: 'Construire des relations fondées sur la confiance et le respect.' },
  { id: 'impact', title: 'Impact', description: 'Produire des œuvres et des carrières qui laissent une empreinte durable.' },
];

// Chargement automatique des photos : chaque artiste = un dossier dans
// src/assets/roster/<slug>/. Toutes les images déposées y sont récupérées,
// la première (ordre alphabétique) sert de couverture, les autres de galerie.
const rosterFiles = import.meta.glob('./assets/roster/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function galleryFor(slug: string): string[] {
  return Object.keys(rosterFiles)
    .filter((path) => path.includes(`/roster/${slug}/`))
    .sort()
    .map((path) => rosterFiles[path]);
}

// Placeholder sombre affiché tant qu'aucune photo n'a été déposée pour l'artiste.
const PHOTO_PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'><rect width='100%' height='100%' fill='#0e0f12'/><g fill='none' stroke='#3f3f46' stroke-width='2'><rect x='160' y='210' width='80' height='60' rx='6'/><circle cx='200' cy='240' r='15'/></g><text x='50%' y='300' fill='#52525b' font-family='sans-serif' font-size='13' text-anchor='middle'>Photo à venir</text></svg>`
  );

type ArtistMeta = Omit<Artist, 'image' | 'gallery'>;

const ARTIST_META: ArtistMeta[] = [
  {
    id: 'f1rstman',
    slug: 'f1rstman',
    name: 'F1rstman',
    role: 'Artiste · Auteur · Rappeur · Chanteur',
    tag: 'RAPPEUR',
    bio: "Auteur, rappeur et chanteur. Une plume et une voix qui invitent à ressentir avant de comprendre — une nouvelle vibration signée Nova Dimension.",
    quote: '« Goûtez à de nouvelles vibrations et les merveilles viendront à vous. »',
    specialties: ['Écriture', 'Rap', 'Chant', 'Scène'],
  },
  {
    id: 'gu2ci',
    slug: 'gu2ci',
    name: 'Gu2ci',
    role: 'Artiste · Ingé son · Co-fondateur',
    tag: 'INGÉ SON',
    bio: "Artiste, ingénieur du son et co-fondateur de Nova Dimension. Le lien entre la vision artistique et le son qui la porte.",
    quote: '« Le son juste, c\'est celui qui reste. »',
    specialties: ['Ingénierie du son', 'Production', 'Direction artistique'],
  },
  {
    id: 'herwin',
    slug: 'herwin',
    name: 'Herwin',
    role: 'Modèle photo',
    tag: 'MODÈLE',
    bio: "Modèle photo à l'allure travaillée, entre rigueur et présence. Une élégance pensée comme une écriture visuelle.",
    quote: '« Donner vie à une nouvelle dimension d\'élégance artistique. »',
    specialties: ['Mode', 'Éditorial', 'Élégance'],
  },
  {
    id: 'semedo',
    slug: 'semedo',
    name: 'Semedo le Backman',
    role: 'Artiste',
    tag: 'ARTISTE',
    bio: "Artiste au flow polyvalent, capable de passer d'une énergie à l'autre sans jamais perdre son identité.",
    quote: '« Un mélange de talent et de flow polyvalent qui vous transportera dans la nouvelle dimension. »',
    specialties: ['Flow polyvalent', 'Scène', 'Polyvalence'],
  },
  {
    id: 'erica',
    slug: 'erica',
    name: 'Erica',
    role: 'Modèle photo',
    tag: 'MODÈLE',
    bio: "Modèle photo au regard magnétique. Une présence qui transforme un simple instant en image que l'on n'oublie pas.",
    quote: '« Certains regards ne demandent qu\'une seule chance pour devenir inoubliables. »',
    specialties: ['Portrait', 'Beauté', 'Éditorial'],
  },
  {
    id: 'malou',
    slug: 'malou',
    name: 'Malou',
    role: 'Modèle photo',
    tag: 'MODÈLE',
    bio: "Modèle à la présence solaire, entre force tranquille et élégance naturelle. Une image qui capte la lumière et la rend inoubliable.",
    quote: '« La beauté vraie n\'a pas besoin d\'en faire trop. »',
    specialties: ['Mode', 'Éditorial', 'Beauté'],
  },
];

export const artistRoster: Artist[] = ARTIST_META.map((meta) => {
  const gallery = galleryFor(meta.slug);
  return {
    ...meta,
    gallery,
    image: gallery[0] ?? PHOTO_PLACEHOLDER,
  };
});

/*
 * SORTIES — prêt à recevoir les sons.
 * Pour ajouter une sortie, décommenter/dupliquer le modèle ci-dessous :
 *
 * {
 *   id: 'goutez',
 *   title: 'Goûtez',
 *   artist: 'F1rstman',
 *   type: 'Single',
 *   year: '2026',
 *   cover: '/images/releases/goutez.webp', // pochette à déposer dans public/images/releases/
 *   links: {
 *     spotify: 'https://open.spotify.com/...',
 *     youtube: 'https://youtu.be/...',
 *     audiomack: 'https://audiomack.com/...',
 *     apple: 'https://music.apple.com/...',
 *   },
 * },
 */
export const releases: Release[] = [];

/*
 * CHIFFRES — bande de statistiques. Modèle :
 * { id: 'artistes', value: '05', label: 'Artistes' },
 * { id: 'depuis', value: '2026', label: 'Depuis' },
 */
export const stats: Stat[] = [];

/*
 * PRESSE — mentions médias. Modèle :
 * { id: 'p1', outlet: 'Nom du média', title: "Titre de l'article", date: 'Juin 2026', url: 'https://…' },
 */
export const pressItems: PressItem[] = [];

/*
 * TÉMOIGNAGES — avis d'artistes / partenaires. Modèle :
 * { id: 't1', quote: "Le texte du témoignage…", author: 'Prénom Nom', role: 'Artiste' },
 */
export const testimonials: Testimonial[] = [];
