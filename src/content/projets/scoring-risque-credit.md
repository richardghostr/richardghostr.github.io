# Scoring du risque de défaut de crédit

**Dépôt d’équipe :** [projet-ML-](https://github.com/aydi26/projet-ML-) · **Contexte :** projet collectif ESILV, Machine Learning 2026 · **Périmètre :** prêts individuels Lending Club de 36 mois.

## 1. Présentation générale

Le projet étudie si des informations disponibles au moment de l’octroi peuvent aider à classer le risque de défaut d’un prêt. Il utilise un jeu historique Lending Club et compare des modèles de classification avec des références simples et des indicateurs de l’émetteur. Le projet est un exercice expérimental : son cahier des charges exclut explicitement l’approbation, le rejet, la tarification ou la fixation automatique de limites de crédit.

## 2. Objectifs du projet

L’objectif principal est de comparer des approches de scoring sous une validation temporelle réaliste, en tenant compte du déséquilibre de classes et des fuites possibles. Les objectifs secondaires sont de définir une cohorte et une cible auditables, de versionner le pipeline AutoML, de mesurer le calibrage et de conserver une piste d’audit des décisions expérimentales.

## 3. Fonctionnement et architecture

Les étapes s’enchaînent de la sélection de cohorte à l’évaluation :

1. `src/data/loading.py` et `src/data/cohort.py` chargent et filtrent les données Lending Club.
2. `src/features/` applique la préparation et la sélection de variables.
3. `src/validation/` définit les découpages temporels et les contrôles de fuite.
4. `src/automl/` exécute des versions progressives du pipeline et les recherches de paramètres : régression logistique, SVM linéaire et arbre de décision en v0.1; forêts et boosting en v0.2; moyennes et stacking en v0.3; FT-Transformer en v0.4.
5. `src/models/` contient les modèles classiques, ensembles et modèles avancés.
6. `src/evaluation/` calcule les métriques, diagnostics et analyses de calibration.
7. `experiments/configs/` conserve les configurations; `experiments/results/` versionne les rapports de validation/test.
8. `scripts/` automatise téléchargement, baseline, AutoML, analyse, vérification de conformité et génération de soumission.

Les notebooks suivent les étapes du cours; `report/` contient la restitution et `ai_governance/` trace l’usage et l’audit de l’IA.

## 4. Stack technique et outils

- **Python 3.12+** : langage et environnement de calcul.
- **pandas, NumPy, SciPy et PyArrow** : cohortes, calculs numériques et données tabulaires.
- **scikit-learn** : pipelines, modèles, validation et métriques.
- **LightGBM, XGBoost et CatBoost** : modèles de gradient boosting comparés.
- **Optuna** : recherche d’hyperparamètres.
- **PyTorch** : expérimentation d’un FT-Transformer/tabular transformer.
- **Matplotlib, seaborn et JupyterLab** : analyse et visualisations.
- **pytest et GitHub Actions** : tests et CI.
- **Kaggle API** : récupération des données avec un jeton configuré localement.

Les dépendances sont épinglées dans `requirements.txt`. Le fichier brut Lending Club n’est pas versionné et doit être téléchargé séparément.

## 5. Détails techniques et choix d’implémentation

La cible vaut 1 pour `Charged Off` ou `Default`, et 0 pour `Fully Paid`. La cohorte modélisée comprend **589 249 prêts**, émis de janvier 2012 à décembre 2015, dont **14,03 %** de défauts observés. Le choix de prêts arrivés à maturité vise à éviter de traiter des prêts encore censurés comme remboursés.

La séparation train/validation/test est temporelle : prêts émis jusqu’à fin 2014 pour l’entraînement, premier semestre 2015 pour la validation et second semestre 2015 pour le test final. Les transformations apprises doivent être ajustées uniquement dans les folds d’entraînement. Les variables sont examinées selon leur disponibilité au moment de la décision, avec une liste d’exclusion pour les champs postérieurs à l’octroi. Deux jeux de variables sont comparés : un ensemble « approved » de six champs et un ensemble étendu de 21 champs, dont la disponibilité au moment de l’octroi n’est pas entièrement signée. Le jeu ne contient pas d’identifiant emprunteur exploitable (le champ `member_id` est vide); le risque qu’un même emprunteur apparaisse dans plusieurs blocs ne peut donc pas être testé par séparation groupée.

Le module individuel de Richard est le **Module 3 — AutoML v0.1 à v0.3** : recherche et comparaison de modèles, itérations justifiées par les limites mesurées des versions précédentes, documentation du protocole et du registre des risques. Le projet est partagé entre quatre membres; les résultats du pipeline global ne doivent pas être présentés comme une réalisation individuelle intégrale.

## 6. Résultats obtenus

Les résultats sauvegardés du bloc test comptent **161 997 prêts**, avec une prévalence de défaut de **14,70 %**. La meilleure AP enregistrée pour la suite AutoML sur le jeu étendu est **0,2681** (v0.2); v0.3 obtient **0,2677**. L’AP au hasard correspondant à la prévalence est **0,1470**. Le jeu étendu n’est toutefois pas confirmé comme entièrement disponible au moment de la décision. Sur les variables approuvées, v0.3 atteint **0,2086 AP**, sous les références `grade` (**0,2308**) et `int_rate` (**0,2529**). Les valeurs détaillées sont conservées dans [`final_test__20261127.json`](https://github.com/aydi26/projet-ML-/blob/main/experiments/results/final_test__20261127.json).

L’AP évalue le classement des prêts; elle ne suffit pas à démontrer qu’un seuil de décision est utile. Au seuil par défaut de 0,5, le rappel de v0.3 extended sur le bloc test est seulement **0,071 %**, et celui du jeu approuvé est nul. Le dépôt rapporte aussi des écarts de calibration et des enjeux d’équité/proxies socio-économiques à approfondir. Ces résultats ne justifient pas un usage opérationnel pour prendre des décisions de crédit.

## 7. Compétences mobilisées

### Contribution personnelle documentée

La matrice d’ownership attribue à Richard le Module 3 (AutoML v0.1–v0.3), comprenant le pipeline AutoML, les modèles classiques et ensembles, les utilitaires, les versions expérimentales et certains documents de protocole/limitations. Le dépôt présente aussi des contributions collectives aux revues, à la reproductibilité et à la gouvernance; les modules de données, validation et algorithmes avancés appartiennent à d’autres membres.

### Compétences démontrées dans le projet

Préparation de données tabulaires, classification déséquilibrée, conception de pipelines, comparaison et optimisation de modèles, validation temporelle, prévention des fuites, métriques de ranking et calibration, reproductibilité, tests et gouvernance de l’IA.

## 8. Perspectives d’amélioration

Faire valider chaque variable étendue par rapport à sa disponibilité réelle à l’octroi, documenter l’incertitude et les changements de population au fil du temps, améliorer la calibration sur une période dédiée et étudier les performances par sous-groupe. Définir les seuils avec un protocole métier séparé, puis vérifier précision/rappel à ces seuils sans consulter le test pendant la sélection. Toute utilisation de scoring devrait faire l’objet d’une évaluation juridique, de biais et de gouvernance indépendante.

## 9. Présentation courte pour le portfolio

### Évaluer des modèles de scoring de crédit sans confondre performance et décision

Projet d’équipe sur 589 249 prêts Lending Club, avec cible de défaut et séparation temporelle.
Le pipeline compare des versions AutoML et encadre explicitement les risques de fuite, de calibration et de variables indisponibles à l’octroi.
**Technologies :** Python, pandas, scikit-learn, LightGBM, XGBoost, Optuna, pytest.
**Contribution personnelle :** conception/évolution du module AutoML v0.1–v0.3 et documentation d’évaluation.
**Valeur ajoutée :** une expérimentation de scoring qui met l’accent sur la rigueur méthodologique et les limites d’usage.
