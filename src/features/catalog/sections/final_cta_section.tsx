import { StaticPicture } from "@/shared/ui/static_picture";
import { CATALOG_FINAL_CTA, CATALOG_PDF, CATALOG_WHATSAPP_URL } from "../content";

/** Cierre: diagnóstico gratis por WhatsApp y el PDF del catálogo para compartir. */
export function FinalCtaSection() {
  return (
    <section id="hablemos" className="final-sec" aria-labelledby="hablemos-titulo">
      <div className="wrap">
        <div className="final">
          <StaticPicture
            src_base="/images/scenes/hero_desktop"
            fallback_extension="jpg"
            alt=""
            width={1600}
            height={900}
            className="bg"
          />
          <div className="final-copy">
            <p className="eb">{CATALOG_FINAL_CTA.eyebrow}</p>
            <h2 id="hablemos-titulo" className="h2">
              {CATALOG_FINAL_CTA.title_lead}{" "}
              <span className="serif serif-block">{CATALOG_FINAL_CTA.title_accent}</span>
            </h2>
            <p className="lead">{CATALOG_FINAL_CTA.lead}</p>
            <div className="ctas ctas-start">
              <a className="btn btn-p" href={CATALOG_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                {CATALOG_FINAL_CTA.primary_label}
              </a>
              <a className="btn btn-g" href={CATALOG_PDF.href} download>
                {CATALOG_PDF.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
