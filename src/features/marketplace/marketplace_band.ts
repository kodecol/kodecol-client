import type { ClientProject } from "@/core/domain/client_project";
import type { CurvedBandImage } from "@/shared/ui/curved_band";
import type { LiquidGlassItem } from "@/shared/ui/liquid_glass_carousel";
import { select_marketplace_items } from "./project_marketplace";

/* Por debajo de este ancho a 1x, la banda usa la variante @2x: sus tarjetas son grandes. */
const BAND_MIN_WIDTH = 900;

/**
 * Capturas de la banda curva del héroe («Trabajo real · en línea hoy»), sacadas
 * del mismo catálogo que el marketplace: un proyecto nuevo aparece en los dos.
 *
 * Solo pantallas: las automatizaciones no tienen una que mostrar (su foto es una
 * escena, no un sitio). Primera vuelta: una por proyecto, en el orden del catálogo;
 * después, las capturas extra de los proyectos con ficha, para que la banda no repita.
 */
export function build_marketplace_band_images(projects: readonly ClientProject[]): CurvedBandImage[] {
  const by_slug = new Map(projects.map((project) => [project.slug, project]));
  const screens = select_marketplace_items(projects).filter((item) => item.kind !== "automation");
  const images: CurvedBandImage[] = [];

  for (const item of screens) {
    const variant = item.image.width >= BAND_MIN_WIDTH ? "" : "@2x";
    images.push({ src: `${item.image.src_base}${variant}.webp`, alt: item.image.alt });
  }

  for (let round = 1; round < 3; round++) {
    for (const item of screens) {
      const slug = /^\/proyectos\/([^/#?]+)/.exec(item.primary.href)?.[1];
      const shot = slug ? by_slug.get(slug)?.detail.desktop_shots[round] : undefined;
      if (shot) images.push({ src: `${shot.src_base}.webp`, alt: shot.alt });
    }
  }

  return images;
}

/**
 * Tarjetas del carrusel de vidrio líquido del héroe de /proyectos: una por
 * pantalla del catálogo (sin automatizaciones), con su enlace de siempre.
 */
export function build_marketplace_carousel_items(projects: readonly ClientProject[]): LiquidGlassItem[] {
  return select_marketplace_items(projects)
    .filter((item) => item.kind !== "automation")
    .map((item) => ({
      src: `${item.image.src_base}.webp`,
      src_2x: `${item.image.src_base}@2x.webp`,
      title: item.name,
      subtitle: `${item.kind_label} · ${item.sector}`,
      href: item.primary.href,
      external: item.primary.external,
    }));
}
