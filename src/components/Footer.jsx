import { SITE, mailLink, telLink } from '../data/site';
import Brand from './Brand';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <Brand dark />
          <div>
            WhatsApp / Tel: <a href={telLink}>{SITE.phoneDisplay}</a>
            <br />
            Correo: <a href={mailLink}>{SITE.email}</a>
            <br />
            Tienda: <a href={SITE.shopUrl} target="_blank" rel="noopener noreferrer">Comprar en línea ↗</a>
            <br />
            Página oficial: <a href={SITE.officialUrl} target="_blank" rel="noopener noreferrer">{SITE.officialLabel}</a>
            <br />
            🇲🇽 🇺🇸 🇨🇦 · ¡Tu salud es primero!
          </div>
        </div>
        <p className="disclaimer">
          © {year} {SITE.consultant} · Distribuidor independiente de Immunotec. Este sitio no es el sitio oficial de
          Immunotec. Immunocal es un suplemento alimenticio; no es un medicamento y no está destinado a diagnosticar,
          tratar, curar ni prevenir ninguna enfermedad. Los testimonios son experiencias individuales y los
          resultados pueden variar. Consulta a tu médico.
        </p>
      </div>
    </footer>
  );
}
