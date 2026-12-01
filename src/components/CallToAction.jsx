import { PERKS } from '../data/content';
import { firstName } from '../data/site';
import Reveal from './Reveal';
import { WaButton } from './WhatsApp';

export default function CallToAction() {
  return (
    <div className="cta">
      <div className="wrap">
        <Reveal className="cta-box">
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2>¿Listo para cambiar tu historia de salud?</h2>
            <p>Recibe asesoría personalizada y gratuita, y el combo ideal para tu condición.</p>
            <WaButton message="quiero asesoría personalizada sobre Immunocal" iconFill="var(--wa)">
              Hablar con {firstName}
            </WaButton>
            <p className="note">Respondo personalmente · Sin compromiso</p>
          </div>
          <ul className="perks">
            {PERKS.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
