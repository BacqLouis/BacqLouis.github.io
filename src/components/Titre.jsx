import Reveal from './Reveal.jsx';

// Titre de section, avec un trait cuivre « fait main » dessous qui se dessine quand il apparaît.
// Le dessin du trait est fait en CSS (.titre path dans index.css).
export default function Titre({ children }) {
  return (
    <Reveal as="h2" className="titre">
      {children}
      <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 12 C 60 2, 120 16, 180 8 S 280 4, 298 10" />
      </svg>
    </Reveal>
  );
}
