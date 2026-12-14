"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { Chip } from "@/shared/ui/chip";
import { LineIcon } from "@/shared/ui/line_icon";
import { StaticPicture } from "@/shared/ui/static_picture";
import type { MarketplaceFilter, MarketplaceItem, MarketplaceLink } from "./types";

interface MarketplaceGridProps {
  items: readonly MarketplaceItem[];
  filters: readonly MarketplaceFilter[];
  labels: {
    filters_label: string;
    search_label: string;
    search_placeholder: string;
    results_one: string;
    results_many: string;
    empty_title: string;
    empty_body: string;
    empty_reset: string;
  };
}

/** Minúsculas y sin tildes: «tecnologia» encuentra «Tecnología». */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

/**
 * Marketplace de proyectos: filtros por tipo, búsqueda y la cuadrícula de tarjetas.
 *
 * Hoja client. Todas las tarjetas se renderizan siempre (el HTML exportado las trae
 * completas, para buscadores y sin JS) y el filtro solo les pone `hidden`.
 */
export function MarketplaceGrid({ items, filters, labels }: MarketplaceGridProps) {
  const [filter, set_filter] = useState<MarketplaceFilter["id"]>("all");
  const [query, set_query] = useState("");
  const search_id = useId();

  const haystacks = useMemo(
    () =>
      new Map(
        items.map((item) => [
          item.id,
          normalize([item.name, item.sector, item.kind_label, item.line, ...item.chips].join(" ")),
        ]),
      ),
    [items],
  );

  const words = normalize(query).split(/\s+/).filter(Boolean);
  const is_visible = (item: MarketplaceItem) =>
    (filter === "all" || item.kind === filter) &&
    words.every((word) => haystacks.get(item.id)?.includes(word));
  const visible_count = items.filter(is_visible).length;

  const reset = () => {
    set_filter("all");
    set_query("");
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <div className="flex flex-col gap-3 rounded-[28px] border border-border-default bg-surface-1/70 p-2 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label={labels.filters_label}
          className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none]"
        >
          {filters.map((option) => {
            const count =
              option.id === "all" ? items.length : items.filter((item) => item.kind === option.id).length;
            const selected = option.id === filter;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => set_filter(option.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full px-[18px] py-2.5 text-sm font-medium transition-colors duration-base ease-kodecol focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint-500",
                  selected
                    ? "bg-mint-500 text-text-on-accent"
                    : "text-text-secondary hover:bg-surface-2 hover:text-text-primary",
                )}
              >
                {option.label}
                <span className={cn("text-xs", selected ? "text-text-on-accent/70" : "text-text-muted")}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <label htmlFor={search_id} className="sr-only">
          {labels.search_label}
        </label>
        <input
          id={search_id}
          type="search"
          value={query}
          onChange={(event) => set_query(event.target.value)}
          placeholder={labels.search_placeholder}
          autoComplete="off"
          className="h-11 w-full rounded-full border border-border-default bg-surface-inset/60 px-5 text-sm text-text-primary placeholder:text-text-muted focus-visible:border-border-accent focus-visible:outline-none md:w-[260px]"
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {visible_count === 1 ? labels.results_one : labels.results_many.replace("{n}", String(visible_count))}
      </p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id} hidden={!is_visible(item)}>
            <ProjectCard item={item} />
          </li>
        ))}
      </ul>

      {visible_count === 0 ? (
        <div className="grid justify-items-center gap-3 rounded-[24px] border border-dashed border-border-default px-6 py-12 text-center">
          <p className="font-display text-xl font-bold text-text-primary">{labels.empty_title}</p>
          <p className="max-w-[46ch] text-text-secondary">{labels.empty_body}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-border-accent"
          >
            {labels.empty_reset}
          </button>
        </div>
      ) : null}
    </div>
  );
}

function CardLink({ link, className, children }: { link: MarketplaceLink; className: string; children: React.ReactNode }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {children}
    </Link>
  );
}

function ProjectCard({ item }: { item: MarketplaceItem }) {
  const { image, secondary } = item;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-border-default bg-[linear-gradient(170deg,var(--color-surface-2),var(--color-surface-1)_55%)] transition-[border-color,transform] duration-slow ease-kodecol hover:-translate-y-1 hover:border-border-accent">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-inset">
        <StaticPicture
          src_base={image.src_base}
          fallback_extension={image.fallback_extension}
          width={image.width}
          height={image.height}
          alt={image.alt}
          fill
          className="object-cover transition-transform duration-1000 ease-kodecol group-hover:scale-[1.04]"
          style={image.position ? { objectPosition: image.position } : undefined}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent,var(--color-surface-2))]" />
        <span className="absolute left-3 top-3 rounded-full border border-glass-border bg-surface-inset/80 px-3 py-1 text-xs font-semibold text-text-primary backdrop-blur-sm">
          {item.kind_label}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-cream-50/95 px-3 py-1 text-xs font-semibold text-ink-petrol">
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full",
              item.status_tone === "live" ? "bg-green-400 shadow-[0_0_6px_var(--color-green-400)]" : "bg-warning",
            )}
          />
          {item.status}
        </span>
        {item.logo ? (
          // Logo plano y diminuto: next/image no aporta nada en un export sin optimizar.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.logo.src}
            width={item.logo.width}
            height={item.logo.height}
            alt={`Logo de ${item.name}`}
            loading="lazy"
            className="absolute bottom-3 left-3 h-[34px] w-auto rounded-full bg-surface-inset/85 px-3 py-2 backdrop-blur-sm"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-6 pb-6 pt-5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-text-muted">{item.sector}</p>
        <h3 className="font-display text-[22px] font-bold leading-tight tracking-[-0.02em] text-text-primary">
          {item.name}
        </h3>
        <p className="text-[14.5px] leading-relaxed text-text-secondary">{item.line}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.chips.map((chip) => (
            <Chip key={chip}>{chip}</Chip>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border-subtle pt-4">
          <CardLink
            link={item.primary}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-mint-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mint-500"
          >
            {item.primary.label}
            <span className="sr-only">: {item.name}</span>
            <LineIcon
              name="arrow_right"
              size={16}
              className={cn(
                "transition-transform duration-slow ease-kodecol",
                item.primary.external ? "-rotate-45 group-hover:-translate-y-0.5" : "group-hover:translate-x-1",
              )}
            />
          </CardLink>
          {secondary ? (
            secondary.href ? (
              <a
                href={secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate text-[13px] text-text-muted transition-colors hover:text-text-primary"
              >
                {secondary.label} <span aria-hidden>↗</span>
              </a>
            ) : (
              <span className="truncate text-[13px] text-text-muted">{secondary.label}</span>
            )
          ) : null}
        </div>
      </div>
    </article>
  );
}
