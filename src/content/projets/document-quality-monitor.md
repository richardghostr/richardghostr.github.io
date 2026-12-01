# Document Quality Monitor

**Dépôt :** [document-quality-monitor](https://github.com/richardghostr/document-quality-monitor) · **Nature :** ETL, contrôles qualité et reporting documentaire.

## 1. Présentation générale

Cette application contrôle la cohérence de jeux de documents techniques : doublons, champs absents, dates obsolètes, versions et statuts incohérents, notamment. Elle transforme des contrôles de qualité en score et rapports destinés au suivi opérationnel.

## 2. Objectifs du projet

Le système cherche à détecter les anomalies dans les documents, à prioriser leur correction et à rendre les résultats consultables. Le besoin visé est la fiabilisation d’un référentiel documentaire. Les chiffres d’impact métier du README ne sont pas accompagnés d’une évaluation vérifiable dans le dépôt.

## 3. Fonctionnement et architecture

`main.py` orchestre l’extraction, la transformation et le chargement. Les composants de `src/etl/` lisent les fichiers, normalisent les colonnes et préparent les données. `src/quality/checks.py` exécute sept familles de contrôles, puis `scoring.py` calcule le score. Les résultats alimentent SQLite et des exports CSV, Excel et HTML; une interface Streamlit, des graphiques et des alertes complètent le flux. Le dépôt contient des exemples d’exports.

## 4. Stack technique et outils

- **Python et pandas** : ETL et traitement des documents.
- **SQLite** : persistance locale des résultats.
- **Streamlit et Plotly** : interface et visualisations.
- **openpyxl, PyYAML et RapidFuzz** : lecture/écriture Excel, configuration et rapprochement approximatif de libellés.

## 5. Détails techniques et choix d’implémentation

Le score démarre à 100, déduit des points selon les anomalies et est borné à l’intervalle 0–100; les seuils de conformité sont configurables. Le dépôt sait aussi générer des données simulées, avec un générateur par défaut de 500 documents, ce qui permet de tester le flux sans confondre cette simulation avec un déploiement sur 30 000 documents.

## 6. Résultats obtenus

Le code produit des documents nettoyés, des exports d’anomalies, des rapports HTML/XLSX et une base SQLite. Les affirmations du README — environ 30 000 documents, baisse d’anomalies de 70 %, 15–20 heures économisées par mois — ne sont pas étayées par un protocole ou des résultats reproductibles dans le dépôt. Aucune mesure de précision des contrôles n’est fournie.

## 7. Compétences mobilisées

ETL, nettoyage et normalisation, règles métier de qualité des données, persistance SQLite, dashboarding, génération de rapports et automatisation.

## 8. Perspectives d’amélioration

Évaluer les faux positifs et faux négatifs sur un jeu validé, séparer explicitement données simulées et réelles, ajouter des tests de chaque contrôle et historiser les évolutions de score. La gestion des accès et des données documentaires devrait être précisée avant tout déploiement multi-utilisateur.

## 9. Présentation courte pour le portfolio

### Transformer des contrôles documentaires en indicateurs de qualité actionnables

Pipeline ETL qui détecte les anomalies, calcule un score de conformité et génère des rapports.
Les résultats sont accessibles dans une interface Streamlit et exportables pour analyse.
**Technologies :** Python, pandas, SQLite, Streamlit, Plotly, Excel.
**Compétences :** data engineering, qualité de données, reporting et automatisation.
**Valeur ajoutée :** un outil orienté métier qui rend les anomalies visibles et priorisables.
