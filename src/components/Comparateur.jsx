import { useRef, useState } from 'react';

/*
 * Comparateur avant / après : deux images superposées.
 * L'image du dessus est « coupée » (clip-path) à la position de la poignée.
 * On déplace la poignée à la souris, au doigt, ou au clavier (flèches gauche / droite).
 */
export default function Comparateur({ avant, apres }) {
  const [position, setPosition] = useState(50); // en %, 50 = milieu
  const [glisse, setGlisse] = useState(false);
  const cadreRef = useRef(null);

  // Convertit la position du pointeur (en pixels) en pourcentage de la largeur du cadre.
  function placer(evenement) {
    const cadre = cadreRef.current.getBoundingClientRect();
    const pourcent = ((evenement.clientX - cadre.left) / cadre.width) * 100;
    setPosition(Math.min(100, Math.max(0, pourcent)));
  }

  function auClavier(evenement) {
    if (evenement.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
    if (evenement.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
  }

  return (
    <div
      ref={cadreRef}
      className="comparateur"
      style={{ '--x': `${position}%` }}
      onPointerDown={(e) => {
        setGlisse(true);
        e.currentTarget.setPointerCapture(e.pointerId); // continue de suivre même hors du cadre
        placer(e);
      }}
      onPointerMove={(e) => glisse && placer(e)}
      onPointerUp={() => setGlisse(false)}
      onKeyDown={auClavier}
      tabIndex={0}
      role="slider"
      aria-label="Comparer les deux versions de la fiche produit"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
    >
      <img src={apres.src} alt={apres.alt} draggable="false" />
      <img className="dessus" src={avant.src} alt={avant.alt} draggable="false" />
      <div className="poignee" />
      <span className="etiquette gauche">{avant.label}</span>
      <span className="etiquette droite">{apres.label}</span>
    </div>
  );
}
