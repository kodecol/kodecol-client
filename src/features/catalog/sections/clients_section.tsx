import Image from "next/image";
import { CATALOG_CLIENTS } from "../content";

const SIZE_CLASS = {
  wide: "l-perplex",
  square: "l-sq",
  compact: "l-terpel",
  medium: "l-acert",
} as const;

/** Prueba social: los cinco clientes en una sola línea, en un solo tono. */
export function ClientsSection() {
  return (
    <section aria-labelledby="clientes-titulo" className="clients">
      <div className="wrap clients-in">
        <h2 id="clientes-titulo" className="clients-t">
          {CATALOG_CLIENTS.heading}
        </h2>
        <ul className="logos" role="list">
          {CATALOG_CLIENTS.logos.map((logo) => (
            <li key={logo.name}>
              <Image
                className={SIZE_CLASS[logo.size]}
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
