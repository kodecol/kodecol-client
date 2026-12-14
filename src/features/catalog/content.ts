import { SITE_CONFIG } from "@/shared/config/site_config";
import { build_whatsapp_url } from "@/shared/lib/build_whatsapp_url";
import type {
  AutomationCase,
  CatalogHero,
  ClientLogo,
  ComparisonRow,
  Condition,
  CustomService,
  ProcessStep,
  SupportRate,
  WebPlan,
  WhyCard,
} from "./types";

/*
  Copy del catálogo comercial (/catalogo), aprobado por Cristian en el canvas
  el 14 dic. 2026. Los precios son los suyos (USD, «desde», antes de impuestos)
  y valen hasta el 31 dic. 2027: si cambian, se cambian aquí, en el PDF de
  public/docs y en docs/business/KNOWLEDGE_BASE.md.
*/

/** Mensaje precargado: quien escribe desde el catálogo ya vio los precios. */
export const CATALOG_WHATSAPP_URL = build_whatsapp_url(
  SITE_CONFIG.whatsapp_number,
  "Hola Kodecol, vi el catálogo y quiero agendar mi diagnóstico gratis.",
);

/** WhatsApp con el plan ya nombrado: la conversación arranca cotizando. */
export function build_plan_whatsapp_url(plan_name: string): string {
  return build_whatsapp_url(
    SITE_CONFIG.whatsapp_number,
    `Hola Kodecol, vi el catálogo y quiero cotizar: ${plan_name}.`,
  );
}

export const CATALOG_PDF = {
  href: "/docs/kodecol-catalogo-comercial-2027.pdf",
  label: "Descargar el PDF",
} as const;

export const CATALOG_VALID_UNTIL = "2027-12-31";

export const CATALOG_SEO = {
  title: "Catálogo y precios de páginas web y software",
  description:
    "Páginas web premium desde 300 USD, automatización de procesos desde 300 USD, IA a la medida y apps. Precios claros, diagnóstico gratis y 3 meses de garantía.",
  og_alt: "Catálogo 2027 de Kodecol: páginas web premium desde 300 USD",
  keywords: [
    "precio página web Colombia",
    "cuánto cuesta una página web",
    "landing page precio",
    "tienda en línea precio",
    "automatización de procesos precio",
    "fábrica de software Colombia",
    "desarrollo web Bogotá",
  ],
} as const;

export const CATALOG_HERO = {
  eyebrow: "Catálogo 2027 · Kodecol",
  title_lead: "No hacemos páginas.",
  title_accent: "Hacemos que te recuerden.",
  lead: "Cada proyecto parte de una idea propia —una escena, una interacción, un recorrido— pensada para que la gente entre, se quede y te escriba. Aquí está lo que hacemos y desde cuánto invertir.",
  primary: { label: "Agenda tu diagnóstico gratis", href: "#hablemos" },
  secondary: { label: "Ver precios", href: "#paginas-web" },
  folder: {
    open_label: "Abrir la carpeta del catálogo",
    close_label: "Cerrar la carpeta del catálogo",
    title: "Catálogo",
    lines: ["Ideas que convierten", "Bogotá · 2027"],
    wordmark: "Kodecol",
    prints: [
      {
        image_base: "/images/projects/neon-night/desktop_hero",
        alt: "Tienda en línea de Neon Night",
        kicker: "01 · Tienda premium",
        title: "Neon Night",
      },
      {
        image_base: "/images/projects/the-brothers-inc/desktop_hero",
        alt: "Sitio de The Brothers Inc",
        kicker: "02 · Sitio de marca",
        title: "The Brothers Inc",
      },
      {
        image_base: "/images/projects/ducks-machine/desktop_hero",
        alt: "Escena 3D de Ducks Machine",
        kicker: "03 · Landing 3D",
        title: "Ducks Machine",
      },
      {
        image_base: "/images/products/axi-connect/captures/inbox",
        alt: "Bandeja de conversaciones de Axi Connect",
        kicker: "04 · Producto propio",
        title: "Axi Connect",
      },
    ],
  },
} as const satisfies CatalogHero;

export const CATALOG_CLIENTS = {
  heading: "Empresas que ya construyen con Kodecol",
  logos: [
    { name: "Perplex Group", src: "/images/catalog/logos/perplex.png", width: 900, height: 76, size: "wide" },
    { name: "Quántica", src: "/images/catalog/logos/quantica.png", width: 196, height: 207, size: "square" },
    {
      name: "Federación Colombiana de Golf",
      src: "/images/catalog/logos/fedegolf.png",
      width: 227,
      height: 227,
      size: "square",
    },
    { name: "Terpel", src: "/images/catalog/logos/terpel.png", width: 264, height: 76, size: "compact" },
    { name: "Acertemos", src: "/images/catalog/logos/acertemos.png", width: 543, height: 101, size: "medium" },
  ],
} as const satisfies { heading: string; logos: readonly ClientLogo[] };

export const CATALOG_WHY = {
  eyebrow: "Por qué Kodecol",
  title_lead: "Lo genérico se olvida",
  title_accent: "en tres segundos.",
  cards: [
    { art: "ideas", title: "Ideas, no plantillas", description: "Un concepto propio para cada marca." },
    {
      art: "conversion",
      title: "Dinámicas que convierten",
      description: "Cada interacción lleva a WhatsApp, a una reserva o a una compra.",
    },
    { art: "quality", title: "Calidad que se siente", description: "Rápida, primero en el celular y con SEO." },
  ],
} as const satisfies { eyebrow: string; title_lead: string; title_accent: string; cards: readonly WhyCard[] };

export const CATALOG_PLANS = {
  eyebrow: "Páginas web premium",
  title_lead: "Tres formas de empezar.",
  title_accent: "Ninguna genérica.",
  lead: "Precio cerrado antes de empezar. Entre una y otra cambia el alcance, nunca la calidad.",
  plans: [
    {
      name: "Landing de impacto",
      summary: "Para lanzar un producto, una campaña o un servicio.",
      price: { prefix: "Desde", amount: "300", currency: "USD", note: "Entrega en 1 a 2 semanas" },
      idea_label: "La idea",
      idea: "Una dinámica central —escena 3D, recorrido con el scroll o una interacción— que hace que la página se recuerde.",
      includes: [
        "Concepto y diseño a la medida",
        "Copy persuasivo y WhatsApp integrado",
        "SEO técnico y analítica desde el día uno",
        "Hosting y dominio el primer año",
      ],
      cta_label: "Cotizar landing",
    },
    {
      name: "Sitio de marca",
      summary: "Tu empresa contada como merece, en 5 a 8 páginas.",
      price: { prefix: "Desde", amount: "500", currency: "USD", note: "Entrega en 3 a 4 semanas" },
      idea_label: "La idea",
      idea: "Motion editorial y una pieza interactiva de marca, como la carpeta de este catálogo.",
      includes: [
        "Todo lo de la landing de impacto",
        "5 a 8 páginas y blog que posiciona",
        "Dirección de arte con imagen de marca",
        "Capacitación y manual en español",
      ],
      cta_label: "Cotizar sitio de marca",
      featured_badge: "El más elegido",
    },
    {
      name: "Tienda premium",
      summary: "Vende en línea con la experiencia de una marca de lujo.",
      price: { prefix: "Desde", amount: "700", currency: "USD", note: "Entrega en 4 a 6 semanas" },
      idea_label: "Ya funcionando",
      idea: "Neon Night: e-commerce de lujo con pagos con Bold y pedidos por WhatsApp.",
      includes: [
        "Catálogo y panel administrativo",
        "Pagos en línea y envíos",
        "Pedidos y atención por WhatsApp",
        "Hasta 50 productos cargados",
      ],
      cta_label: "Cotizar tienda",
    },
  ],
} as const satisfies {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  lead: string;
  plans: readonly WebPlan[];
};

export const CATALOG_CUSTOM = {
  eyebrow: "A la medida",
  title_lead: "Cuando el reto no cabe",
  title_accent: "en un paquete.",
  lead: "El precio final sale del diagnóstico y no cambia sin tu aprobación.",
  services: [
    {
      name: "Automatización de procesos",
      description: "Le devolvemos horas a tu equipo: Excel, ERP y correo hablando solos.",
      price_prefix: "Desde",
      price: "300 USD",
      price_note: "por proceso",
      href: "#automatizacion",
      min_price_usd: 300,
    },
    {
      name: "IA a la medida",
      description: "IA que entiende e interpreta. El dato lo calcula tu sistema.",
      price_prefix: "Desde",
      price: "400 USD",
      price_note: "piloto",
      href: "/servicios/inteligencia-artificial-a-la-medida",
      min_price_usd: 400,
    },
    {
      name: "Aplicaciones móviles",
      description: "Apps que la gente abre dos veces.",
      price_prefix: "Desde",
      price: "1.000 USD",
      price_note: "por fases",
      href: "/servicios/aplicaciones-moviles",
      min_price_usd: 1000,
    },
    {
      name: "Apps de escritorio",
      description: "Software para operaciones que no pueden parar.",
      price_prefix: "Desde",
      price: "1.000 USD",
      price_note: "por fases",
      href: "/servicios/aplicaciones-de-escritorio",
      min_price_usd: 1000,
    },
    {
      name: "Software a la medida",
      description: "Hecho para cómo trabaja tu empresa.",
      price_prefix: "Según alcance",
      price: "A consultar",
      price_note: "diagnóstico gratis",
      href: "/servicios/software-a-la-medida",
      min_price_usd: null,
    },
  ],
} as const satisfies {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  lead: string;
  services: readonly CustomService[];
};

export const CATALOG_AUTOMATION = {
  eyebrow: "Servicio estrella",
  title_lead: "Automatizamos procesos,",
  title_accent: "no personas.",
  lead: "Cotizamos cada flujo con su retorno: cuántas horas libera y en cuánto tiempo se paga.",
  example_label: "Ejemplo de flujo automatizado",
  example_flow: ["Excel", "Kodecol", "ERP", "Reporte diario"],
  prices: [
    { prefix: "Desde", amount: "300", currency: "USD", note: "implementación por proceso" },
    { prefix: "Desde", amount: "50", currency: "USD/mes", note: "operación, monitoreo y ajustes" },
  ],
  flow_label: "Flujo de la automatización",
  cases: [
    {
      client: "Terpel",
      tag: "Caso · Terpel",
      title: "Guías de transporte que se registran solas",
      description:
        "Cada carrotanque que sale de planta genera una guía en PDF que llega por correo. Un robot en Python lee el correo, extrae los datos del PDF y llena el control en Excel, sin digitar nada.",
      flow: ["Correo", "Guía en PDF", "Python", "Excel"],
      flow_highlight: "Python",
      image_base: "/images/catalog/case_terpel",
      image_alt: "Estación de servicio Terpel",
      image_size: { width: 600, height: 338 },
      logo: { src: "/images/catalog/logos/terpel.png", alt: "Terpel", width: 264, height: 76 },
    },
    {
      client: "Fedegolf",
      tag: "Caso · Fedegolf",
      title: "Inscripciones a torneos conectadas a Salesforce",
      description:
        "Formularios que cargan los datos del federado desde el CRM y terminan en el pago del torneo. Además, ajustamos en Salesforce las fórmulas de calificación de los estudiantes.",
      flow: ["Formulario", "Salesforce", "Pago en línea"],
      flow_highlight: "Salesforce",
      image_base: "/images/catalog/case_fedegolf",
      image_alt: "Pelota del Campeonato Fedegolf sobre el green",
      image_size: { width: 600, height: 296 },
      image_position: "60% 50%",
      logo: null,
    },
  ],
} as const satisfies {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  lead: string;
  example_label: string;
  example_flow: readonly string[];
  prices: readonly { prefix: string; amount: string; currency: string; note: string }[];
  flow_label: string;
  cases: readonly AutomationCase[];
};

export const CATALOG_COMPARISON = {
  eyebrow: "La diferencia",
  title_lead: "Una página más",
  title_accent: "o una que se recuerda.",
  columns: { aspect: "Qué miras", kodecol: "Una experiencia Kodecol", generic: "Una página genérica" },
  rows: [
    {
      aspect: "Primera impresión",
      kodecol: "Un concepto hecho para tu marca, que se queda en la memoria",
      generic: "Una plantilla que tu cliente ya vio en otros sitios",
    },
    {
      aspect: "Interacción",
      kodecol: "Dinámicas propias: 3D, motion editorial, catálogos interactivos",
      generic: "Bloques de texto que se leen y se olvidan",
    },
    { aspect: "En el celular", kodecol: "Diseñada primero para el celular", generic: "Se adapta como puede" },
    {
      aspect: "Conversión",
      kodecol: "Cada sección lleva a WhatsApp, a una reserva o a una compra",
      generic: "Un formulario al final de la página",
    },
    {
      aspect: "Después de lanzar",
      kodecol: "La medimos con analítica y la mejoramos",
      generic: "Se queda quieta",
    },
  ],
} as const satisfies {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  columns: { aspect: string; kodecol: string; generic: string };
  rows: readonly ComparisonRow[];
};

export const CATALOG_PROCESS = {
  eyebrow: "Forma de trabajo",
  title_lead: "4 pasos",
  title_accent: "de la primera llamada al lanzamiento.",
  track_label: "Pasos del proyecto",
  final_cta: "Agenda tu diagnóstico",
  steps: [
    {
      title: "Diagnóstico",
      description: "Una llamada para entender tu negocio y definir qué debe lograr el proyecto.",
      tags: ["30 min", "Sin costo"],
      next_label: "Siguiente: Propuesta",
    },
    {
      title: "Propuesta",
      description: "Concepto, alcance, tiempos y un precio cerrado. Sin letra pequeña.",
      tags: ["Precio cerrado", "Alcance claro"],
      next_label: "Siguiente: Construcción",
    },
    {
      title: "Construcción",
      description: "Diseñamos y construimos con avances cada semana para que veas el progreso.",
      tags: ["Avances semanales", "Revisión contigo"],
      next_label: "Siguiente: Lanzamiento",
    },
    {
      title: "Lanzamiento",
      description: "Publicamos, medimos con analítica y dejamos el dominio y las cuentas a tu nombre.",
      tags: ["3 meses de garantía", "A tu nombre"],
      next_label: "",
    },
  ],
} as const satisfies {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  track_label: string;
  final_cta: string;
  steps: readonly ProcessStep[];
};

export const CATALOG_TERMS = {
  support_title: "Soporte",
  rates: [
    { amount: "25", unit: "USD/h", label: "Hora de desarrollo" },
    { prefix: "desde", amount: "100", unit: "USD/mes", label: "Soporte mensual" },
    { amount: "450", unit: "USD", label: "Bolsa de 20 horas" },
  ],
  conditions: [
    { icon: "split", value: "50/50", label: "Mitad al iniciar, mitad al entregar" },
    { icon: "guarantee", value: "3 meses", label: "de garantía sin costo" },
    { icon: "currency", value: "USD", label: "Valores antes de impuestos" },
    { icon: "ownership", value: "Tuyo", label: "Código y cuentas en proyectos a la medida" },
  ],
  fine_print:
    "Precios vigentes hasta el 31 de diciembre de 2027. «Desde» es el punto de partida: el diagnóstico fija un precio cerrado.",
} as const satisfies {
  support_title: string;
  rates: readonly SupportRate[];
  conditions: readonly Condition[];
  fine_print: string;
};

export const CATALOG_FINAL_CTA = {
  eyebrow: "Hablemos",
  title_lead: "¿Tienes una idea?",
  title_accent: "Hagámosla inolvidable.",
  lead: "Diagnóstico de 30 minutos, sin costo. Si no necesitas software, te lo decimos.",
  primary_label: "Escribir por WhatsApp",
} as const;
