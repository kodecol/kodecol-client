import { SITE_CONFIG } from "@/shared/config/site_config";
import { type JsonLdNode, prune_node, ref } from "@/shared/seo/schema_org_types";
import { ORGANIZATION_ID } from "@/shared/seo/site_nodes";
import { build_absolute_url } from "@/shared/seo/urls";
import {
  CATALOG_AUTOMATION,
  CATALOG_CUSTOM,
  CATALOG_PLANS,
  CATALOG_SEO,
  CATALOG_TERMS,
  CATALOG_VALID_UNTIL,
} from "./content";

/*
  El catálogo como OfferCatalog de schema.org.

  architecture.md §10 regla 4 prohíbe `offers` sin precios reales: estos SÍ lo
  son (los fijó Cristian el 14 dic. 2026). Se declaran como precio mínimo
  («desde») con PriceSpecification.minPrice, sin IVA y con su vigencia, que es
  exactamente lo que dice la página. «Software a la medida» no tiene precio
  público, así que va sin oferta de precio: inventarlo sería peor que omitirlo.
*/

function to_number(amount: string): number {
  return Number(amount.replace(/\./g, ""));
}

function offer(input: {
  name: string;
  description: string;
  url: string;
  min_price: number | null;
  unit?: { code: string; text: string };
}): JsonLdNode {
  return prune_node({
    "@type": "Offer",
    url: input.url,
    seller: ref(ORGANIZATION_ID),
    areaServed: { "@type": "Country", name: SITE_CONFIG.location },
    priceValidUntil: input.min_price === null ? undefined : CATALOG_VALID_UNTIL,
    priceSpecification:
      input.min_price === null
        ? undefined
        : prune_node({
            "@type": input.unit ? "UnitPriceSpecification" : "PriceSpecification",
            minPrice: input.min_price,
            priceCurrency: "USD",
            valueAddedTaxIncluded: false,
            unitCode: input.unit?.code,
            unitText: input.unit?.text,
          }),
    itemOffered: {
      "@type": "Service",
      name: input.name,
      description: input.description,
      provider: ref(ORGANIZATION_ID),
    },
  });
}

export function build_catalog_node(canonical: string): JsonLdNode {
  const plans = CATALOG_PLANS.plans.map((plan) =>
    offer({
      name: plan.name,
      description: `${plan.summary} ${plan.idea}`,
      url: `${canonical}#paginas-web`,
      min_price: to_number(plan.price.amount),
    }),
  );
  const custom = CATALOG_CUSTOM.services.map((service) =>
    offer({
      name: service.name,
      description: service.description,
      url: service.href.startsWith("#") ? `${canonical}${service.href}` : build_absolute_url(service.href),
      min_price: service.min_price_usd,
    }),
  );
  /* La implementación ya está en «Automatización de procesos»: aquí solo la operación mensual. */
  const [, operation] = CATALOG_AUTOMATION.prices;
  const [hourly] = CATALOG_TERMS.rates;

  return {
    "@type": "OfferCatalog",
    "@id": `${canonical}#catalogo`,
    name: CATALOG_SEO.title,
    description: CATALOG_SEO.description,
    url: canonical,
    itemListElement: [
      ...plans,
      ...custom,
      offer({
        name: `Operación de una automatización (${operation.note})`,
        description: CATALOG_AUTOMATION.lead,
        url: `${canonical}#automatizacion`,
        min_price: to_number(operation.amount),
        unit: { code: "MON", text: "mes" },
      }),
      offer({
        name: hourly.label,
        description: CATALOG_TERMS.support_title,
        url: `${canonical}#condiciones`,
        min_price: to_number(hourly.amount),
        unit: { code: "HUR", text: "hora" },
      }),
    ],
  };
}
