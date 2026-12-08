import { useEffect, useState } from 'react';
import './Nav.css';

const liens = [
  { id: 'apropos', label: 'À propos' },
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'competences', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
];

/*
 * Barre de navigation + barre de progression orange en haut de page.
 * À chaque défilement on calcule :
 * - la progression (0 à 100 %) pour la barre orange ;
 * - si on a quitté le haut de page (fond de la barre plus opaque) ;
 * - la section en cours, pour souligner le bon lien.
 */
export default function Nav() {
  const [progression, setProgression] = useState(0);
  const [opaque, setOpaque] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    function auDefilement() {
      const hauteurMax = document.documentElement.scrollHeight - window.innerHeight;
      setProgression(hauteurMax > 0 ? (window.scrollY / hauteurMax) * 100 : 0);
      setOpaque(window.scrollY > 40);

      // La section active est la dernière dont le haut est passé au-dessus de 40 % de l'écran.
      let enCours = null;
      for (const lien of liens) {
        const section = document.getElementById(lien.id);
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) enCours = lien.id;
      }
      setActive(enCours);
    }
    auDefilement();
    window.addEventListener('scroll', auDefilement, { passive: true });
    return () => window.removeEventListener('scroll', auDefilement);
  }, []);

  return (
    <>
      <div className="progression" style={{ width: `${progression}%` }} />
      <nav className={`nav ${opaque ? 'opaque' : ''}`} aria-label="Navigation principale">
        <a href="#" className="logo" aria-label="Retour en haut">LB<span>.</span></a>
        <ul>
          {liens.map((lien) => (
            <li key={lien.id}>
              <a href={`#${lien.id}`} className={active === lien.id ? 'actif' : ''}>{lien.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
