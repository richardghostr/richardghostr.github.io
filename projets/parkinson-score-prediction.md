# Prédiction du score moteur dans la maladie de Parkinson

**Dépôt :** [bobathon-hackaton-esilv](https://github.com/richardghostr/bobathon-hackaton-esilv) · **Nature :** projet de modélisation supervisée et comparaison de modèles.

## 1. Présentation générale

Le projet estime, pour chaque visite médicale, un score moteur « OFF » corrigé des biais d’évaluation (MDS-UPDRS). Il s’inscrit dans un challenge data science consacré à l’évaluation de la maladie de Parkinson. Le dépôt ne prétend pas produire un diagnostic médical : il traite un problème de régression à partir de mesures de visites et de caractéristiques patient.

## 2. Objectifs du projet

L’objectif principal est de prédire le score cible pour des patients absents de l’entraînement. Les objectifs secondaires sont de comparer des approches allant d’une baseline simple à des ensembles de modèles, de mesurer la généralisation par patient et d’étudier l’effet des valeurs manquantes et des variables catégorielles.

## 3. Fonctionnement et architecture

Les données tabulaires fournies sont explorées dans des notebooks, puis utilisées pour entraîner et évaluer des modèles. Les étapes documentées comprennent une baseline constante, Ridge, HistGradientBoosting, des pipelines tabulaires, LightGBM et des ensembles. La validation GroupKFold regroupe les visites par patient, ce qui évite de répartir les visites d’une même personne entre apprentissage et validation. Les fichiers `analyse.md` et `notebooks/` retracent cette progression.

## 4. Stack technique et outils

- **Python et notebooks Jupyter** : exploration, entraînement et analyse des résultats.
- **scikit-learn** : Ridge, HistGradientBoosting, GroupKFold et métriques.
- **skrub, LightGBM, CatBoost, XGBoost et Optuna** : traitement des colonnes mixtes, modèles et optimisation explorés dans les notebooks.
- **Skore** : suivi des évaluations et rapports du challenge.

Les dépendances déclarées dans `requirements.txt` sont moins complètes que les imports des notebooks; la reproduction exacte nécessite de vérifier l’environnement utilisé.

## 5. Détails techniques et choix d’implémentation

La séparation par patient est importante, car plusieurs visites peuvent appartenir à la même personne. Les expériences montrent aussi que des variables catégorielles peuvent apporter un signal important. Une expérience d’encodage de cible est explicitement signalée comme affectée par une fuite de données : son résultat ne doit donc pas être retenu comme estimation fiable sans correction.

## 6. Résultats obtenus

Les résultats sauvegardés indiquent un RMSE moyen de **16,499** pour le DummyRegressor et de **3,425 ± 0,107** pour l’ensemble multi-modèles en validation GroupKFold à cinq plis. Ce dernier score n’est pas décrit comme une soumission finale. Une note associe **3,256** à une soumission Kaggle, mais ce chiffre n’est pas vérifié indépendamment dans les sorties des notebooks. Le dépôt documente une analyse et plusieurs expériences, pas une validation clinique. Une [visualisation de l’évolution des scores](https://github.com/richardghostr/bobathon-hackaton-esilv/blob/main/docs/figures/figure4_score_evolution.png) est disponible dans le dépôt source.

## 7. Compétences mobilisées

Analyse exploratoire, préparation de données tabulaires, régression supervisée, validation croisée groupée, comparaison de modèles, traitement des valeurs manquantes et documentation d’expériences.

## 8. Perspectives d’amélioration

Reproduire le meilleur ensemble dans un environnement verrouillé, retirer toute fuite d’information, comparer les résultats sur un jeu patient indépendant et documenter les performances par sous-groupe et par type de visite. La dépendance envers les variables de traitement et l’évolution de la maladie mérite une analyse dédiée.

## 9. Présentation courte pour le portfolio

### Prédire un score moteur Parkinson en généralisant à de nouveaux patients

Projet de régression tabulaire mené sur des données de visites médicales.
La validation regroupe les observations par patient et compare plusieurs modèles jusqu’à un ensemble multi-modèles.
**Technologies :** Python, scikit-learn, skrub, LightGBM, Jupyter.
**Compétences :** feature engineering, validation rigoureuse, évaluation de modèles.
**Valeur ajoutée :** une expérimentation documentée où la prévention des fuites de données fait partie de l’analyse.
