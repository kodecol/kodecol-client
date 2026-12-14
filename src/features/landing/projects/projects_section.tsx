import type { ClientProject } from "@/core/domain/client_project";
import { Button } from "@/shared/ui/button";
import { DisplayHeading } from "@/shared/ui/display_heading";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { Reveal } from "@/shared/ui/reveal";
import { WhatsappIcon } from "@/shared/ui/whatsapp_icon";
import { PORTFOLIO_ITEMS, PROJECTS_CONTENT, PROJECTS_WHATSAPP_URL } from "./content";
import { PortfolioGrid } from "./portfolio_grid";
import type { PortfolioItem } from "./types";

interface ProjectsSectionProps {
  /** Proyectos de dominio con ficha propia; llegan desde el composition root. */
  projects: readonly ClientProject[];
}

/** Una tarjeta que apunta a /proyectos/<slug> solo se muestra si esa ficha existe. */
function has_valid_case(item: PortfolioItem, case_slugs: ReadonlySet<string>): boolean {
  const match = /^\/proyectos\/([^/#?]+)/.exec(item.primary.href);
  return !match || case_slugs.has(match[1]);
}

/**
 * Proyectos (#proyectos) en la landing, en formato marketplace: sitios, tiendas,
 * automatizaciones, el producto propio y las demos, con filtros por tipo y búsqueda.
 * Server component; los filtros son una hoja client (PortfolioGrid).
 */
export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const content = PROJECTS_CONTENT;
  const case_slugs = new Set(projects.map((project) => project.slug));
  const items: readonly PortfolioItem[] = PORTFOLIO_ITEMS.filter((item) => has_valid_case(item, case_slugs));
  if (items.length === 0) return null;
  const kinds = new Set(items.map((item) => item.kind)).size;

  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="relative px-6 pb-6 pt-32">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-10">
        <Reveal>
          <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="grid max-w-[680px] gap-[18px]">
              <Eyebrow>{content.eyebrow}</Eyebrow>
              <DisplayHeading
                id="proyectos-title"
                lead={content.title_lead}
                accent={content.title_accent}
                className="text-[clamp(34px,4.6vw,60px)] text-text-primary"
              />
              <p className="max-w-[58ch] text-lg leading-relaxed text-text-secondary">{content.description}</p>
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

        <PortfolioGrid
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
              <Button href={PROJECTS_WHATSAPP_URL} external>
                <WhatsappIcon size={18} />
                {content.cta_primary}
              </Button>
              <Button href={content.cta_secondary.href} variant="secondary">
                {content.cta_secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
