import { build_plan_whatsapp_url, CATALOG_PLANS } from "../content";
import { PriceTag } from "./price_tag";

/** Páginas web premium: los tres planes con su idea propia y su precio de partida. */
export function PlansSection() {
  return (
    <section id="paginas-web" className="sec web-dawn" aria-labelledby="planes-titulo">
      <div className="wrap plans-in">
        <div className="plans-head">
          <p className="eb">{CATALOG_PLANS.eyebrow}</p>
          <h2 id="planes-titulo" className="h2">
            {CATALOG_PLANS.title_lead}{" "}
            <span className="serif serif-block">{CATALOG_PLANS.title_accent}</span>
          </h2>
          <p className="lead">{CATALOG_PLANS.lead}</p>
        </div>
        <div className="plans">
          {CATALOG_PLANS.plans.map((plan) => {
            const featured = "featured_badge" in plan;
            return (
              <article key={plan.name} className={featured ? "glass plan plan-hot" : "glass plan"}>
                {featured ? <span className="badge">{plan.featured_badge}</span> : null}
                <div className="plan-name">
                  <h3 className="h3">{plan.name}</h3>
                  <p className="muted">{plan.summary}</p>
                </div>
                <PriceTag price={plan.price} />
                <p className="idea">
                  <b>{plan.idea_label}</b>
                  {plan.idea}
                </p>
                <ul className="checks">
                  {plan.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  className={featured ? "btn btn-p" : "btn btn-g"}
                  href={build_plan_whatsapp_url(plan.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {plan.cta_label}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
