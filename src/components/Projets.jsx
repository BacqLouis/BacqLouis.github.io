import Reveal from './Reveal.jsx';
import Titre from './Titre.jsx';
import Comparateur from './Comparateur.jsx';
import { laneLab, cameleon, autresProjets } from '../data/projets.js';
import './Projets.css';

// Liste de pastilles de technos ; celles de `fortes` sont en cuivre.
function Stack({ technos, fortes = [] }) {
  return (
    <div className="stack">
      {technos.map((t) => (
        <span key={t} className={fortes.includes(t) ? 'forte' : ''}>{t}</span>
      ))}
    </div>
  );
}

export default function Projets() {
  return (
    <section id="projets">
      <Titre>Projets</Titre>

      {/* Lane Lab : le texte reste collé à gauche pendant que les captures défilent */}
      <article className="projet-phare">
        <div className="projet-cote">
          <Reveal className="projet-contexte">
            <img src={laneLab.icone} alt="" />{laneLab.contexte}
          </Reveal>
          <Reveal as="h3">{laneLab.titre}</Reveal>
          <Reveal as="p">{laneLab.description}</Reveal>
          <Reveal><Stack technos={laneLab.stack} fortes={laneLab.stackForte} /></Reveal>
          <Reveal className="boutons">
            <a className="btn btn-plein" href={laneLab.telechargement} target="_blank" rel="noreferrer">Télécharger l'appli</a>
          </Reveal>
        </div>
        <div className="captures">
          <Reveal as="figure" className="capture">
            <div className="overlay-duo">
              {laneLab.overlay.map((img) => <img key={img.alt} src={img.src} alt={img.alt} />)}
            </div>
            <figcaption><b>{laneLab.legendeOverlay.titre}</b> {laneLab.legendeOverlay.texte}</figcaption>
          </Reveal>
          {laneLab.captures.map((c) => (
            <Reveal as="figure" className="capture" key={c.alt}>
              <img src={c.src} alt={c.alt} />
              <figcaption><b>{c.titre}</b> {c.texte}</figcaption>
            </Reveal>
          ))}
        </div>
      </article>

      {/* Produit Caméléon : comparateur avant / après */}
      <article className="projet-phare">
        <div className="projet-cote">
          <Reveal className="projet-contexte">{cameleon.contexte}</Reveal>
          <Reveal as="h3">{cameleon.titre}</Reveal>
          <Reveal as="p">{cameleon.description} <b>Fais glisser l'image →</b></Reveal>
          <Reveal><Stack technos={cameleon.stack} fortes={cameleon.stackForte} /></Reveal>
          <Reveal className="boutons">
            <a className="btn btn-plein" href={cameleon.lien} target="_blank" rel="noreferrer">Essayer la fiche</a>
          </Reveal>
        </div>
        <Reveal>
          <Comparateur avant={cameleon.avant} apres={cameleon.apres} />
        </Reveal>
      </article>

      {/* Les autres projets en fiches papier ; une fiche avec un lien devient cliquable */}
      <div className="cartes">
        {autresProjets.map((p) => {
          const contenu = (
            <>
              {p.image && <div className="carte-image"><img src={p.image} alt={p.titre} /></div>}
              {p.visuel?.type === 'titre' && <div className="carte-image carte-titre">{p.visuel.texte}</div>}
              {p.visuel?.type === 'terminal' && (
                <div className="carte-image carte-terminal" aria-hidden="true">
                  {p.visuel.lignes.map((l) => <div key={l}>{l}</div>)}
                </div>
              )}
              <span className="carte-annee">{p.annee}</span>
              <h4>{p.titre}</h4>
              <p>{p.texte} {p.lien && <b className="carte-lien">Voir le site ↗</b>}</p>
              <Stack technos={p.stack} />
            </>
          );
          return p.lien ? (
            <Reveal as="a" key={p.titre} className="carte papier scotch" href={p.lien} target="_blank" rel="noreferrer">{contenu}</Reveal>
          ) : (
            <Reveal key={p.titre} className="carte papier scotch">{contenu}</Reveal>
          );
        })}
      </div>
    </section>
  );
}
