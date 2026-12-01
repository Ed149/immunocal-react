import { GSH_LEVELS, GSH_POINTS } from '../data/content';
import { useInView } from '../hooks/useInView';
import Reveal from './Reveal';

export default function Glutathione() {
  const [chartRef, chartIn] = useInView();

  return (
    <section id="glutation">
      <div className="wrap gsh-grid">
        <Reveal>
          <span className="eyebrow">El origen del problema</span>
          <h2 className="h2">¿Tu cuerpo no responde como debería?</h2>
          <p className="lead">
            La mayoría de los enfoques atacan los síntomas. Immunocal actúa en la raíz: eleva el glutatión,
            el antioxidante que cada célula necesita para funcionar, regenerarse y protegerse.
          </p>
          <ul className="checklist">
            {GSH_POINTS.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Reveal>

        <div
          ref={chartRef}
          className={`chart-card reveal ${chartIn ? 'in' : ''}`}
          role="img"
          aria-label="Gráfica: el glutatión disminuye alrededor de 10% por cada década de vida"
        >
          <h3>El glutatión disminuye con la edad</h3>
          <p className="sub">Aprox. −10% por cada década de vida (nivel relativo)</p>
          <div className="bars">
            {GSH_LEVELS.map((l) => (
              <div className="bar" key={l.age}>
                <span>{l.value}%</span>
                <div style={{ height: chartIn ? `${l.value * 0.85}%` : 0 }} />
              </div>
            ))}
          </div>
          <div className="bars-x">
            {GSH_LEVELS.map((l) => <span key={l.age}>{l.age}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
