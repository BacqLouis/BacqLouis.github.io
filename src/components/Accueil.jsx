import Reveal from './Reveal.jsx';
import MotsQuiDefilent from './MotsQuiDefilent.jsx';
import { motsAccueil } from '../data/profil.js';
import photo from '../assets/photo-cv.jpg';
import './Accueil.css';

export default function Accueil() {
  return (
    <header className="accueil">
      <div>
        <Reveal as="p" className="salut">Salut, moi c'est</Reveal>
        <Reveal as="h1">Louis<br />Bacquet</Reveal>
        <Reveal className="phrase">
          <span>Je cherche une alternance pour créer des</span>
          <MotsQuiDefilent mots={motsAccueil} />
        </Reveal>
        <Reveal as="p" className="intro">
          En 2<sup>e</sup> année de <b>BUT Informatique</b> à l'IUT du Littoral. J'ai codé une appli qui
          me coache en direct sur League of Legends, et je travaille avec des <b>agents IA</b> au quotidien.
        </Reveal>
        <Reveal className="boutons accueil-boutons">
          <a className="btn btn-plein" href="#projets">
            Voir mes projets
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
          <a className="btn btn-contour" href="#contact">Me contacter</a>
        </Reveal>
      </div>

      <Reveal className="portrait">
        <div className="arche-ombre" />
        <div className="arche"><img src={photo} alt="Photo de Louis Bacquet" /></div>
        <div className="autocollant">
          <span className="point-vert" />Dispo pour une alternance
          <small>Côte d'Opale → Lille · permis B</small>
        </div>
      </Reveal>
    </header>
  );
}
