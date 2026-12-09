import Reveal from './Reveal.jsx';
import { contact } from '../data/profil.js';
import './Contact.css';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <Reveal as="h2">On travaille<br /><span>ensemble&nbsp;?</span></Reveal>
      <p>Disponible immédiatement · Côte d'Opale → Lille</p>
      <div className="boutons contact-boutons">
        <a className="btn btn-plein" href={`mailto:${contact.email}`}>{contact.email}</a>
        <a className="btn btn-contour" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn btn-contour" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  );
}
