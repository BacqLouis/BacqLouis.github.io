import Reveal from './Reveal.jsx';
import Titre from './Titre.jsx';
import { competences, NIVEAUX, langues } from '../data/profil.js';
import './Competences.css';

export default function Competences() {
  return (
    <section id="competences">
      <Titre>Compétences</Titre>
      <div className="groupes">
        {competences.map((g) => (
          <Reveal key={g.groupe} className="groupe">
            <h4>{g.groupe}</h4>
            <ul>
              {g.liste.map((c) => (
                <li key={c.nom}>
                  <span>
                    {c.nom}
                    {c.detail && <span className="detail">{c.detail}</span>}
                  </span>
                  <small className={`niveau ${c.niveau}`}>{NIVEAUX[c.niveau]}</small>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <Reveal as="p" className="langues"><b>Langues</b>{langues}</Reveal>

      <Reveal className="methode-ia">
        <div className="methode-ia-sigle">IA</div>
        <div>
          <h4>Comment je bosse avec des agents</h4>
          <p>
            Je découpe le travail en tâches, je les confie à des agents, puis je relis et je teste tout.
            Le code que je ne comprends pas, je le fais expliquer avant de le garder.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
