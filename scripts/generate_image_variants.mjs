/**
 * Genera variantes AVIF y WebP (1x y 2x) de las imágenes de contenido pesadas.
 *
 * Uso: pnpm images:variants
 *
 * Por qué existe: next.config.ts tiene `images: { unoptimized: true }`, obligado
 * por `output: "export"`. En ese modo next/image NO genera srcset ni convierte
 * formatos: sirve el archivo original tal cual, a resolución nativa. La foto del
 * portafolio son 1024×1536 y 1,9 MB pintados a 340×400 — es el LCP de la página.
 *
 * Aquí se precalculan las variantes en build de assets y shared/ui/static_picture
 * las cablea en un <picture>. Es el equivalente estático del optimizador de Next.
 *
 * Determinista: mismo input → mismo output. Los archivos generados se commitean.
 */
import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
import { root, write_png } from "./lib/image_helpers.mjs";

/*
  Cada entrada declara el ancho al que se PINTA la imagen (1x). El 2x se calcula
  solo. Si cambias el tamaño de presentación en el componente, actualízalo aquí:
  generar más píxeles de los que se ven es exactamente el problema que esto
  resuelve.
*/
const FIXED_SOURCES = [
  { path: "public/images/logo/isotipo-3d-trim.png", width: 382 },
  { path: "public/images/products/axi-connect/isotype.png", width: 400 },
  { path: "public/images/products/axi-connect/wordmark.png", width: 660 },
  /* Miembros de la crew sin ficha propia: no tienen JSON en content/developers/,
     así que read_profile_photos() no los ve y hay que listarlos aquí. */
  { path: "public/images/team/juan_carlos_lopez_v2.png", width: 460 },
  /* Fotos de los casos de automatización del /catalogo (Terpel y Fedegolf). */
  { path: "public/images/catalog/case_terpel.jpg", width: 600 },
  { path: "public/images/catalog/case_fedegolf.jpg", width: 600 },
  /* Capturas reales (3200×2000) de los sitios y demos del marketplace de proyectos:
     tarjetas, franja «Trabajo real» y carrusel del hero de /proyectos. */
  ...["enblanco_web", "transur_bus", "exiles_dreams_web", "luva23_web", "jmauro_web", "dalton_web"].map((name) => ({
    path: `public/images/portfolio/${name}.jpg`,
    width: 1000,
  })),
  /* Escenas de la pradera (renders 3D propios, en capas: fondo + objeto con alfa).
     Fondo y recorte deben tener el MISMO ancho de variante para que calcen. */
  { path: "public/images/scenes/hero_desktop.jpg", width: 1600 },
  { path: "public/images/scenes/hero_desktop_fg.png", width: 1600 },
  { path: "public/images/scenes/hero_mobile.jpg", width: 720 },
  { path: "public/images/scenes/hero_mobile_fg.png", width: 720 },
  { path: "public/images/scenes/sky_desktop.jpg", width: 1600 },
  { path: "public/images/scenes/cta_desktop.jpg", width: 1600 },
  { path: "public/images/scenes/axi_phone.jpg", width: 1440 },
  { path: "public/images/scenes/axi_phone_fg.png", width: 1440 },
  /* El computador retro recortado (alfa) de las escenas de la Biblioteca. */
  { path: "public/images/scenes/crt_frontal.png", width: 560 },
  /* Captura real de Axi (negocio y datos de ejemplo) en la página de la marca. */
  { path: "public/images/products/axi-connect/captures/inbox.jpg", width: 900 },
];

/*
  Proyectos de clientes: escena (fondo + recorte), capturas de escritorio y la de
  celular salen de content/projects/*.json. Añadir un proyecto no toca este script.
*/
async function read_project_images() {
  const dir = resolve(root, "content/projects");
  const files = (await readdir(dir)).filter((name) => name.endsWith(".json")).sort();
  const images = [];
  for (const file of files) {
    const project = JSON.parse(await readFile(resolve(dir, file), "utf8"));
    const to_path = (image) => `public${image.src_base}.${image.fallback_extension}`;
    images.push({ path: to_path(project.scene.background), width: 1440 });
    images.push({ path: to_path(project.scene.foreground), width: 1440 });
    for (const shot of project.detail.desktop_shots) images.push({ path: to_path(shot), width: 1000 });
    images.push({ path: to_path(project.detail.mobile_shot), width: 300 });
  }
  return images;
}

/*
  Las fotos del equipo NO se listan a mano: se leen de los JSON de contenido.
  StaticPicture asume que existen las variantes, y si faltasen el navegador no
  cae al PNG — se quedaría con la imagen rota. Derivarlas del contenido mantiene
  la promesa de "añadir un desarrollador = un JSON + su foto" (README), siempre
  que se corra `pnpm assets` después.
*/
async function read_profile_photos() {
  const dir = resolve(root, "content/developers");
  const files = (await readdir(dir)).filter((name) => name.endsWith(".json")).sort();
  const photos = [];
  for (const file of files) {
    const profile = JSON.parse(await readFile(resolve(dir, file), "utf8"));
    if (!profile.photo_src) continue;
    /* 460 px es el ancho mayor al que se pinta (tarjeta del equipo en la landing). */
    photos.push({ path: `public${profile.photo_src}`, width: 460 });
  }
  return photos;
}

const QUALITY = { avif: 55, webp: 78 };

async function main() {
  console.log("Generando variantes de imagen…");

  const sources = [
    ...FIXED_SOURCES,
    ...(await read_profile_photos()),
    ...(await read_project_images()),
  ];

  for (const source of sources) {
    const absolute = resolve(root, source.path);
    const base = absolute.replace(/\.(png|jpe?g)$/i, "");
    const { width: natural } = await sharp(absolute).metadata();

    for (const [suffix, factor] of [
      ["", 1],
      ["@2x", 2],
    ]) {
      const target = Math.min(source.width * factor, natural);
      const resized = sharp(absolute).resize({ width: target, withoutEnlargement: true });

      await write_png(
        `${base}${suffix}.avif`,
        await resized.clone().avif({ quality: QUALITY.avif }).toBuffer(),
      );
      await write_png(
        `${base}${suffix}.webp`,
        await resized.clone().webp({ quality: QUALITY.webp }).toBuffer(),
      );
    }
  }

  console.log("Listo.");
}

main().catch((error) => {
  console.error("Falló la generación de variantes:", error);
  process.exit(1);
});
