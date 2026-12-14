import { StepArtBuild, StepArtDiagnosis, StepArtLaunch, StepArtProposal } from "../art/step_art";
import { IconCurrency, IconGuarantee, IconOwnership, IconSplitPayment } from "../art/term_icons";
import { CATALOG_PROCESS, CATALOG_TERMS } from "../content";
import { ProcessStepper } from "../process_stepper";
import type { Condition } from "../types";

const STEP_ARTS = [
  <StepArtDiagnosis key="diagnosis" />,
  <StepArtProposal key="proposal" />,
  <StepArtBuild key="build" />,
  <StepArtLaunch key="launch" />,
];

const CONDITION_ICON: Record<Condition["icon"], () => React.ReactElement> = {
  split: IconSplitPayment,
  guarantee: IconGuarantee,
  currency: IconCurrency,
  ownership: IconOwnership,
};

/** Forma de trabajo (stepper de 4 pasos) + soporte y condiciones en una sola ficha. */
export function ProcessSection() {
  return (
    <section id="condiciones" className="sec how" aria-labelledby="trabajo-titulo">
      <div className="wrap how-in">
        <ProcessStepper
          steps={CATALOG_PROCESS.steps}
          arts={STEP_ARTS}
          track_label={CATALOG_PROCESS.track_label}
          final_cta={{ label: CATALOG_PROCESS.final_cta, href: "#hablemos" }}
          heading={
            <div className="how-head">
              <p className="eb">{CATALOG_PROCESS.eyebrow}</p>
              <h2 id="trabajo-titulo" className="h2">
                {CATALOG_PROCESS.title_lead} <span className="serif">{CATALOG_PROCESS.title_accent}</span>
              </h2>
            </div>
          }
        />

        <div className="terms glass">
          <div className="terms-sup">
            <h3 className="cond-t">{CATALOG_TERMS.support_title}</h3>
            <dl className="t-cells">
              {CATALOG_TERMS.rates.map((rate) => (
                <div key={rate.label} className="t-cell">
                  <dt className="t-k">{rate.label}</dt>
                  <dd className="t-v">
                    {"prefix" in rate ? <em>{rate.prefix}</em> : null}
                    {rate.amount}
                    <span>{rate.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="terms-b" role="list">
            {CATALOG_TERMS.conditions.map((condition) => {
              const Icon = CONDITION_ICON[condition.icon];
              return (
                <li key={condition.value}>
                  <Icon />
                  <div>
                    <b>{condition.value}</b>
                    <span>{condition.label}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="fine">{CATALOG_TERMS.fine_print}</p>
      </div>
    </section>
  );
}
