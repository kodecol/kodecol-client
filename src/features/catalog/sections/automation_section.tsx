import Image from "next/image";
import { StaticPicture } from "@/shared/ui/static_picture";
import { CATALOG_AUTOMATION } from "../content";
import { PriceTag } from "./price_tag";

interface FlowProps {
  steps: readonly string[];
  highlight: string;
  label: string;
}

/** Fuente → Kodecol → resultado, con el paso de Kodecol en menta. */
function Flow({ steps, highlight, label }: FlowProps) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map((step, index) => (
        <li key={step}>
          {index > 0 ? (
            <i aria-hidden className="flow-arrow">
              →
            </i>
          ) : null}
          <span className={step === highlight ? "k" : undefined}>{step}</span>
        </li>
      ))}
    </ol>
  );
}

/** Servicio estrella: automatización de procesos, con los casos de Terpel y Fedegolf. */
export function AutomationSection() {
  return (
    <section id="automatizacion" className="sec auto-sec" aria-labelledby="automatizacion-titulo">
      <div className="wrap auto-in">
        <div className="auto-main">
          <p className="eb">{CATALOG_AUTOMATION.eyebrow}</p>
          <h2 id="automatizacion-titulo" className="h2 h2-sm">
            {CATALOG_AUTOMATION.title_lead} <span className="serif">{CATALOG_AUTOMATION.title_accent}</span>
          </h2>
          <p className="lead">{CATALOG_AUTOMATION.lead}</p>
          <Flow
            steps={CATALOG_AUTOMATION.example_flow}
            highlight="Kodecol"
            label={CATALOG_AUTOMATION.example_label}
          />
          <div className="nums">
            {CATALOG_AUTOMATION.prices.map((price) => (
              <PriceTag key={price.note} price={price} size="compact" />
            ))}
          </div>
        </div>
        <div className="cases">
          {CATALOG_AUTOMATION.cases.map((item) => (
            <article key={item.client} className="case-ph">
              <div className="ph">
                <StaticPicture
                  src_base={item.image_base}
                  fallback_extension="jpg"
                  alt={item.image_alt}
                  width={item.image_size.width}
                  height={item.image_size.height}
                  className="bg"
                  style={"image_position" in item ? { objectPosition: item.image_position } : undefined}
                />
                {item.logo ? (
                  <span className="logo">
                    <Image src={item.logo.src} alt={item.logo.alt} width={item.logo.width} height={item.logo.height} />
                  </span>
                ) : null}
              </div>
              <div className="case-in">
                <p className="tag">{item.tag}</p>
                <h3 className="h3">{item.title}</h3>
                <p className="muted">{item.description}</p>
                <Flow steps={item.flow} highlight={item.flow_highlight} label={CATALOG_AUTOMATION.flow_label} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
