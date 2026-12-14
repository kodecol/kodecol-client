import type { ClientProject } from "@/core/domain/client_project";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { DisplayHeading } from "@/shared/ui/display_heading";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { Reveal } from "@/shared/ui/reveal";
import { WhatsappIcon } from "@/shared/ui/whatsapp_icon";
import { MARKETPLACE_CONTENT, MARKETPLACE_ITEMS, MARKETPLACE_WHATSAPP_URL } from "./content";
import { MarketplaceGrid } from "./marketplace_grid";
import type { MarketplaceHeader, MarketplaceItem } from "./types";

interface ProjectMarketplaceProps {
  /** Proyectos de dominio con ficha propia; llegan desde el composition root. */
  projects: readonly ClientProject[];
  /** id de la sección (ancla) y del título, para aria-labelledby. */
  section_id: string;
  title_id: string;
  /** Encabezado propio de la página; por defecto, el de la landing. */
  header?: MarketplaceHeader;
  /** Cierre «¿Quieres el tuyo aquí?». /proyectos tiene su propio cierre. */
  show_cta?: boolean;
  className?: string;
}

/** Una tarjeta que apunta a /proyectos/<slug> solo se muestra si esa ficha existe. */
function has_valid_case(item: MarketplaceItem, case_slugs: ReadonlySet<string>): boolean {
  const match = /^\/proyectos\/([^/#?]+)/.exec(item.primary.href);
  return !match || case_slugs.has(match[1]);
}

/** Las tarjetas publicables: el catálogo central menos las que enlazarían a una ficha inexistente. */
export function select_marketplace_items(projects: readonly ClientProject[]): readonly MarketplaceItem[] {
  const case_slugs = new Set(projects.map((project) => project.slug));
  return MARKETPLACE_ITEMS.filter((item) => has_valid_case(item, case_slugs));
}

/**
 * Marketplace de proyectos: encabezado con cifras, filtros por tipo, búsqueda y la
 * cuadrícula de tarjetas. Es EL componente de proyectos del sitio: la landing y
 * /proyectos lo llaman con distinto encabezado; los datos viven en content.ts.
 * Server component; los filtros son una hoja client (MarketplaceGrid).
 */
export function ProjectMarketplace({
  projects,
  section_id,
  title_id,
  header = MARKETPLACE_CONTENT.header,
  show_cta = true,
  className,
}: ProjectMarketplaceProps) {
  const content = MARKETPLACE_CONTENT;
  const items = select_marketplace_items(projects);
  if (items.length === 0) return null;
  const kinds = new Set(items.map((item) => item.kind)).size;

  return (
    <section id={section_id} aria-labelledby={title_id} className={cn("relative px-6", className)}>
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-10">
        <Reveal>
          <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="grid max-w-[680px] gap-[18px]">
              <Eyebrow>{header.eyebrow}</Eyebrow>
              <DisplayHeading
                id={title_id}
                lead={header.title_lead}
                accent={header.title_accent}
                accent_block
                className="text-[clamp(34px,4.6vw,60px)] text-text-primary"
              />
              <p className="max-w-[58ch] text-lg leading-relaxed text-text-secondary">{header.description}</p>
            </div>
            <dl className="flex shrink-0 gap-10">
              <div className="grid gap-1">
                <dt className="order-2 text-[13px] text-text-muted">{content.stat_projects_label}</dt>
                <dd className="font-display text-[40px] font-bold leading-none text-text-primary">{items.length}</dd>
              </div>
              <div className="grid gap-1">
                <dt className="order-2 text-[13px] text-text-muted">{content.stat_kinds_label}</dt>
                <dd className="font-display text-[40px] font-bold leading-none text-text-primary">{kinds}</dd>
              </div>
            </dl>
          </header>
        </Reveal>

        <MarketplaceGrid
          items={items}
          filters={content.filters}
          labels={{
            filters_label: content.filters_label,
            search_label: content.search_label,
            search_placeholder: content.search_placeholder,
            results_one: content.results_one,
            results_many: content.results_many,
            empty_title: content.empty_title,
            empty_body: content.empty_body,
            empty_reset: content.empty_reset,
          }}
        />

        {show_cta ? (
          <Reveal>
            <div className="flex flex-col gap-7 rounded-[32px] border border-border-accent/40 bg-[linear-gradient(135deg,var(--color-green-950),var(--color-surface-1)_70%)] px-7 py-9 md:flex-row md:items-center md:justify-between md:px-11 md:py-11">
              <div className="grid max-w-[560px] gap-2.5">
                <p className="font-display text-[clamp(22px,2.4vw,30px)] font-bold leading-tight tracking-[-0.02em] text-text-primary">
                  {content.cta_lead}{" "}
                  <em className="font-serif text-[1.12em] font-normal italic tracking-normal text-green-200">
                    {content.cta_accent}
                  </em>
                </p>
                <p className="leading-relaxed text-text-secondary">{content.cta_body}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={MARKETPLACE_WHATSAPP_URL} external>
                  <WhatsappIcon size={18} />
                  {content.cta_primary}
                </Button>
                <Button href={content.cta_secondary.href} variant="secondary">
                  {content.cta_secondary.label}
                </Button>
              </div>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
