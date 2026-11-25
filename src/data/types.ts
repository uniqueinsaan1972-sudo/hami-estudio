/** Optimised image. Run `npm run images` to generate `-480/-960/-1600` AVIF/WebP variants next to the JPG. */
export interface ImageAsset {
  /** Path of the fallback JPG, e.g. "/images/projects/villa-final.jpg" */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  /** true = illustrative demonstration project, not real client work */
  demo?: boolean;
  name: string;
  location: string;
  category: string;
  area?: string;
  description: string;
  concept?: string;
  cover?: ImageAsset;
  before?: ImageAsset[];
  /** 3D visualisations — always labelled as renders in the UI */
  renders?: ImageAsset[];
  /** Photography of the completed, built project */
  final?: ImageAsset[];
  /** Service slugs this project belongs to */
  services?: string[];
}

export interface Service {
  slug: string;
  title: string;
  category?: string;
  short: string;
  intro: string;
  approach: { title: string; text: string }[];
  image?: ImageAsset;
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  detail?: string;
}
