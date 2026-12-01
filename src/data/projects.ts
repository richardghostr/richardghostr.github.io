/**
 * Métadonnées éditoriales des projets.
 * Le contenu (description, architecture, résultats, limites) vient des fiches
 * Markdown de `src/content/projets/` : ce fichier ne fait que les classer et
 * choisir ce qui est mis en avant. Chaque slug doit correspondre à une fiche.
 */

export type CategoryId = 'data-eng' | 'ml' | 'ai' | 'analysis' | 'software';

export interface Category {
  id: CategoryId;
  label: string;
  short: string;
  /** Couleur de la catégorie (carte latente, pastilles). */
  color: string;
  intro: string;
}

export const categories: Category[] = [
  {
    id: 'ml',
    label: 'Machine Learning',
    short: 'ML',
    color: '#5ec8f2',
    intro: 'Modèles supervisés évalués avec des protocoles qui évitent les fuites de données.',
  },
  {
    id: 'ai',
    label: 'Intelligence artificielle',
    short: 'IA',
    color: '#b79cff',
    intro: 'Modèles génératifs, vision par ordinateur et recherche adversariale.',
  },
  {
    id: 'data-eng',
    label: 'Data Engineering',
    short: 'DE',
    color: '#7fd8a6',
    intro: 'Pipelines de collecte, d’enrichissement et de contrôle qualité.',
  },
  {
    id: 'analysis',
    label: 'Analyse & visualisation',
    short: 'DA',
    color: '#f2b45e',
    intro: 'Analyses exploratoires de grande ampleur restituées dans des tableaux de bord.',
  },
  {
    id: 'software',
    label: 'Développement logiciel',
    short: 'DEV',
    color: '#f28b82',
    intro: 'Applications métier, plateformes web et architectures distribuées.',
  },
];

export interface Figure {
  src: string;
  alt: string;
  caption: string;
  /** Fond clair : la figure est posée sur une surface claire. */
  light?: boolean;
}

export interface ProjectMeta {
  slug: string;
  category: CategoryId;
  featured?: boolean;
  /** Chiffre clé affiché sur la carte, toujours tiré de la fiche. */
  metric?: { value: string; label: string };
  /** Contexte de réalisation quand la fiche le précise. */
  team?: string;
  figures?: Figure[];
  /** Démo interactive disponible sur la page du projet. */
  demo?: 'tictactoe';
}

export const projectMeta: ProjectMeta[] = [
  // ---------- Analyse & visualisation ----------
  {
    slug: 'accidents-route-france',
    category: 'analysis',
    featured: true,
    team: 'Projet d’équipe ESILV · chef d’équipe',
    metric: { value: '382 721', label: 'accidents corporels analysés (2019–2025)' },
  },
  // ---------- Machine Learning ----------
  {
    slug: 'scoring-risque-credit',
    category: 'ml',
    featured: true,
    team: 'Projet d’équipe ESILV · module AutoML',
    metric: { value: '589 249', label: 'prêts Lending Club, séparation temporelle' },
    figures: [
      {
        src: '/figures/fig03_default_rate_by_grade.webp',
        alt: 'Diagramme en barres du taux de défaut par grade Lending Club, de 5 % pour le grade A à 40 % pour le grade G.',
        caption: 'Taux de défaut par grade : l’ordre que tout modèle doit battre. Figure du dépôt d’équipe.',
        light: true,
      },
      {
        src: '/figures/fig01_volume_and_default_by_vintage.webp',
        alt: 'Volume de prêts et taux de défaut par millésime d’émission.',
        caption: 'Volume et défaut par millésime, base du découpage temporel. Figure du dépôt d’équipe.',
        light: true,
      },
    ],
  },
  {
    slug: 'parkinson-score-prediction',
    category: 'ml',
    featured: true,
    metric: { value: '3,43', label: 'RMSE en GroupKFold par patient (baseline : 16,50)' },
    figures: [
      {
        src: '/figures/figure4_score_evolution.webp',
        alt: 'Évolution du score moteur d’un patient selon l’âge, mesures avec et sans traitement.',
        caption: 'Évolution du score moteur d’un patient, figure d’analyse du dépôt.',
        light: true,
      },
    ],
  },
  {
    slug: 'prevision-ventes',
    category: 'ml',
    featured: true,
    metric: { value: '11,2 %', label: 'MAPE XGBoost sur un horizon de 14 jours' },
  },
  {
    slug: 'prediction-prix-airbnb',
    category: 'ml',
    metric: { value: '0,391', label: 'RMSE de validation sur le log du prix' },
  },
  {
    slug: 'prediction-resultats-ligue-1',
    category: 'ml',
    metric: { value: '0,67', label: 'accuracy sur 306 matchs de test' },
  },
  // ---------- Intelligence artificielle ----------
  {
    slug: 'reconstruction-generative-donnees',
    category: 'ai',
    featured: true,
    metric: { value: '0,90', label: 'fraction récupérée par diffusion (Quijote)' },
  },
  {
    slug: 'unguealhealth',
    category: 'ai',
    metric: { value: 'Grad-CAM', label: 'classification d’images explicable, prototype' },
  },
  {
    slug: 'ultimate-tic-tac-toe',
    category: 'ai',
    metric: { value: 'α-β', label: 'Minimax avec élagage et approfondissement itératif' },
    demo: 'tictactoe',
    figures: [
      {
        src: '/figures/tictactoe_roadmap.svg',
        alt: 'Feuille de route en cinq étapes : modélisation de l’état, moteur de règles, interface texte, IA Minimax alpha-bêta, tests.',
        caption: 'Feuille de route du moteur, schéma du dépôt.',
      },
    ],
  },
  // ---------- Data Engineering ----------
  {
    slug: 'document-quality-monitor',
    category: 'data-eng',
    metric: { value: 'ETL', label: 'anomalies, score de conformité et rapports' },
  },
  {
    slug: 'veille-cve-anssi',
    category: 'data-eng',
    metric: { value: 'CVSS · EPSS', label: 'priorisation des alertes de vulnérabilités' },
  },
  {
    slug: 'veille-cve-streamlit',
    category: 'data-eng',
    metric: { value: 'RSS → CVE', label: 'collecte, enrichissement et dashboard' },
  },
  // ---------- Développement logiciel ----------
  {
    slug: 'kubebudget',
    category: 'software',
    featured: true,
    metric: { value: '5', label: 'microservices reliés par RabbitMQ' },
    figures: [
      {
        src: '/figures/kubebudget_architecture_overview.svg',
        alt: 'Architecture : clients, passerelle API, cinq microservices, broker RabbitMQ, PostgreSQL par service, Prometheus, Grafana et ELK.',
        caption: 'Vue d’ensemble de l’architecture, schéma du dépôt.',
      },
    ],
  },
  { slug: 'alterdune', category: 'software', team: 'Projet en binôme', metric: { value: 'C++17', label: 'RPG au tour par tour, interface Qt Quick' } },
  { slug: 'divine-art-corporation', category: 'software', metric: { value: 'PDF · Excel', label: 'facturation et reporting intégrés' } },
  { slug: 'ecommerce-mern', category: 'software', metric: { value: 'MERN', label: 'boutique React, API Express, MongoDB' } },
  { slug: 'exam-platform', category: 'software', metric: { value: '3 rôles', label: 'enseignant, étudiant, administration' } },
  { slug: 'ist-mad', category: 'software', metric: { value: 'FR · EN', label: 'site institutionnel et back-office' } },
  { slug: 'printmanager', category: 'software', metric: { value: 'SNMP', label: 'suivi de parc et consommables' } },
  { slug: 'le-gastronome', category: 'software', metric: { value: 'AJAX', label: 'commandes, panier et réservations' } },
  { slug: 'laverie-auto', category: 'software', metric: { value: '2 rôles', label: 'opérations, commissions et statistiques' } },
  { slug: 'ma-chambre', category: 'software', metric: { value: 'PDO', label: 'contrats, paiements et relevés' } },
  { slug: 'suivi-stagiaires', category: 'software', metric: { value: 'Pointage', label: 'présence et suivi par encadreur' } },
  { slug: 'espace-travel-tours', category: 'software', metric: { value: 'MySQL', label: 'demandes de voyage et espace client' } },
];

/**
 * Dépôts vérifiés comme publics le 1er décembre 2026.
 * Les autres liens des fiches pointent vers des dépôts privés :
 * ils sont affichés comme « privé, sur demande » plutôt qu'en lien cassé.
 */
export const publicRepos = new Set([
  'aydi26/Projet-Programming-in-Data-Science',
  'aydi26/projet-ML-',
  'richardghostr/ALTERDUNE',
  'richardghostr/KubeBudget',
  'richardghostr/MERN_Stack_Project_Ecommerce_Hayroo',
  'richardghostr/PROJET-PYTHON',
  'richardghostr/Prediction-du-Prix-des-Logements-Airbnb',
  'richardghostr/Prediction_de_vente',
  'richardghostr/Prediction_match',
  'richardghostr/Projet-Fundamentals-of-Generative-AI-',
  'richardghostr/bobathon-hackaton-esilv',
  'richardghostr/divine-art-corp',
  'richardghostr/document-quality-monitor',
  'richardghostr/exam-platform',
  'richardghostr/istmad',
  'richardghostr/projet-de-sante-ongle',
  'richardghostr/ultimate_tictactoe',
]);

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>;
