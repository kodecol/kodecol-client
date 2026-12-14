import Link from "next/link";
import { StaticPicture } from "@/shared/ui/static_picture";
import { CATALOG_CUSTOM } from "../content";

/*
  A la medida: la atmósfera Cielo de la sección Servicios del home. Entra desde
  el bosque de los planes con un amanecer en degradado (sin corte) y sale hacia
  el verde de la automatización por el pasto oscurecido (catalog.css).
*/
export function CustomSection() {
  return (
    <section id="a-la-medida" className="sec sky-sec" aria-labelledby="medida-titulo">
      <StaticPicture
        src_base="/images/scenes/sky_desktop"
        fallback_extension="jpg"
        alt=""
        width={1600}
        height={900}
        className="sky-bg"
      />
      <div className="wrap sky-in">
        <div className="sky-head">
          <div className="sky-title">
            <p className="eb eb-ink">{CATALOG_CUSTOM.eyebrow}</p>
            <h2 id="medida-titulo" className="h2">
              {CATALOG_CUSTOM.title_lead} <span className="serif">{CATALOG_CUSTOM.title_accent}</span>
            </h2>
          </div>
          <p className="lead">{CATALOG_CUSTOM.lead}</p>
        </div>
        <ul className="svc svc-light" role="list">
          {CATALOG_CUSTOM.services.map((service) => (
            <li key={service.name}>
              <Link className="svc-row" href={service.href}>
                <h3 className="h3">{service.name}</h3>
                <span className="muted svc-d">{service.description}</span>
                <span className="svc-p">
                  <span className="pre">{service.price_prefix}</span>
                  {service.price}
                  <small>{service.price_note}</small>
                </span>
                <span className="svc-a" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
