import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import Titre from './Titre.jsx';
import { parcours } from '../data/profil.js';
import './Parcours.css';

/*
 * Frise du parcours : une ligne cuivre se remplit au fil du défilement,
 * et chaque étape s'allume quand la ligne l'atteint.
 *
 * À chaque défilement on regarde où se trouve la frise dans l'écran :
 * le « point de lecture » est fixé à 60 % de la hauteur de l'écran.
 */
export default function Parcours() {
  const friseRef = useRef(null);
  const etapesRef = useRef([]);
  const [remplissage, setRemplissage] = useState(0); // en pixels
  const [allumees, setAllumees] = useState(0); // nombre d'étapes allumées

  useEffect(() => {
    function auDefilement() {
      const pointDeLecture = window.innerHeight * 0.6;
      const frise = friseRef.current.getBoundingClientRect();
      const avance = Math.min(frise.height, Math.max(0, pointDeLecture - frise.top));
      setRemplissage(avance);
      setAllumees(etapesRef.current.filter((el) => el && el.getBoundingClientRect().top < pointDeLecture).length);
    }
    auDefilement();
    window.addEventListener('scroll', auDefilement, { passive: true });
    window.addEventListener('resize', auDefilement);
    return () => {
      window.removeEventListener('scroll', auDefilement);
      window.removeEventListener('resize', auDefilement);
    };
  }, []);

  return (
    <section id="parcours">
      <Titre>Parcours</Titre>
      <div className="frise" ref={friseRef}>
        <div className="frise-rail" />
        <div className="frise-remplie" style={{ height: remplissage }} />
        {parcours.map((etape, i) => (
          <div key={etape.titre} ref={(el) => (etapesRef.current[i] = el)}>
            <Reveal className={`etape ${i < allumees ? 'allumee' : ''}`}>
              <div className="etape-quand">{etape.quand}</div>
              <h4>{etape.titre}</h4>
              <div className="etape-ou">{etape.ou}</div>
              <p>{etape.texte}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
