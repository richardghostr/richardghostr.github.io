# Prévision de ventes : pipeline de séries temporelles

**Dépôt :** [Prediction_de_vente](https://github.com/richardghostr/Prediction_de_vente) · **Nature :** pipeline local de prévision, API et interface d’analyse.

## 1. Présentation générale

Le projet vise à prévoir les ventes par série à partir de fichiers tabulaires. Il va au-delà d’un notebook : le dépôt organise les étapes d’ingestion, de nettoyage, de création de variables, d’entraînement, d’évaluation et de service des prévisions. Le contexte métier détaillé n’est pas précisé dans le dépôt.

## 2. Objectifs du projet

L’objectif principal est de rendre une prévision reproductible et exploitable. Les objectifs secondaires comprennent la prise en charge de formats de données variables, la comparaison de plusieurs méthodes et l’accès aux résultats via une API FastAPI et une interface Streamlit.

## 3. Fonctionnement et architecture

Le flux attendu est `CSV brut → ingestion → nettoyage → features temporelles → entraînement/évaluation → prédiction`. Les scripts `src/data/` gèrent l’ingestion, la normalisation et les variables de retard et de fenêtre glissante. `src/models/` contient les chemins XGBoost, LightGBM et Prophet. `src/serve/` expose l’inférence et `src/ui/` regroupe des écrans d’import, de nettoyage, de visualisation et de prévision. Docker Compose et un workflow CI sont présents.

## 4. Stack technique et outils

- **Python, pandas, scikit-learn** : préparation, validation et évaluation.
- **XGBoost, LightGBM et Prophet** : méthodes de prévision explorées.
- **FastAPI et Pydantic** : API et schémas de requête/réponse.
- **Streamlit** : interface d’import, d’analyse et de prédiction.
- **Docker / Docker Compose et GitHub Actions** : conteneurisation et automatisation CI.

## 5. Détails techniques et choix d’implémentation

Le pipeline sépare les transformations de données des modèles et normalise les noms de colonnes par configuration. Des tests unitaires et d’intégration couvrent les features, l’API et l’entraînement. Les notebooks montrent que les scores peuvent varier selon la méthode de validation; le découpage chronologique est essentiel pour ne pas entraîner sur le futur.

## 6. Résultats obtenus

Une sortie enregistrée du notebook XGBoost utilise un horizon de 14 jours, **7 365** observations d’entraînement et **210** de test, avec **MAE 62,98, RMSE 112,17, R² 0,9529 et MAPE 11,22 %**. Le sMAPE associé est cependant de **61,04 %**, et en `TimeSeriesSplit` le R² est moins stable (**0,6777 ± 0,3888**). Prophet produit un RMSE absolu extrêmement élevé malgré un R² de 0,9932; ce résultat incohérent doit être investigué. Ces résultats divergents imposent de contrôler la distribution de la cible, les séries et les métriques avant toute interprétation métier.

## 7. Compétences mobilisées

Data engineering, traitement de séries temporelles, feature engineering, entraînement et évaluation ML, développement d’API, visualisation, tests et conteneurisation.

## 8. Perspectives d’amélioration

Stabiliser le protocole de validation par série et par période, expliquer l’échelle de la cible et les résidus, ajouter une comparaison de modèles LightGBM reproductible et automatiser le suivi des métriques. Documenter un jeu de démonstration non sensible simplifierait la prise en main.

## 9. Présentation courte pour le portfolio

### De fichiers de ventes bruts à une prévision accessible par API

Pipeline Python structuré pour ingérer, nettoyer, transformer et prévoir des séries de ventes.
Il associe modèles temporels, interface d’analyse et service d’inférence conteneurisé.
**Technologies :** Python, XGBoost, LightGBM, Prophet, FastAPI, Streamlit, Docker.
**Compétences :** data engineering, forecasting, API et tests.
**Valeur ajoutée :** une approche de bout en bout, de la donnée brute au point d’accès prédictif.
