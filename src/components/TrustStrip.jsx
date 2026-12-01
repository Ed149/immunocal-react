import { TRUST } from '../data/content';

export default function TrustStrip() {
  return (
    <div className="trust">
      <div className="wrap trust-in">
        {TRUST.map((t) => (
          <div className="trust-item" key={t.title}>
            {t.icon}
            <span><b>{t.title}</b>{t.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
