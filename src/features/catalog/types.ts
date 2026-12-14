/* Tipos del contenido del catálogo comercial (/catalogo). */

export interface CatalogLink {
  label: string;
  href: string;
}

/** Ficha impresa que sale de la carpeta del héroe. */
export interface FolderPrint {
  /** Ruta SIN extensión, con variantes AVIF/WebP generadas. */
  image_base: string;
  alt: string;
  kicker: string;
  title: string;
}

export interface CatalogHero {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  lead: string;
  primary: CatalogLink;
  secondary: CatalogLink;
  folder: {
    open_label: string;
    close_label: string;
    title: string;
    lines: readonly [string, string];
    wordmark: string;
    prints: readonly FolderPrint[];
  };
}

export interface ClientLogo {
  name: string;
  src: string;
  width: number;
  height: number;
  /** Clase de ancho óptico (los logos no pesan lo mismo a igual ancho). */
  size: "wide" | "square" | "compact" | "medium";
}

export interface WhyCard {
  art: "ideas" | "conversion" | "quality";
  title: string;
  description: string;
}

export interface Price {
  /** Texto pequeño sobre la cifra: «Desde». */
  prefix: string;
  /** Cifra ya formateada: «300», «1.000». */
  amount: string;
  currency: string;
  note: string;
}

export interface WebPlan {
  name: string;
  summary: string;
  price: Price;
  idea_label: string;
  idea: string;
  includes: readonly string[];
  cta_label: string;
  featured_badge?: string;
}

export interface CustomService {
  name: string;
  description: string;
  price_prefix: string;
  price: string;
  price_note: string;
  href: string;
  /** Precio en USD para los datos estructurados; null = a consultar. */
  min_price_usd: number | null;
}

export interface AutomationCase {
  client: string;
  tag: string;
  title: string;
  description: string;
  flow: readonly string[];
  /** Paso del flujo que hace Kodecol (se resalta). */
  flow_highlight: string;
  image_base: string;
  image_alt: string;
  /** Tamaño 1x de la variante (ver generate_image_variants.mjs). */
  image_size: { width: number; height: number };
  image_position?: string;
  /** Logo sobre la foto; null si la foto ya muestra la marca. */
  logo: { src: string; alt: string; width: number; height: number } | null;
}

export interface ComparisonRow {
  aspect: string;
  kodecol: string;
  generic: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  tags: readonly [string, string];
  /** Texto del botón que avanza al paso siguiente. */
  next_label: string;
}

export interface SupportRate {
  prefix?: string;
  amount: string;
  unit: string;
  label: string;
}

export interface Condition {
  icon: "split" | "guarantee" | "currency" | "ownership";
  value: string;
  label: string;
}
