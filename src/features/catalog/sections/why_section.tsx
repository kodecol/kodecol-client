import { WhyArtConversion, WhyArtIdeas, WhyArtQuality } from "../art/why_art";
import { CATALOG_WHY } from "../content";
import type { WhyCard } from "../types";

const ART: Record<WhyCard["art"], () => React.ReactElement> = {
  ideas: WhyArtIdeas,
  conversion: WhyArtConversion,
  quality: WhyArtQuality,
};

/** Por qué Kodecol: tres tarjetas con una ilustración animada y una frase. */
export function WhySection() {
  return (
    <section className="why" aria-labelledby="porque-titulo">
      <div className="wrap why-in">
        <div className="why-head">
          <p className="eb">
            <b>{CATALOG_WHY.eyebrow}</b>
          </p>
          <h2 id="porque-titulo" className="h2">
            {CATALOG_WHY.title_lead} <span className="serif">{CATALOG_WHY.title_accent}</span>
          </h2>
        </div>
        <ul className="why-grid" role="list">
          {CATALOG_WHY.cards.map((card) => {
            const Art = ART[card.art];
            return (
              <li key={card.title} className="glass why-card">
                <div className="why-art">
                  <Art />
                </div>
                <div className="why-tx">
                  <h3 className="why-k">{card.title}</h3>
                  <p className="why-d">{card.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
