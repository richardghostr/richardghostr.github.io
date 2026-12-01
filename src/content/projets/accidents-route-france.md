# Accidents de la route en France — analyse KDD

**Dépôt d’équipe :** [Projet-Programming-in-Data-Science](https://github.com/aydi26/Projet-Programming-in-Data-Science) · **Contexte :** projet collectif ESILV, *Programming for Data Science* · **Périmètre étudié :** accidents corporels en France, 2019–2025.

## 1. Présentation générale

Ce projet analyse les accidents corporels de la circulation en France à partir des données BAAC publiées par l’ONISR. L’équipe applique le processus KDD — collecte, préparation, exploration, analyse et restitution — pour étudier la géographie, les circonstances, la temporalité et les regroupements spatiaux des accidents. Le corpus comprend **382 721 accidents, dont 22 021 mortels**.

## 2. Objectifs du projet

L’objectif est de produire des analyses explicables et un dashboard interactif autour de quatre questions : où les accidents sont-ils les plus fréquents, quelles circonstances coïncident avec la mortalité, comment le volume évolue-t-il dans le temps, et quelle structure spatiale présentent les accidents ? Le projet vise à distinguer le volume d’accidents de leur gravité et à rendre les résultats consultables sans relancer les traitements lourds.

## 3. Fonctionnement et architecture

Le flux va des fichiers annuels BAAC vers des tables nettoyées, des variables dérivées, les analyses Q1–Q4, puis des tables de résultats et leur dashboard.

- `src/data_loading.py` télécharge et lit les fichiers ainsi que les données de population INSEE.
- `src/data_cleaning.py` normalise les codes, dates, identifiants, mesures et coordonnées, puis vérifie la cohérence entre tables.
- `src/feature_engineering.py` crée des variables temporelles et catégorielles.
- `src/q1_aggregation.py` agrège par département et tranche horaire, avec taux par population lorsque disponible.
- `src/q2_frequent_patterns.py` extrait des règles d’association liant circonstances et accidents mortels.
- `src/q3_forecasting.py` construit la série mensuelle, compare un modèle saisonnier à une baseline naïve et produit une prévision.
- `src/q4_spatial_clustering.py` regroupe les coordonnées et calcule les indicateurs associés.
- `dashboard/app.py` charge les résultats CSV versionnés, affiche six onglets (vue d’ensemble, Q1–Q4 et méthodologie), des filtres, cartes et graphiques. Le dashboard peut aussi exporter une version HTML autonome.

Les notebooks numérotés documentent la compréhension des données, leur qualité, le nettoyage, l’exploration et chacune des quatre requêtes.

## 4. Stack technique et outils

- **Python, pandas et NumPy** : chargement, nettoyage et analyse tabulaire.
- **PyArrow/Parquet** : stockage intermédiaire des tables préparées.
- **mlxtend** : Apriori et FP-Growth pour les motifs fréquents.
- **statsmodels** : modèles SARIMA/SARIMAX et diagnostics temporels.
- **scikit-learn** : clustering HDBSCAN et métriques associées.
- **Plotly et Dash** : visualisations interactives et tableau de bord.
- **Matplotlib et seaborn** : graphiques d’analyse.
- **PyYAML** : configuration des chemins et paramètres.
- **pytest et GitHub Actions** : tests et vérifications automatisées.
- **JupyterLab/nbdime** : notebooks d’analyse et revue des changements notebook.

La source est BAAC/ONISR, sous Licence Ouverte Etalab; la comparaison par habitant mobilise aussi des données INSEE.

## 5. Détails techniques et choix d’implémentation

Les données sont téléchargées et traitées en plusieurs tables, puis écrites en Parquet pour éviter de répéter les étapes lourdes. Les associations utilisent FP-Growth par défaut, plus rapide à cette échelle, avec Apriori conservé et un test d’équivalence des itemsets. Les prévisions utilisent SARIMA(0,0,1)(1,1,0)₁₂ après comparaison AIC et diagnostics de convergence/résidus; la validation respecte l’ordre temporel. Pour la géographie, HDBSCAN remplace DBSCAN : la densité varie fortement entre zones urbaines et rurales, ce qui rend un rayon unique inadapté.

Les analyses et indicateurs sont regroupés dans des fonctions Python réutilisables, testées indépendamment des notebooks. Les jeux de données bruts ne sont pas inclus; la récupération demande l’accès aux sources et au téléchargement documenté.

## 6. Résultats obtenus

- **Q1 — Agrégation :** Paris présente 224 accidents annuels pour 100 000 habitants dans l’analyse. La nuit (22 h–5 h) représente environ 13 % des accidents, mais près de 9,5 % des accidents de cette tranche sont mortels, contre 4,9 % à la pointe du soir.
- **Q2 — Motifs fréquents :** 77 règles ont été identifiées. Une combinaison associant collision de type « autre » et hors agglomération présente 15,6 % d’accidents mortels, soit environ 2,7 fois le taux de base observé. Il s’agit d’associations descriptives, pas d’une relation causale.
- **Q3 — Prévision :** la MAE de SARIMA est de **229,8 accidents par mois** en validation moyenne (2023–2024), contre 291,8 pour la baseline saisonnière. Sur le test 2025, la MAE est **151,1** contre 165,9. La projection pour 2026 est de 54 814 accidents; l’intervalle publié est probablement trop large (il couvre les 36 mois évalués en validation/test de prévision, plutôt qu’environ 95 %).
- **Q4 — Spatial :** sur 361 589 accidents métropolitains, HDBSCAN trouve **653 clusters**, marque **33,04 %** des points comme bruit et obtient une silhouette de **+0,5158** sur un échantillon de points non-bruités. Les groupes plus mortels sont des zones étendues, pas des « points noirs »; le dépôt précise qu’il ne faut pas les interpréter comme des lieux dangereux.

Les tables CSV de résultats sont versionnées et alimentent le dashboard. Au 30 novembre 2026, le dépôt indique que le code et les quatre analyses sont terminés, mais que certains livrables de cours restent à finaliser.

## 7. Compétences mobilisées

### Contribution personnelle documentée

Le journal de répartition identifie Richard comme chef d’équipe, pilote du chargement des données, du notebook de prétraitement, de la requête temporelle Q3 et de l’évaluation associée. Il documente également le branchement des résultats au dashboard, l’assemblage du notebook final et une contribution à l’analyse spatiale HDBSCAN. Les autres requêtes ont leurs propres pilotes : les résultats sont donc ceux d’un projet collectif, pas d’un travail individuel attribué en totalité à Richard.

### Compétences démontrées dans le projet

Data engineering, manipulation de données ouvertes volumineuses, nettoyage et contrôle de cohérence, séries temporelles, SARIMA, évaluation par MAE/RMSE/MAPE, clustering géospatial, visualisation, dashboarding, tests et coordination de projet.

## 8. Perspectives d’amélioration

Documenter davantage les incertitudes et la sensibilité de la prévision, recalibrer l’intervalle prédictif, compléter l’analyse des biais de couverture géographique et conserver une interprétation non causale des règles et clusters. Les analyses de motifs pourraient intégrer d’autres variables pertinentes — la vitesse est identifiée comme piste, mais n’est pas incluse dans la version validée. Une exécution périodique automatisée et une procédure de téléchargement reproductible faciliteraient la maintenance.

## 9. Présentation courte pour le portfolio

### Explorer les accidents de la route pour distinguer fréquence et gravité

Projet d’équipe sur 382 721 accidents corporels français (2019–2025), de la préparation des données au dashboard.
Il combine agrégations, règles d’association, prévision saisonnière et clustering géospatial.
**Technologies :** Python, pandas, Parquet, statsmodels, mlxtend, scikit-learn, Dash, Plotly.
**Compétences :** data engineering, analyse, séries temporelles, clustering et visualisation.
**Valeur ajoutée :** des résultats documentés et interactifs, avec des limites d’interprétation explicites.
