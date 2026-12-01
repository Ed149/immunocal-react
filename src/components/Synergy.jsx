import { STEPS } from '../data/products';
import Reveal from './Reveal';
import { WaButton } from './WhatsApp';

export default function Synergy() {
  return (
    <Reveal className="synergy">
      <span className="eyebrow">Mejor juntos</span>
      <h2 className="h2">El combo completo en 3 pasos</h2>
      <p className="lead">Cada fórmula trabaja en un nivel diferente. Juntas cubren producción, protección y activación.</p>
      <div className="steps">
        {STEPS.map((s) => (
          <div className="step" key={s.num}>
            <div className="num" style={{ color: s.color }}>{s.num}</div>
            <h4>{s.title}</h4>
            <p><b>{s.product}</b> {s.text}</p>
          </div>
        ))}
      </div>
      <WaButton
        message="quiero información sobre el combo Immunocal + Platinum + Optimizer"
        style={{ marginTop: 36, position: 'relative' }}
      >
        Quiero el combo completo
      </WaButton>
    </Reveal>
  );
}
