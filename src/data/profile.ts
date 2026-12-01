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

export type CertDomain = 'ia-data' | 'dev' | 'pro';

export interface Certification {
  issuer: string;
  title: string;
  date: string;
  /** Tri chronologique (AAAA-MM). */
  sort: string;
  domain: CertDomain;
  /** Lien de vérification du certificat, quand il existe. */
  url?: string;
}

/** Certifications issues du profil LinkedIn et du CV. */
export const certifications: Certification[] = [
  { issuer: 'IBM', title: 'AI Fundamentals: Foundations for Understanding AI', date: 'nov. 2026', sort: '2026-11', domain: 'ia-data', url: 'https://www.credly.com/go/9J2thCE8' },
  { issuer: 'Udemy', title: 'Python pour la Data Science et le Machine Learning : A à Z', date: 'nov. 2026', sort: '2026-11', domain: 'ia-data', url: 'https://ude.my/UC-c99cb6b2-23a9-49e9-8212-cb2071daafe4' },
  { issuer: 'IBM', title: 'Data Fundamentals', date: 'oct. 2026', sort: '2026-10', domain: 'ia-data', url: 'https://www.credly.com/badges/303192bb-0154-46f9-b379-fde2611c77da' },
  { issuer: 'Educative', title: 'Machine Learning with NumPy, pandas, scikit-learn, and More', date: 'janv. 2026', sort: '2026-01', domain: 'ia-data', url: 'https://www.educative.io/verify-certificate/Zw2O7N9lBxBSxP9WMgDZEOCMVPRmnN09qhV' },
  { issuer: 'DataCamp', title: 'Understanding Data Engineering', date: '', sort: '2025-12', domain: 'ia-data' },
  { issuer: 'Microsoft', title: 'Commencer à créer avec Power BI', date: '', sort: '2025-12', domain: 'ia-data' },
  { issuer: 'Educative', title: 'Learn Python', date: 'janv. 2026', sort: '2026-01', domain: 'dev', url: 'https://www.educative.io/verify-certificate/xGD3yRSB90zAz3pN6FA4W0xLgkNZuE' },
  { issuer: 'Udemy', title: 'Python pour la POO : programmation orientée objet', date: 'janv. 2026', sort: '2026-01', domain: 'dev', url: 'https://ude.my/UC-b4e6c1e1-5bd2-4e78-9de7-32120fc54dcd' },
  { issuer: 'Udemy', title: 'Git & GitHub for Beginners: From Start to Star', date: 'févr. 2026', sort: '2026-02', domain: 'dev', url: 'https://ude.my/UC-b7f66a9a-8bae-4493-ac81-19c4dfbae315' },
  { issuer: 'Educative', title: 'Learn HTML, CSS, and JavaScript from Scratch', date: 'févr. 2026', sort: '2026-02', domain: 'dev', url: 'https://www.educative.io/verify-certificate/El5jyzfng29mz8LE7UyLQkKYx8JOfG' },
  { issuer: 'Udemy', title: 'PHP Essentials: Deep dive into the Principles of PHP', date: 'févr. 2026', sort: '2026-02', domain: 'dev', url: 'https://www.udemy.com/certificate/UC-7d88b33e-2d4b-4f65-a300-b163029d9e18/' },
  { issuer: 'My Job Glasses', title: 'La pratique du réseau professionnel', date: 'oct. 2026', sort: '2026-10', domain: 'pro' },
];

export const languages = [
  { name: 'Français', level: 'langue maternelle' },
  { name: 'Anglais', level: 'B1/B2, cursus suivi en anglais' },
  { name: 'Chinois', level: 'notions' },
];
