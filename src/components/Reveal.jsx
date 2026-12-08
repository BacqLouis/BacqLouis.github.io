import { useEffect, useRef, useState } from 'react';

/*
 * Fait apparaître son contenu en fondu quand il arrive à l'écran.
 *
 * Comment ça marche :
 * - useRef garde une référence vers l'élément HTML.
 * - IntersectionObserver est une API du navigateur qui prévient quand cet élément devient visible.
 * - À ce moment-là on passe `visible` à true : la classe CSS « in » est ajoutée
 *   et c'est le CSS (.reveal / .reveal.in dans index.css) qui fait l'animation.
 *
 * `as` permet de choisir la balise : <Reveal as="h2">, <Reveal as="p">…
 */
export default function Reveal({ as: Balise = 'div', className = '', children, ...autres }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVisible(true);
          observateur.disconnect(); // une seule fois suffit
        }
      },
      { threshold: 0.15 }, // déclenche quand 15 % de l'élément est visible
    );
    observateur.observe(ref.current);
    return () => observateur.disconnect(); // nettoyage si le composant disparaît
  }, []);

  return (
    <Balise ref={ref} className={`reveal ${visible ? 'in' : ''} ${className}`} {...autres}>
      {children}
    </Balise>
  );
}
