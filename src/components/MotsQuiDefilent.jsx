import { useEffect, useState } from 'react';

/*
 * Fin de phrase qui change toute seule : « outils web. » → « applis full-stack. » → …
 *
 * Les mots sont empilés en colonne dans une petite « fenêtre » qui n'en montre qu'un.
 * Toutes les 2,4 s on fait glisser la colonne d'un cran vers le haut (translateY).
 *
 * L'astuce pour boucler sans saut : on ajoute une copie du premier mot à la fin.
 * Quand on arrive sur cette copie, on revient au vrai premier mot sans animation :
 * à l'œil c'est le même mot, donc on ne voit rien.
 */
export default function MotsQuiDefilent({ mots, delai = 2400 }) {
  // index = mot affiché ; anime = faut-il animer le prochain déplacement ?
  const [etat, setEtat] = useState({ index: 0, anime: true });

  useEffect(() => {
    const minuteur = setInterval(() => {
      setEtat((e) =>
        e.index >= mots.length
          ? { index: 0, anime: false } // sécurité si l'onglet était en arrière-plan
          : { index: e.index + 1, anime: true },
      );
    }, delai);
    return () => clearInterval(minuteur);
  }, [delai, mots.length]);

  // Appelé par le navigateur à la fin de chaque glissement.
  function finDuGlissement(evenement) {
    if (evenement.target !== evenement.currentTarget) return;
    if (etat.index === mots.length) setEtat({ index: 0, anime: false });
  }

  return (
    <span className="mots-fenetre">
      <span
        className="mots-colonne"
        style={{
          transform: `translateY(${-etat.index * 1.25}em)`,
          transition: etat.anime ? 'transform .6s cubic-bezier(.7, 0, .2, 1)' : 'none',
        }}
        onTransitionEnd={finDuGlissement}
      >
        {[...mots, mots[0]].map((mot, i) => (
          <span key={i} aria-hidden={i !== etat.index % mots.length}>{mot}</span>
        ))}
      </span>
    </span>
  );
}
