import { SITE, initial } from '../data/site';

export default function Brand({ dark = false }) {
  return (
    <a href="#inicio" className="brand" aria-label="Inicio">
      <span className="brand-mark">{initial}</span>
      <span className="brand-txt">
        <b>{SITE.consultant}</b>
        <small style={dark ? { color: '#8a97b3' } : undefined}>{SITE.role}</small>
      </span>
    </a>
  );
}
