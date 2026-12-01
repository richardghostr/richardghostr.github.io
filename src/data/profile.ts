/** Informations de profil, alignées sur le CV. */

export const profile = {
  name: 'Richard Kuete Tiomela',
  firstName: 'Richard',
  role: 'Élève ingénieur Data & IA',
  school: 'ESILV',
  email: 'richardtiomela4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/richard-kuete-tiomela-a2a701288/',
  github: 'https://github.com/richardghostr',
  cv: '/cv/CV_Richard_Kuete_Tiomela.pdf',
  availability: 'Stage de 4 mois minimum à partir d’avril 2027',
  location: 'Île-de-France, mobile',
  site: 'https://richardghostr.github.io',
};

export interface Experience {
  period: string;
  start: string;
  org: string;
  place: string;
  role: string;
  learned: string;
  points: string[];
}

export const experiences: Experience[] = [
  {
    period: 'Juin – sept. 2025',
    start: '2025-06',
    org: 'Divine-Art Corporation',
    place: 'Cameroun',
    role: 'Stagiaire Data Scientist',
    learned: 'Un modèle ne vaut que si l’équipe s’en sert.',
    points: [
      'Fiabilisation des données de 4 sources (commercial, ventes…) pour obtenir des analyses exploitables.',
      'Conception et comparaison de 4 modèles de prévision des ventes afin de retenir le plus fiable.',
      'Reporting mensuel automatisé : préparation réduite d’une demi-journée à 1 heure.',
      'Tableaux de bord utilisés au quotidien par les services commercial et client.',
    ],
  },
  {
    period: 'Juil. – sept. 2023',
    start: '2023-07',
    org: 'TEEKA-Sarl',
    place: 'Cameroun',
    role: 'Stagiaire Data Analyst',
    learned: 'Rendre les chiffres lisibles pour ceux qui décident.',
    points: [
      'Conception de 4 tableaux de bord de pilotage (RH, direction, ventes, objectifs globaux).',
      'Automatisation de 2 rapports hebdomadaires, auparavant préparés à la main.',
      'Extraction et analyse des données de l’entreprise avec SQL et Python.',
    ],
  },
];

export const education = [
  {
    period: '2025 – aujourd’hui',
    school: 'ESILV, école d’ingénieurs',
    place: 'Paris La Défense',
    detail:
      '4e année (M1), majeure Data & IA, parcours IA générative. Cursus entièrement en anglais : machine learning, deep learning, IA générative, NLP, MLOps, probabilités avancées.',
  },
  {
    period: '2023 – 2025',
    school: 'Institut Universitaire de la Côte',
    place: 'Douala, Cameroun',
    detail: 'Classes préparatoires intégrées.',
  },
];

export const certifications = [
  { issuer: 'IBM', title: 'AI Fundamentals: Foundations for Understanding AI', date: 'nov. 2026' },
  { issuer: 'IBM', title: 'Data Fundamentals', date: 'oct. 2026' },
  { issuer: 'DataCamp', title: 'Understanding Data Engineering', date: '' },
  { issuer: 'Microsoft', title: 'Commencer à créer avec Power BI', date: '' },
  { issuer: 'Educative', title: 'Machine Learning with NumPy, pandas, scikit-learn', date: 'janv. 2026' },
  { issuer: 'Udemy', title: 'Python pour la POO · Git & GitHub', date: 'janv.–févr. 2026' },
];

export const languages = [
  { name: 'Français', level: 'langue maternelle' },
  { name: 'Anglais', level: 'B1/B2, cursus suivi en anglais' },
  { name: 'Chinois', level: 'notions' },
];
