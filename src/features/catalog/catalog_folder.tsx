"use client";

import { useEffect, useState } from "react";

interface CatalogFolderProps {
  open_label: string;
  close_label: string;
  /** Capas de la carpeta (fondo, fichas, portada), ya renderizadas en el server. */
  children: React.ReactNode;
}

/**
 * Carpeta de vidrio del héroe: al hacer clic se abre la portada y las cuatro
 * fichas salen en abanico (en el celular, en una cuadrícula de 2×2). Toda la
 * animación es CSS (catalog.css, `.is-open`); esta hoja solo guarda el estado.
 * Escape la cierra desde cualquier parte de la página.
 */
export function CatalogFolder({ open_label, close_label, children }: CatalogFolderProps) {
  const [open, set_open] = useState(false);

  useEffect(() => {
    if (!open) return;
    const on_key = (event: KeyboardEvent) => {
      if (event.key === "Escape") set_open(false);
    };
    document.addEventListener("keydown", on_key);
    return () => document.removeEventListener("keydown", on_key);
  }, [open]);

  return (
    <div className={open ? "stage is-open" : "stage"}>
      <button
        type="button"
        className="fold"
        aria-expanded={open}
        aria-label={open ? close_label : open_label}
        onClick={() => set_open((value) => !value)}
      >
        {children}
      </button>
    </div>
  );
}
