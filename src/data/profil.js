// Infos perso, parcours et compétences.

export const contact = {
  email: 'bacqlouis@gmail.com',
  github: 'https://github.com/BacqLouis',
  linkedin: 'https://www.linkedin.com/in/louis-bacquet-3987063aa/',
};

// Fins de phrase qui défilent dans l'accueil : « Je cherche une alternance pour créer des… »
export const motsAccueil = [
  'créer des applis full-stack.',
  'apprendre sur le terrain.',
  'résoudre de vrais problèmes.',
  'trouver ce que j’aime vraiment.',
];

export const qualites = ['Curieux', 'Autonome', 'Ponctuel', 'Assidu', 'Communicant'];

export const chiffres = [
  { valeur: '2 ans', titre: "Animateur auprès d'ados", texte: 'Groupes de 11 à 14 ans.' },
  { valeur: '4', titre: 'Modules dans Lane Lab', texte: 'Serveur, site, connecteur, appli de bureau.' },
  { valeur: '1 nuit', titre: 'Pour le défi Decathlon', texte: "Nuit de l'Info 2026, en équipe." },
  { valeur: 'SF', titre: "Centres d'intérêt", texte: 'Science-fiction (livres, films), musculation.' },
];

// Du plus récent au plus ancien.
export const parcours = [
  { quand: "Sept. 2026 → aujourd'hui", titre: 'BUT Informatique, 2ᵉ année', ou: "IUT du Littoral Côte d'Opale", texte: 'Parcours A, spécialité développement.' },
  { quand: 'Déc. 2026', titre: "Nuit de l'Info", ou: 'Équipe « Et puis Thonpy »', texte: 'Défi Decathlon : le Produit Caméléon.' },
  { quand: '2026', titre: 'Lane Lab', ou: 'Projet perso', texte: 'Appli full-stack : site, serveur, appli de bureau.' },
  { quand: 'Juin 2024 → juin 2026', titre: 'Animateur saisonnier', ou: 'Ferques · Landrethun', texte: "Gestion et animation de groupes d'ados (11-14 ans)." },
  { quand: '2025', titre: 'Bac général', ou: 'Lycée Édouard Branly, Boulogne', texte: 'Maths, physique, maths expertes.' },
];

// Niveaux : 'avance', 'intermediaire', 'debutant', 'notions', 'apprends'
export const NIVEAUX = {
  avance: 'Avancé',
  intermediaire: 'Intermédiaire',
  debutant: 'Débutant',
  notions: 'Notions',
  apprends: "J'apprends",
};

export const competences = [
  {
    groupe: 'Front',
    liste: [
      { nom: 'HTML', niveau: 'intermediaire' },
      { nom: 'CSS', niveau: 'intermediaire' },
      { nom: 'Figma', niveau: 'intermediaire' },
      { nom: 'React', niveau: 'debutant' },
      { nom: 'TypeScript', niveau: 'debutant' },
      { nom: 'JavaScript', niveau: 'notions' },
      { nom: 'Angular', niveau: 'apprends' },
    ],
  },
  {
    groupe: 'Back & API',
    liste: [
      { nom: 'API REST', niveau: 'debutant' },
      { nom: 'PHP · Symfony', niveau: 'debutant' },
      { nom: 'Java · Spring Boot', niveau: 'debutant' },
      { nom: 'Node.js', niveau: 'notions' },
    ],
  },
  {
    groupe: 'Bases de données',
    liste: [
      { nom: 'SQL', niveau: 'intermediaire' },
      { nom: 'PostgreSQL', niveau: 'intermediaire' },
      { nom: 'Supabase', niveau: 'debutant' },
    ],
  },
  {
    groupe: 'Outils & IA',
    liste: [
      { nom: 'Agents IA', detail: 'Claude Code · Codex · GitHub Copilot · Gemini et d’autres', niveau: 'avance' },
      { nom: 'Git / GitHub', niveau: 'intermediaire' },
      { nom: 'Docker', niveau: 'debutant' },
    ],
  },
];

export const langues = 'Anglais B1 · Espagnol A2';
