import { COMPARISON, PRODUCTS } from '../data/products';
import Reveal from './Reveal';

const LABELS = ['Clásico', 'Avanzado', 'Potenciador'];

function Cell({ value, theme }) {
  if (value === true) return <span className={`yes y-${theme}`} aria-label="Sí">✓</span>;
  if (value === false) return <span className="no" aria-label="No">—</span>;
  return value;
}

export default function CompareTable() {
  return (
    <div className="compare" id="comparar">
      <Reveal className="center">
        <span className="eyebrow">Compara</span>
        <h2 className="h2">¿Cuál es el indicado para ti?</h2>
      </Reveal>
      <Reveal className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col" />
              {PRODUCTS.map((p, i) => (
                <th scope="col" key={p.id}>
                  <small className={`c-${p.theme}`}>{LABELS[i]}</small>
                  {p.tab}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map(([label, ...values]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {values.map((v, i) => (
                  <td key={i}><Cell value={v} theme={PRODUCTS[i].theme} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </div>
  );
}
