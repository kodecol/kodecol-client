import { build_whatsapp_url } from "@/shared/lib/build_whatsapp_url";
import { SITE_CONFIG } from "@/shared/config/site_config";
import type { MarketplaceContent, MarketplaceHeader, MarketplaceItem } from "./types";

/*
  Fuente única del marketplace de proyectos (aprobado en el canvas el 14 dic. 2026):
  lo usan la landing (#proyectos) y /proyectos a través de ProjectMarketplace. Un
  proyecto nuevo se agrega SOLO aquí. Las fichas de Neon Night, The Brothers Inc y
  Ducks Machine viven en content/projects/; aquí solo está la tarjeta que lleva a ellas.

  Demos: solo las publicadas en demos.kodecol.co (ver PROYECTOS.md). Se enlaza la ruta
  demos.kodecol.co/<slug>/ y no el subdominio corto, que depende de AutoSSL.
*/

const DEMOS_BASE = "https://demos.kodecol.co";

export const MARKETPLACE_CONTENT = {
  header: {
    eyebrow: "Proyectos",
    title_lead: "Lo que ya construimos,",
    title_accent: "funcionando hoy.",
    description:
      "Tiendas, sitios de marca, automatizaciones y demos hechas para negocios reales. Filtra por lo que necesitas y mira cómo se siente.",
  },
  stat_projects_label: "proyectos",
  stat_kinds_label: "tipos de solución",
  filters_label: "Filtrar proyectos por tipo",
  filters: [
    { id: "all", label: "Todos" },
    { id: "site", label: "Sitios y tiendas" },
    { id: "automation", label: "Automatizaciones" },
    { id: "product", label: "Producto propio" },
    { id: "demo", label: "Demos y conceptos" },
  ],
  search_label: "Buscar proyectos",
  search_placeholder: "Buscar por sector o tecnología",
  results_one: "1 proyecto",
  results_many: "{n} proyectos",
  empty_title: "Todavía no tenemos uno así.",
  empty_body: "Puede ser el tuyo: cuéntanos la idea y te decimos cómo la construiríamos.",
  empty_reset: "Ver todos",
  cta_lead: "¿Quieres el tuyo aquí?",
  cta_accent: "Empecemos por la idea.",
  cta_body: "Diagnóstico de 30 minutos, sin costo. Si no necesitas software, te lo decimos.",
  cta_primary: "Agendar diagnóstico",
  cta_secondary: { label: "Ver el catálogo", href: "/catalogo" },
} as const satisfies MarketplaceContent;

/** Encabezado de /proyectos: el héroe ya dice «Hecho aquí», aquí se invita a filtrar. */
export const MARKETPLACE_INDEX_HEADER = {
  eyebrow: "Todos los proyectos",
  title_lead: "Busca el tuyo",
  title_accent: "por tipo o por sector.",
  description:
    "Sitios y tiendas en vivo, automatizaciones que ya operan, nuestro propio producto y las demos que preparamos para cada propuesta.",
} as const satisfies MarketplaceHeader;

export const MARKETPLACE_WHATSAPP_URL = build_whatsapp_url(
  SITE_CONFIG.whatsapp_number,
  "Hola Kodecol, vi sus proyectos y quiero agendar mi diagnóstico gratis.",
);

const shot = (slug: string, name: string) => ({
  src_base: `/images/projects/${slug}/desktop_hero`,
  fallback_extension: "jpg" as const,
  width: 1000,
  height: 625,
  alt: `Captura del sitio de ${name}`,
});

const demo_shot = (file: string, name: string) => ({
  src_base: `/images/portfolio/${file}`,
  fallback_extension: "jpg" as const,
  width: 1000,
  height: 625,
  alt: `Captura de la demo de ${name}`,
});

export const MARKETPLACE_ITEMS = [
  {
    id: "neon-night",
    kind: "site",
    kind_label: "Tienda premium",
    status: "En vivo",
    status_tone: "live",
    name: "Neon Night",
    sector: "E-commerce de lujo · Bogotá",
    line: "Relojería de lujo a un clic: catálogo, pagos con Bold y pedidos por WhatsApp.",
    chips: ["Next.js", "Bold", "SEO técnico"],
    image: shot("neon-night", "Neon Night"),
    primary: { label: "Ver caso", href: "/proyectos/neon-night" },
    secondary: { label: "neonightonline.com", href: "https://neonightonline.com" },
  },
  {
    id: "the-brothers-inc",
    kind: "site",
    kind_label: "Sitio de marca",
    status: "En vivo",
    status_tone: "live",
    name: "The Brothers Inc",
    sector: "Estudio y sello · Bogotá",
    line: "Tienda, reservas de estudio y atención con Axi Connect en WhatsApp.",
    chips: ["Tienda", "Reservas", "Axi"],
    image: shot("the-brothers-inc", "The Brothers Inc"),
    primary: { label: "Ver caso", href: "/proyectos/the-brothers-inc" },
    secondary: { label: "thebrothersinc.co", href: "https://thebrothersinc.co" },
  },
  {
    id: "terpel",
    kind: "automation",
    kind_label: "Automatización",
    status: "En operación",
    status_tone: "live",
    name: "Terpel",
    sector: "Combustibles · Colombia",
    line: "Cada guía de transporte llega por correo en PDF; un robot en Python la lee y llena el control en Excel.",
    chips: ["Python", "Lectura de PDF", "Excel"],
    image: {
      src_base: "/images/catalog/case_terpel",
      fallback_extension: "jpg",
      width: 600,
      height: 338,
      alt: "Estación de servicio Terpel",
    },
    logo: { src: "/images/catalog/logos/terpel.png", width: 264, height: 76 },
    primary: { label: "Ver caso", href: "/catalogo#automatizacion" },
    secondary: { label: "Sin digitar a mano" },
  },
  {
    id: "axi-connect",
    kind: "product",
    kind_label: "Producto propio",
    status: "En producción",
    status_tone: "live",
    name: "Axi Connect",
    sector: "SaaS · Colombia",
    line: "Vende por WhatsApp con agentes de IA que no inventan datos.",
    chips: ["IA", "WhatsApp", "SaaS"],
    image: {
      src_base: "/images/products/axi-connect/captures/inbox",
      fallback_extension: "jpg",
      width: 900,
      height: 563,
      alt: "Bandeja de conversaciones de Axi Connect",
    },
    primary: { label: "Conocer Axi", href: "/marcas/axi-connect" },
    secondary: { label: "axi-connect.co", href: "https://axi-connect.co" },
  },
  {
    id: "ducks-machine",
    kind: "demo",
    kind_label: "Landing 3D",
    status: "En construcción",
    status_tone: "concept",
    name: "Ducks Machine",
    sector: "Rotulación · California",
    line: "Una van en 3D que gira con el scroll y hace que el taller venda.",
    chips: ["3D en tiempo real", "EN / ES"],
    image: shot("ducks-machine", "Ducks Machine"),
    primary: { label: "Ver caso", href: "/proyectos/ducks-machine" },
    secondary: { label: "Abrir demo", href: `${DEMOS_BASE}/ducks-machine/` },
  },
  {
    id: "enblanco",
    kind: "site",
    kind_label: "Sitio de marca",
    status: "En vivo",
    status_tone: "live",
    name: "enblanco",
    sector: "Constructora · Caldas",
    line: "Lotes Tribunas: catálogo de lotes campestres y finca raíz.",
    chips: ["Next.js", "Catálogo"],
    image: { ...demo_shot("enblanco_web", "enblanco"), alt: "Captura del sitio de enblanco" },
    primary: { label: "Visitar sitio", href: "https://enblanco.co/", external: true },
    secondary: { label: "enblanco.co" },
  },
  {
    id: "fedegolf",
    kind: "automation",
    kind_label: "Automatización",
    status: "En operación",
    status_tone: "live",
    name: "Fedegolf",
    sector: "Federación deportiva · Colombia",
    line: "Inscripciones a torneos con datos desde Salesforce y pago en línea, y fórmulas de calificación ajustadas en el CRM.",
    chips: ["Salesforce", "Formularios", "Pagos"],
    image: {
      src_base: "/images/catalog/case_fedegolf",
      fallback_extension: "jpg",
      width: 600,
      height: 296,
      alt: "Pelota de golf con el logo de la Federación Colombiana de Golf",
      position: "60% 50%",
    },
    primary: { label: "Ver caso", href: "/catalogo#automatizacion" },
    secondary: { label: "Conectado al CRM" },
  },
  {
    id: "transur",
    kind: "demo",
    kind_label: "Demo",
    status: "Propuesta",
    status_tone: "concept",
    name: "Transur",
    sector: "Transporte · Cali",
    line: "Rutas del suroccidente con una escena 3D que avanza con el scroll.",
    chips: ["3D", "Rutas"],
    image: demo_shot("transur_bus", "Transur"),
    primary: { label: "Abrir demo", href: `${DEMOS_BASE}/transur/`, external: true },
    secondary: { label: "demos.kodecol.co" },
  },
  {
    id: "exiles-dreams",
    kind: "demo",
    kind_label: "Demo",
    status: "Propuesta",
    status_tone: "concept",
    name: "Exile’s Dreams",
    sector: "Estudio y sello · Cali",
    line: "Sitio interactivo y panel de producción musical.",
    chips: ["Next.js", "Panel"],
    image: demo_shot("exiles_dreams_web", "Exile’s Dreams"),
    primary: { label: "Abrir demo", href: `${DEMOS_BASE}/exiles-dreams/`, external: true },
    secondary: { label: "demos.kodecol.co" },
  },
  {
    id: "luva23",
    kind: "demo",
    kind_label: "Demo",
    status: "Propuesta",
    status_tone: "concept",
    name: "Luva23",
    sector: "Artista urbano",
    line: "Página de artista con identidad propia y música en vivo.",
    chips: ["Spotify", "Booking"],
    image: demo_shot("luva23_web", "Luva23"),
    primary: { label: "Abrir demo", href: `${DEMOS_BASE}/luva23/`, external: true },
    secondary: { label: "demos.kodecol.co" },
  },
  {
    id: "jmauro-fotografia",
    kind: "demo",
    kind_label: "Demo",
    status: "Propuesta",
    status_tone: "concept",
    name: "J Mauro Fotografía",
    sector: "Fotografía",
    line: "Portafolio editorial donde cada foto cuenta una historia.",
    chips: ["Portafolio", "Editorial"],
    image: demo_shot("jmauro_web", "J Mauro Fotografía"),
    primary: { label: "Abrir demo", href: `${DEMOS_BASE}/jmauro-fotografia/`, external: true },
    secondary: { label: "demos.kodecol.co" },
  },
  {
    id: "dalton",
    kind: "demo",
    kind_label: "Demo",
    status: "Aprobada",
    status_tone: "concept",
    name: "Dalton Jaramillo",
    sector: "Tatuador · San José, CA",
    line: "Landing de tatuador black & grey con agenda por WhatsApp.",
    chips: ["Landing", "EN"],
    image: demo_shot("dalton_web", "Dalton Jaramillo"),
    primary: { label: "Abrir demo", href: `${DEMOS_BASE}/dalton/`, external: true },
    secondary: { label: "demos.kodecol.co" },
  },
] as const satisfies readonly MarketplaceItem[];
