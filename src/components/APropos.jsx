import Reveal from './Reveal.jsx';
import Titre from './Titre.jsx';
import { chiffres } from '../data/profil.js';
import './APropos.css';

export default function APropos() {
  return (
    <section id="apropos">
      <Titre>À propos</Titre>
      <div className="apropos">
        <Reveal as="p" className="apropos-phrase">
          J'apprends <em>en construisant</em> : quand un outil me manque, je le code. Je travaille avec
          des <em>agents IA</em> : je décide, ils écrivent, je relis et je teste.
        </Reveal>
        <div className="chiffres">
          {chiffres.map((c) => (
            <Reveal key={c.titre} className="chiffre papier">
              <b>{c.valeur}</b>
              <p><strong>{c.titre}</strong>{c.texte}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
