import { useEffect, useRef } from 'react';
import { qualites } from '../data/profil.js';
import './Bande.css';

/*
 * Bande cuivre avec les qualités, qui défile en continu.
 * Elle va vers la gauche quand on descend, vers la droite quand on remonte.
 *
 * Pourquoi useRef et pas useState ici :
 * la position change 60 fois par seconde. Avec useState, React redessinerait
 * le composant à chaque image. Avec useRef, on modifie directement le style
 * de l'élément, sans redessiner : c'est beaucoup plus léger.
 */
export default function Bande() {
  const ligneRef = useRef(null);

  useEffect(() => {
    // Si la personne a demandé moins d'animations, la bande reste immobile.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let position = 0;
    let sens = -1; // -1 = vers la gauche
    let dernierScroll = window.scrollY;
    let animation;

    function auDefilement() {
      sens = window.scrollY > dernierScroll ? -1 : 1;
      dernierScroll = window.scrollY;
    }

    // requestAnimationFrame appelle `boucle` à chaque image affichée par l'écran.
    function boucle() {
      const ligne = ligneRef.current;
      const largeurUneCopie = ligne.scrollWidth / 3; // le texte est répété 3 fois
      position += sens * 0.6;
      // Quand une copie entière est sortie, on recale : comme les copies sont identiques, ça ne se voit pas.
      if (position < -largeurUneCopie) position += largeurUneCopie;
      if (position > 0) position -= largeurUneCopie;
      ligne.style.transform = `translateX(${position}px)`;
      animation = requestAnimationFrame(boucle);
    }

    window.addEventListener('scroll', auDefilement, { passive: true });
    animation = requestAnimationFrame(boucle);
    return () => {
      window.removeEventListener('scroll', auDefilement);
      cancelAnimationFrame(animation);
    };
  }, []);

  const copies = [0, 1, 2];
  return (
    <div className="bande" aria-label={`Qualités : ${qualites.join(', ')}`}>
      <div className="bande-ligne" ref={ligneRef} aria-hidden="true">
        {copies.map((copie) =>
          qualites.map((q) => (
            <span key={`${copie}-${q}`}>{q}<i>/</i></span>
          )),
        )}
      </div>
    </div>
  );
}
