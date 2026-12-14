/** Tipos de solución del marketplace de proyectos; cada uno es un filtro. */
export type PortfolioKind = "site" | "automation" | "product" | "demo";

/** «live»: funcionando para el cliente. «concept»: demo, propuesta o en construcción. */
export type PortfolioStatusTone = "live" | "concept";

export interface PortfolioImage {
  /** Ruta SIN extensión; las variantes AVIF/WebP salen de `pnpm images:variants`. */
  src_base: string;
  fallback_extension: "jpg" | "png";
  width: number;
  height: number;
  alt: string;
  /** object-position cuando el recorte 16:10 debe centrarse en otro punto. */
  position?: string;
}

export interface PortfolioLink {
  label: string;
  href: string;
  /** Sale del sitio: abre en otra pestaña. */
  external?: boolean;
}

export interface PortfolioItem {
  id: string;
  kind: PortfolioKind;
  /** Etiqueta visible del tipo: «Tienda premium», «Automatización»… */
  kind_label: string;
  status: string;
  status_tone: PortfolioStatusTone;
  name: string;
  sector: string;
  line: string;
  chips: readonly string[];
  image: PortfolioImage;
  /** Logo del cliente sobre la foto (las automatizaciones no tienen página que mostrar). */
  logo?: { src: string; width: number; height: number };
  /** Enlace principal de la tarjeta. */
  primary: PortfolioLink;
  /** Enlace secundario (el sitio en vivo) o, sin href, un dato corto. */
  secondary?: { label: string; href?: string };
}

export interface PortfolioFilter {
  id: "all" | PortfolioKind;
  label: string;
}

export interface ProjectsContent {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  description: string;
  stat_projects_label: string;
  stat_kinds_label: string;
  filters_label: string;
  filters: readonly PortfolioFilter[];
  search_label: string;
  search_placeholder: string;
  /** Plantillas con {n}: anunciadas a lectores de pantalla al filtrar. */
  results_one: string;
  results_many: string;
  empty_title: string;
  empty_body: string;
  empty_reset: string;
  cta_lead: string;
  cta_accent: string;
  cta_body: string;
  cta_primary: string;
  cta_secondary: PortfolioLink;
}
