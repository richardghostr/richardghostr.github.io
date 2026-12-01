# richardghostr.github.io

Portfolio de **Richard Kuete Tiomela**, élève ingénieur Data & IA à l’ESILV.
Site statique construit avec [Astro](https://astro.build) et TypeScript, déployé sur GitHub Pages.

## Ce que contient le site

- **Accueil** : un perceptron multicouche codé à la main, entraîné en direct dans le navigateur ; le visiteur ajoute des points et voit la frontière de décision évoluer.
- **Carte latente des projets** : chaque projet est placé par MDS sur la similarité de Jaccard entre ses technologies ; un clic ouvre sa fiche.
- **Index des 24 projets** par domaine, puis une page détaillée par projet générée depuis sa fiche Markdown.
- **Méthode**, **parcours**, **graphe de compétences** (calculé à partir des fiches) et **contact**.
- Une démo jouable d’Ultimate Tic-Tac-Toe contre une IA Minimax alpha-bêta sur la page du projet.

## Structure

```
src/
  content/projets/*.md     Fiches projets : la source de vérité du contenu
  data/projects.ts         Classement par catégorie, projets phares, chiffre clé, figures
  data/profile.ts          Profil, stages, formation, certifications, langues
  lib/brief.ts             Lecture structurée des fiches (sections 1 à 9, liens, technologies)
  lib/projects.ts          Assemblage des projets, carte latente (MDS), index des technologies
  components/              Sections et composants de l’interface
  scripts/                 Interactions côté navigateur (réseau de neurones, carte, jeu)
  pages/                   Accueil, /projets/, /projets/[slug]/, 404
public/                    CV, figures, favicon, image de partage, robots.txt
```

## Ajouter ou modifier un projet

1. Ajouter la fiche `src/content/projets/mon-projet.md` en suivant le même plan que les autres (titre, ligne de métadonnées, sections `## 1.` à `## 9.`).
2. Déclarer le projet dans `src/data/projects.ts` (catégorie, chiffre clé éventuel, figures).
3. Si son dépôt est public, ajouter `proprietaire/depot` à `publicRepos` ; sinon le lien est affiché comme « dépôt privé ».

Le build échoue volontairement si une fiche n’est pas classée ou si un projet déclaré n’a pas de fiche : aucun projet ne peut être oublié.

## Développement

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # vérification des types puis génération de dist/
npm run preview
```

## Déploiement

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main`.
Dans les paramètres du dépôt : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
