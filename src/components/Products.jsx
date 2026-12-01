import { useRef, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { SITE } from '../data/site';
import CompareTable from './CompareTable';
import Reveal from './Reveal';
import Synergy from './Synergy';
import { WaButton } from './WhatsApp';

function ProductPanel({ product: p }) {
  return (
    <article className={`panel th-${p.theme}`} role="tabpanel" id={`p-${p.id}`} aria-labelledby={`t-${p.id}`}>
      <div className="p-visual">
        <span className="p-tag">{p.tag}</span>
        {p.best && <span className="p-best">{p.best}</span>}
        <img src={p.image} alt={p.alt} loading="lazy" />
      </div>
      <div className="p-info">
        <span className="kicker">{p.kicker}</span>
        <h3>{p.name}</h3>
        <p className="desc">{p.description}</p>
        <div className="benefits">
          {p.benefits.map(([icon, text]) => (
            <div className="benefit" key={text}><span className="bi">{icon}</span>{text}</div>
          ))}
        </div>
        <div className="ideal">🎯<span><b>Ideal para:</b> {p.idealFor}</span></div>
        <div className="p-ctas">
          <WaButton message={p.message}>{p.cta}</WaButton>

        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  // Navegación accesible con flechas entre pestañas
  const onKeyDown = (e, i) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    const next = (i + dir + PRODUCTS.length) % PRODUCTS.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="products" id="productos">
      <div className="wrap">
        <Reveal className="center">
          <span className="eyebrow">Nuestros productos estrella</span>
          <h2 className="h2">Tres fórmulas. Una misión: tu salud.</h2>
          <p className="lead">Cada producto cubre una necesidad específica. Combínalos para obtener resultados superiores.</p>
        </Reveal>

        <div className="center">
          <div className="tabs" role="tablist" aria-label="Productos">
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => (tabRefs.current[i] = el)}
                className="tab"
                role="tab"
                id={`t-${p.id}`}
                aria-controls={`p-${p.id}`}
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span className="dot" style={{ background: p.dot }} />
                {p.tab}
              </button>
            ))}
          </div>
        </div>

        {/* key fuerza el re-montaje para repetir la animación al cambiar de pestaña */}
        <ProductPanel key={PRODUCTS[active].id} product={PRODUCTS[active]} />

        <Reveal className="shop-strip">
          <p>
            ¿Ya sabes cuál es el mejor para ti? Compra directo en mi tienda Immunotec.
            <small>Paquetes y precios oficiales · Pago seguro en immunotec.com</small>
          </p>
          <a className="btn btn-shop" href={SITE.shopUrl} target="_blank" rel="noopener noreferrer">🛒 Ir a la tienda ↗</a>
        </Reveal>

        <CompareTable />
        <Synergy />
      </div>
    </section>
  );
}
