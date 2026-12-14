import { CATALOG_COMPARISON } from "../content";

/** La diferencia: una experiencia Kodecol frente a una página genérica. */
export function ComparisonSection() {
  const { columns } = CATALOG_COMPARISON;

  return (
    <section className="sec cmp-sec" aria-labelledby="diferencia-titulo">
      <div className="wrap cmp-in">
        <div className="cmp-head">
          <p className="eb">{CATALOG_COMPARISON.eyebrow}</p>
          <h2 id="diferencia-titulo" className="h2 one-line">
            {CATALOG_COMPARISON.title_lead} <span className="serif">{CATALOG_COMPARISON.title_accent}</span>
          </h2>
        </div>
        <div className="cmp-box" tabIndex={0} role="region" aria-labelledby="diferencia-titulo">
          <table className="cmp cmp-dark">
            <thead>
              <tr>
                <th scope="col" className="c-aspect">
                  {columns.aspect}
                </th>
                <th scope="col" className="k c-kodecol">
                  {columns.kodecol}
                </th>
                <th scope="col" className="c-generic">
                  {columns.generic}
                </th>
              </tr>
            </thead>
            <tbody>
              {CATALOG_COMPARISON.rows.map((row) => (
                <tr key={row.aspect}>
                  <th scope="row">{row.aspect}</th>
                  <td className="k">{row.kodecol}</td>
                  <td className="g">{row.generic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
