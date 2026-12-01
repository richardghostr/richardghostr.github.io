# Estimation du prix des logements Airbnb

**Dépôt :** [Prediction-du-Prix-des-Logements-Airbnb](https://github.com/richardghostr/Prediction-du-Prix-des-Logements-Airbnb) · **Nature :** régression supervisée.

## 1. Présentation générale

Le notebook estime le logarithme du prix (`log_price`) d’une annonce Airbnb à partir de variables numériques, catégorielles, textuelles, géographiques et temporelles. Le projet est conçu comme un pipeline d’analyse et de modélisation reproductible, avec export des prédictions.

## 2. Objectifs du projet

L’objectif principal est de réduire l’erreur de prédiction du prix. Le projet compare des modèles linéaires et des méthodes d’ensemble, puis prépare un fichier de prédictions conforme au format fourni. L’analyse des variables sert aussi à comprendre les facteurs associés aux écarts de prix.

## 3. Fonctionnement et architecture

Le notebook `airbnb_prediction.ipynb` explore les données, crée des variables (équipements, texte, dates et indicateurs), impute les valeurs manquantes et encode les catégories. Il compare ensuite les modèles, optimise le Gradient Boosting par recherche aléatoire et exporte les résultats. Les CSV d’entraînement et de test sont dans `DATA/`.

## 4. Stack technique et outils

- **Python/Jupyter** : environnement d’expérimentation.
- **pandas et NumPy** : manipulation des annonces.
- **scikit-learn** : imputation, encodage, régression, RandomizedSearchCV et validation croisée.
- **Matplotlib et seaborn** : visualisation exploratoire et comparaison des résultats.

## 5. Détails techniques et choix d’implémentation

La cible est le logarithme du prix; les métriques présentées ne sont donc pas directement exprimées en euros. Les modèles testés incluent Linear/Ridge/Lasso, Random Forest et Gradient Boosting. Le notebook prépare les variables et encode les catégories, mais une partie du prétraitement est effectuée en combinant train et test : cela doit être corrigé pour garantir une évaluation sans fuite.

## 6. Résultats obtenus

Sur une séparation aléatoire 80/20, le Gradient Boosting sauvegardé obtient **RMSE 0,3960, MAE 0,2825 et R² 0,6939**; la recherche d’hyperparamètres donne un RMSE de validation de **0,3914**. Une validation croisée à cinq plis sur la partition d’entraînement rapporte **0,3932 ± 0,0100 RMSE**. Ces chiffres concernent `log_price`; ils ne mesurent pas l’erreur en prix brut. La référence du notebook utilise aussi une date codée en dur.

## 7. Compétences mobilisées

Analyse exploratoire, feature engineering tabulaire et textuel, régression, comparaison de modèles, optimisation d’hyperparamètres, validation croisée et génération de prédictions.

## 8. Perspectives d’amélioration

Placer l’ensemble du prétraitement dans un `Pipeline` / `ColumnTransformer` ajusté uniquement sur l’entraînement, faire une validation plus robuste et traduire les erreurs sur l’échelle du prix d’origine. Des features textuelles plus riches et une modélisation géographique sont des pistes documentées.

## 9. Présentation courte pour le portfolio

### Estimer le prix d’une annonce Airbnb à partir de données hétérogènes

Un notebook explore les annonces, construit des variables et compare plusieurs modèles de régression.
Le Gradient Boosting optimisé atteint un RMSE de validation de 0,3914 sur le logarithme du prix.
**Technologies :** Python, pandas, scikit-learn, Matplotlib, seaborn.
**Compétences :** feature engineering, régression, validation et tuning.
**Valeur ajoutée :** un pipeline complet, de l’analyse des annonces à l’export des prédictions.
