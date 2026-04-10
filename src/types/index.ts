export type Language = 'en' | 'pt';
export type Theme = 'dark' | 'light';

export interface Video {
  id: string;
  titleEn: string;
  titlePt: string;
  categoryEn: string;
  categoryPt: string;
  thumbnail: string; // URL or local path
  gifUrl?: string;   // Optional GIF preview
  videoUrl: string;  // Link to drive/vimeo/etc
  year: number;
  client?: string;
  descriptionEn?: string;
  descriptionPt?: string;
  featured?: boolean;
}

export interface TranslationStrings {
  nav: {
    work: string;
    about: string;
    contact: string;
  };
  hero: {
    role: string;
    tagline: string;
    cta: string;
  };
  work: {
    title: string;
    watchVideo: string;
    filters: {
      all: string;
      tv: string;
      social: string;
      institutional: string;
      trailer: string;
    };
  };
  about: {
    title: string;
    bio: string[];
    skills: string;
    education: string;
    languages: string;
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    portfolio: string;
  };
  footer: {
    rights: string;
  };
}
