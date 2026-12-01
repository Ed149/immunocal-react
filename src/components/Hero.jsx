import { PRODUCTS } from '../data/products';
import { WaButton } from './WhatsApp';

const [clasico, platinum, optimizer] = PRODUCTS;

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="pill"><i>45 años</i> de investigación en glutatión</span>
          <h1>Tu salud empieza <em>dentro de cada célula.</em></h1>
          <p className="lead">
            El estrés oxidativo está relacionado con niveles bajos de glutatión, el antioxidante maestro
            de tu cuerpo. Immunocal te ayuda a producirlo de forma natural.
          </p>
          <div className="hero-ctas">
            <WaButton message="quiero asesoría sobre Immunocal">Asesoría gratuita</WaButton>
            <a className="btn btn-ghost" href="#productos">Ver productos →</a>
          </div>
          <div className="stats">
            <div className="stat"><b>45</b><span>años de ciencia</span></div>
            <div className="stat"><b>40+</b><span>países</span></div>
            <div className="stat"><b>GRAS</b><span>clasificación FDA</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="blob" />
          <div className="hero-prod hp1"><img src={clasico.image} alt="" /></div>
          <div className="hero-prod hp2"><img src={platinum.image} alt="" /></div>
          <div className="hero-prod hp3"><img src={optimizer.image} alt="" /></div>
          <div className="float-card fc1"><span className="ico">🧬</span><span>Precursor patentado<small>de glutatión</small></span></div>
          <div className="float-card fc2"><span className="ico">🌿</span><span>100% natural<small>sin dependencia</small></span></div>
        </div>
      </div>
    </section>
  );
}
