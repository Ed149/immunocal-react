import { useState } from 'react';
import { VIDEOS } from '../data/content';
import Reveal from './Reveal';

/** Muestra la miniatura y solo carga el reproductor de YouTube al hacer clic (página más rápida). */
function VideoCard({ id, title }) {
  const [playing, setPlaying] = useState(false);
  return (
    <Reveal className="vid">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button aria-label={`Reproducir: ${title}`} onClick={() => setPlaying(true)}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="shade" />
          <span className="play" />
          <span className="cap">{title}</span>
        </button>
      )}
    </Reveal>
  );
}

export default function Videos() {
  return (
    <section className="videos" id="videos">
      <div className="wrap">
        <Reveal className="center">
          <span className="eyebrow">Escucha a los expertos</span>
          <h2 className="h2">Médicos y atletas hablan de Immunocal</h2>
        </Reveal>
        <div className="vid-row">
          {VIDEOS.map((v) => <VideoCard key={v.id} {...v} />)}
        </div>
      </div>
    </section>
  );
}
