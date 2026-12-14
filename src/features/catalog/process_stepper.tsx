"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProcessStep } from "./types";

interface ProcessStepperProps {
  steps: readonly ProcessStep[];
  /** Una ilustración por paso, en el mismo orden (renderizadas en el server). */
  arts: readonly React.ReactNode[];
  /** Encabezado de la sección: en escritorio se queda pegado junto al stepper. */
  heading: React.ReactNode;
  track_label: string;
  final_cta: { label: string; href: string };
}

/* Escritorio ancho y alto: ahí el scroll recorre los pasos. */
const DRIVEN_QUERY = "(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";

/**
 * Forma de trabajo: 4 pasos con su ilustración.
 *
 * - En escritorio (DRIVEN_QUERY) la sección se alarga y se queda pegada: el
 *   scroll avanza de paso en paso, como el stepper de referencia. Un clic en un
 *   paso lleva el scroll hasta él.
 * - En el celular, o con reduced-motion, los pasos se eligen con clic o con las
 *   flechas del teclado (patrón de pestañas de la WAI-ARIA).
 */
export function ProcessStepper({ steps, arts, heading, track_label, final_cta }: ProcessStepperProps) {
  const [step, set_step] = useState(0);
  const [driven, set_driven] = useState(false);
  const root_ref = useRef<HTMLDivElement>(null);
  const tab_refs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = steps.length;

  useEffect(() => {
    const query = window.matchMedia(DRIVEN_QUERY);
    const sync = () => set_driven(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!driven) return;
    const root = root_ref.current;
    if (!root) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      set_step(Math.min(total - 1, Math.floor(progress * total)));
    };
    const on_scroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on_scroll, { passive: true });
    window.addEventListener("resize", on_scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", on_scroll);
      window.removeEventListener("resize", on_scroll);
    };
  }, [driven, total]);

  const go_to = useCallback(
    (index: number) => {
      const target = Math.min(total - 1, Math.max(0, index));
      const root = root_ref.current;
      if (driven && root) {
        /* Al centro del tramo de scroll de ese paso. */
        const rect = root.getBoundingClientRect();
        const travel = rect.height - window.innerHeight;
        window.scrollBy({ top: rect.top + (travel * (target + 0.5)) / total, behavior: "smooth" });
        return;
      }
      set_step(target);
    },
    [driven, total],
  );

  const on_tab_key = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: total - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + total) % total;
    go_to(next);
    tab_refs.current[next]?.focus();
  };

  return (
    <div ref={root_ref} className={driven ? "st-scroll is-driven" : "st-scroll"}>
      <div className="st-sticky">
        {heading}
        <div className="st" style={{ "--s": step } as React.CSSProperties}>
          <div className="st-track" role="tablist" aria-label={track_label}>
            <span className="st-ticks" aria-hidden />
            <span className="st-fill" aria-hidden />
            {steps.map((item, index) => (
              <button
                key={item.title}
                ref={(node) => {
                  tab_refs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`paso-${index + 1}-tab`}
                aria-controls={`paso-${index + 1}`}
                aria-selected={index === step}
                tabIndex={index === step ? 0 : -1}
                className={index < step ? "st-b past" : index === step ? "st-b on" : "st-b"}
                onClick={() => go_to(index)}
                onKeyDown={(event) => on_tab_key(event, index)}
              >
                <span className="st-n">{index + 1}</span>
                <span className="st-l">{item.title}</span>
              </button>
            ))}
          </div>

          <div className="st-panel glass">
            {steps.map((item, index) => {
              const on = index === step;
              const last = index === total - 1;
              return (
                <article
                  key={item.title}
                  id={`paso-${index + 1}`}
                  role="tabpanel"
                  aria-labelledby={`paso-${index + 1}-tab`}
                  aria-hidden={!on}
                  className={on ? "st-a on" : "st-a"}
                >
                  <div className="st-tx">
                    <span className="st-badge" aria-hidden>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul className="st-meta" role="list">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {last ? (
                      <a className="st-next st-cta" href={final_cta.href} tabIndex={on ? 0 : -1}>
                        {final_cta.label} <span aria-hidden>→</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="st-next"
                        tabIndex={on ? 0 : -1}
                        onClick={() => go_to(index + 1)}
                      >
                        {item.next_label} <span aria-hidden>→</span>
                      </button>
                    )}
                  </div>
                  <div className="st-art">{arts[index]}</div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
