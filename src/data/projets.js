// Tous les textes des projets sont ici : pour changer une phrase, pas besoin de toucher aux composants.
import lanelabIcon from '../assets/lanelab-icon.png';
import overlayDragon from '../assets/lanelab-overlay-dragon.png';
import overlayBack from '../assets/lanelab-overlay-back.png';
import preparer from '../assets/lanelab-preparer.jpg';
import plan from '../assets/lanelab-plan.jpg';
import decatChaussettes from '../assets/decat-chaussettes.jpg';
import decatVelo from '../assets/decat-velo.jpg';
import sowAccueil from '../assets/sow-accueil.jpg';
import fullaiAccueil from '../assets/fullai-accueil.jpg';

export const laneLab = {
  icone: lanelabIcon,
  contexte: 'Projet perso · 2026',
  titre: 'Lane Lab',
  description:
    "Une appli qui me coache en direct sur League of Legends : farm face à l'adversaire, moment pour rentrer à la base, objectifs à venir. Elle s'affiche par-dessus le jeu.",
  stack: ['React', 'TypeScript', 'Next.js', 'Node · Fastify', 'Electron', 'Supabase', 'API Riot'],
  stackForte: ['React', 'TypeScript'],
  telechargement: 'https://github.com/BacqLouis/lane-lab/releases/latest',
  overlay: [
    { src: overlayDragon, alt: 'Overlay Lane Lab : alerte dragon et back disponible' },
    { src: overlayBack, alt: 'Overlay Lane Lab : farm et prochain achat' },
  ],
  captures: [
    { src: preparer, alt: 'Lane Lab : préparer une partie', titre: 'Avant la partie.', texte: 'La page se remplit seule pendant la sélection des champions.' },
    { src: plan, alt: 'Lane Lab : runes et plan de jeu', titre: 'Le plan.', texte: 'Runes, compo adverse et plan de jeu pour le matchup.' },
  ],
  legendeOverlay: { titre: 'En jeu.', texte: "Overlay par-dessus le jeu : farm, écart avec l'adversaire, objectifs, prochain achat." },
};

export const cameleon = {
  contexte: "Nuit de l'Info · déc. 2026",
  titre: 'Produit Caméléon',
  description:
    "Défi Decathlon : une fiche produit qui passe des chaussettes au vélo gravel et s'adapte au niveau du client.",
  stack: ['JavaScript', 'HTML', 'CSS', 'Accessibilité'],
  stackForte: ['JavaScript'],
  lien: 'https://et-puis-thonpy.jrcan.dev/decathlon.html',
  avant: { src: decatChaussettes, alt: 'Fiche produit chaussettes', label: 'Chaussettes · 1,26 €' },
  apres: { src: decatVelo, alt: 'Fiche produit vélo gravel', label: 'Vélo gravel · 1 149,99 €' },
};

export const autresProjets = [
  {
    annee: '2025-2026 · BUT',
    titre: "L'Ombre de la Guerre",
    texte: 'Site sur le jeu Shadow of War : cahier des charges, maquettes Figma, intégration HTML/CSS.',
    stack: ['Figma', 'HTML', 'CSS'],
    image: sowAccueil,
    lien: 'https://projets.jrcan.dev/Shadow-of-Wars/',
  },
  {
    annee: '2025-2026 · BUT',
    titre: 'Site événementiel « Full AI »',
    texte: 'Site entièrement codé par des agents IA. Projet de groupe (4 pers.).',
    stack: ['Agents IA', 'Web'],
    image: fullaiAccueil,
    lien: 'https://rassemblement-ia.jrcan.dev/conference-ia-2026/',
  },
  {
    annee: 'BUT · en binôme',
    titre: 'Jeu textuel en C',
    texte: 'Architecture, mécaniques du jeu et interactions, codées à la main.',
    stack: ['C'],
    // pas de capture : un faux terminal, puisque le jeu se joue dans le terminal
    visuel: { type: 'terminal', lignes: ['> Tu entres dans la salle.', '> Que fais-tu ?', '> _'] },
  },
];
