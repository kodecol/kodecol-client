import type { Metadata } from "next";
import { get_service_offering_repository } from "@/adapters/content";
import { build_catalog_node } from "@/features/catalog/catalog_structured_data";
import { CatalogTemplate } from "@/features/catalog/catalog_template";
import { CATALOG_SEO } from "@/features/catalog/content";
import { build_service_links } from "@/shared/config/service_links";
import { build_page_metadata } from "@/shared/seo/build_page_metadata";
import { JsonLd } from "@/shared/seo/json_ld";
import { build_graph } from "@/shared/seo/schema_org_types";
import {
  build_breadcrumb_node,
  build_organization_node,
  build_web_page_node,
  build_website_node,
} from "@/shared/seo/site_nodes";
import { build_absolute_url, build_og_image_path } from "@/shared/seo/urls";
import "@/features/catalog/catalog.css";

/*
  Catálogo comercial con precios públicos (decisión de Cristian, 14 dic. 2026:
  indexable y con su vista previa para compartir el enlace).
*/

const PATH = "/catalogo";
const OG_IMAGE = build_og_image_path(["catalogo"]);

export const metadata: Metadata = build_page_metadata({
  title: CATALOG_SEO.title,
  description: CATALOG_SEO.description,
  path: PATH,
  og_image_path: OG_IMAGE,
  og_image_alt: CATALOG_SEO.og_alt,
  keywords: CATALOG_SEO.keywords,
});

export default function CatalogPage() {
  const canonical = build_absolute_url(PATH);
  const service_links = build_service_links(get_service_offering_repository().get_all());

  return (
    <>
      <JsonLd
        graph={build_graph([
          build_organization_node(),
          build_website_node(),
          build_web_page_node({
            canonical,
            title: CATALOG_SEO.title,
            description: CATALOG_SEO.description,
            og_image_url: build_absolute_url(OG_IMAGE),
            main_entity_id: `${canonical}#catalogo`,
            breadcrumb_id: `${canonical}#breadcrumb`,
          }),
          build_breadcrumb_node(canonical, [
            { name: "Inicio", path: "/" },
            { name: "Catálogo", path: null },
          ]),
          build_catalog_node(canonical),
        ])}
      />
      <CatalogTemplate service_links={service_links} />
    </>
  );
}
