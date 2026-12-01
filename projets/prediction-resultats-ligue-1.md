# Prédiction des résultats de matchs de Ligue 1

**Dépôt :** [Prediction_match](https://github.com/richardghostr/Prediction_match) · **Nature :** classification multiclasse sur données sportives.

## 1. Présentation générale

Ce projet académique prédit l’issue d’un match de Ligue 1 — victoire à domicile, nul ou victoire à l’extérieur — à partir de l’historique des saisons et de données sur les clubs, joueurs et matchs. Le notebook principal assemble l’analyse des données, la création de variables, la comparaison de modèles et la génération de prédictions.

## 2. Objectifs du projet

L’objectif est de construire un classifieur pour des matchs futurs. Le travail cherche également à exploiter des signaux historiques (forme des clubs, confrontations, compositions et statistiques des joueurs) tout en séparant chronologiquement les saisons passées des matchs à prédire.

## 3. Fonctionnement et architecture

Les CSV du dossier `data/` sont joints autour des identifiants de match, club et joueur. Le notebook `prediction.ipynb` prépare les données, construit des variables agrégées, entraîne plusieurs classifieurs et produit un fichier de prédictions au format attendu par `sample_results.csv`. Le dépôt contient aussi un rapport PDF et un historique de matchs servant à l’apprentissage.

## 4. Stack technique et outils

- **Python et Jupyter** : pipeline d’analyse et d’expérimentation.
- **pandas et NumPy** : jointures, agrégations et transformations tabulaires.
- **scikit-learn** : prétraitement, séparation temporelle et modèles de classification.
- **XGBoost, LightGBM et TensorFlow/Keras** : bibliothèques explorées dans le notebook.
- **CSV et PDF** : échanges de données et restitution des résultats.

Le dépôt ne fournit pas de manifeste de dépendances, ce qui limite la reproductibilité immédiate.

## 5. Détails techniques et choix d’implémentation

Les variables incluent notamment des agrégats de forme et des statistiques par équipe. Le notebook réserve la saison 2024 à l’évaluation après entraînement sur les saisons antérieures. Une réserve méthodologique importante concerne l’ensemble : les poids sont calculés à partir des performances sur ce jeu de test. L’imputation est aussi ajustée avant la séparation temporelle. Ces choix introduisent une fuite d’information et rendent le score d’ensemble optimiste.

## 6. Résultats obtenus

Le Gradient Boosting affiche **0,6699 d’accuracy sur 306 matchs de test** dans les sorties sauvegardées. L’ensemble atteint **0,6928**, mais cette valeur n’est pas une estimation propre du test en raison du choix des poids sur ce même test. Les résultats doivent être considérés comme exploratoires et non comme une mesure indépendante de performance. Le dépôt fournit aussi un [rapport PDF](https://github.com/richardghostr/Prediction_match/blob/main/rapport_prediction_match.pdf).

## 7. Compétences mobilisées

Analyse de données sportives, jointures multi-tables, agrégations, création de variables, classification multiclasse, validation temporelle et interprétation critique des métriques.

## 8. Perspectives d’amélioration

Déplacer l’imputation et l’encodage dans un pipeline ajusté uniquement sur le train, choisir les poids d’ensemble sur une validation antérieure à 2024, ajouter une validation temporelle glissante et examiner les métriques par classe, en particulier la détection des matchs nuls.

## 9. Présentation courte pour le portfolio

### Anticiper l’issue d’un match à partir de l’historique du championnat

Un classifieur multiclasse exploite les historiques de matchs et les statistiques des clubs et joueurs.
Le notebook couvre les jointures, le feature engineering, l’évaluation temporelle et l’export des prédictions.
**Technologies :** Python, pandas, scikit-learn, XGBoost, LightGBM.
**Compétences :** data analysis, classification, séries temporelles.
**Valeur ajoutée :** un cas concret de modélisation sportive accompagné d’une analyse honnête des risques de fuite.
