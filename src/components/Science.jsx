import { SCIENCE } from '../data/content';
import Reveal from './Reveal';

export default function Science() {
  return (
    <section id="ciencia">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Respaldo científico global</span>
          <h2 className="h2">45 años de ciencia respaldando tu bienestar</h2>
          <p className="lead">
            Immunotec es pionera en la investigación del glutatión. Sus productos están avalados por algunas de
            las autoridades de salud más exigentes del mundo.
          </p>
        </Reveal>
        <div className="sci-grid">
          {SCIENCE.map((s) => (
            <Reveal className="sci" key={s.big}>
              <div className="big">{s.big}</div>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
