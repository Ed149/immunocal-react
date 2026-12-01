import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE } from '../data/site';
import Brand from './Brand';
import { WaButton } from './WhatsApp';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <div className="wrap nav-in">
        <Brand />
        <ul className="nav-links" id="navLinks">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href={SITE.officialUrl} target="_blank" rel="noopener noreferrer" onClick={close}>
              Sitio oficial ↗
            </a>
          </li>
        </ul>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <WaButton message="vi tu página y me interesa Immunocal" aria-label="Escribir por WhatsApp">
            <span className="t">WhatsApp</span>
          </WaButton>
          <button
            className="menu-btn"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
