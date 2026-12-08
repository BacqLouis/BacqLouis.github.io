import Nav from './components/Nav.jsx';
import Accueil from './components/Accueil.jsx';
import Bande from './components/Bande.jsx';
import APropos from './components/APropos.jsx';
import Projets from './components/Projets.jsx';
import Parcours from './components/Parcours.jsx';
import Competences from './components/Competences.jsx';
import Contact from './components/Contact.jsx';

// La page entière : chaque section est un composant dans src/components/.
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Accueil />
        <Bande />
        <APropos />
        <Projets />
        <Parcours />
        <Competences />
        <Contact />
      </main>
      <footer className="pied">
        <span>© 2026 Louis Bacquet</span>
        <span>Fait avec React + Vite</span>
      </footer>
    </>
  );
}
