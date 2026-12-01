import { useRef } from 'react';
import { TESTIMONIALS } from '../data/content';
import { SITE } from '../data/site';
import Reveal from './Reveal';

const AVATAR_COLORS = ['var(--blue)', 'var(--gold)', 'var(--green)'];

function Arrow({ dir, onClick }) {
  return (
    <button className="arrow" aria-label={dir < 0 ? 'Anterior' : 'Siguiente'} onClick={onClick}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={dir < 0 ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6'} />
      </svg>
    </button>
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const track = trackRef.current;
    const card = track?.querySelector('.t-card');
    if (!card) return;
    track.scrollBy({ left: (card.offsetWidth + 20) * dir, behavior: 'smooth' });
  };

  return (
    <section id="testimonios">
      <div className="wrap">
        <Reveal className="testi-head">
          <div>
            <span className="eyebrow">Testimonios oficiales</span>
            <h2 className="h2" style={{ marginBottom: 10 }}>Lo que dice la comunidad Immunotec</h2>
            <p className="lead">
              Atletas de alto rendimiento y usuarios verificados comparten su experiencia. Resúmenes basados en
              los testimonios publicados en{' '}
              <a href={SITE.testimonialsUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue)', fontWeight: 700 }}>
                immunotec.com
              </a>.
            </p>
          </div>
          <div className="arrows">
            <Arrow dir={-1} onClick={() => scroll(-1)} />
            <Arrow dir={1} onClick={() => scroll(1)} />
          </div>
        </Reveal>

        <div className="track" ref={trackRef}>
          {TESTIMONIALS.map((t, i) => (
            <article className="t-card" key={t.name}>
              <div className="t-tags">
                <span className="t-prod">{t.product}</span>
                {t.athlete && <span className="t-ath">🏅 Deportista</span>}
              </div>
              <p className="t-txt">{t.text}</p>
              <div className="t-who">
                <span className="av" style={{ background: AVATAR_COLORS[i % 3] }}>{t.name[0]}</span>
                <span><b>{t.name}</b><small>{t.role}</small></span>
              </div>
            </article>
          ))}
        </div>

        <div className="testi-foot">
          <a className="btn btn-ghost" href={SITE.testimonialsUrl} target="_blank" rel="noopener noreferrer">
            Ver todos los testimonios ↗
          </a>
          <p>
            *Este producto no es un medicamento y no está destinado a diagnosticar, tratar, curar o prevenir ninguna
            enfermedad. Consulte a un médico u otro profesional de la salud. Las experiencias son individuales.
          </p>
        </div>
      </div>
    </section>
  );
}
