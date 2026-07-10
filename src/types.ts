export interface Artist {
  id: string;
  slug: string;
  name: string;
  role: string;
  tag: string;
  image: string;        // couverture (1re photo de la galerie)
  gallery: string[];    // toutes les photos de l'artiste
  bio: string;
  quote: string;
  specialties: string[];
}

export interface Value {
  id: string;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  value: string; // ex. "05", "2026", "∞"
  label: string; // ex. "Artistes", "Depuis", "Ambition"
}

export interface PressItem {
  id: string;
  outlet: string; // nom du média
  title: string; // titre de l'article / de la mention
  date?: string;
  url?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role?: string; // ex. "Artiste", "Partenaire"
}

export interface Release {
  id: string;
  title: string;
  artist: string;
  type?: string; // Single, EP, Album, Clip…
  year?: string;
  cover?: string; // chemin de la pochette (ex. /images/releases/xxx.webp)
  links?: {
    spotify?: string;
    youtube?: string;
    audiomack?: string;
    soundcloud?: string;
    apple?: string;
    deezer?: string;
  };
}
