import { SITE, mailLink, telLink } from '../data/site';
import Reveal from './Reveal';

const linkStyle = { color: 'var(--blue)', fontWeight: 700 };

const FAQS = [
  { q: '¿Qué es el glutatión y por qué importa?', a: 'Es el antioxidante principal que produce tu propio cuerpo. Protege a las células del estrés oxidativo, apoya la desintoxicación y el sistema inmune. Sus niveles bajan con la edad, el estrés y las toxinas.' },
  { q: '¿Cuál producto me conviene?', a: 'Immunocal es la base para todos. Platinum es ideal para adultos mayores o desgaste crónico, y Optimizer potencia a cualquiera de los dos. Te recomiendo el combo ideal según tu caso en una asesoría gratuita.' },
  { q: '¿Puedo combinar los tres productos?', a: 'Sí. Están diseñados para trabajar juntos: Immunocal produce, Platinum protege y Optimizer activa.' },
  { q: '¿Reemplaza mi tratamiento médico?', a: 'No. Immunocal es un suplemento alimenticio y no sustituye ningún tratamiento. Consulta siempre a tu médico, sobre todo si tienes una condición de salud o tomas medicamentos.' },
  { q: '¿Dónde encuentro más información oficial?', a: (
    <>Puedes consultar fichas técnicas, ingredientes y estudios en la página oficial de Immunotec:{' '}
      <a href={SITE.officialUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>{SITE.officialLabel}</a>.</>
  ) },
  { q: '¿Cómo hago mi pedido y a dónde envían?', a: 'Escríbeme por WhatsApp, te asesoro y te comparto el precio preferente. Atiendo en México, Estados Unidos y Canadá con envío a domicilio.' },
];

export default function Faq() {
  return (
    <section id="faq" style={{ paddingTop: 24 }}>
      <div className="wrap faq-grid">
        <Reveal>
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2 className="h2">Resolvemos tus dudas</h2>
          <p className="lead">¿No encuentras tu respuesta? Escríbeme y te oriento personalmente.</p>
          <p style={{ marginTop: 18, fontSize: '.95rem', color: 'var(--muted)' }}>
            📞 <a href={telLink} style={{ fontWeight: 700, color: 'var(--ink)' }}>{SITE.phoneDisplay}</a>
            <br />
            ✉️ <a href={mailLink} style={{ fontWeight: 700, color: 'var(--ink)' }}>{SITE.email}</a>
            <br />
            🔗 Más información en la{' '}
            <a href={SITE.officialUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>página oficial de Immunotec</a>
          </p>
        </Reveal>
        <Reveal>
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
