# Reconstruction de données manquantes avec des modèles génératifs

**Dépôt privé :** [Projet-Fundamentals-of-Generative-AI-](https://github.com/richardghostr/Projet-Fundamentals-of-Generative-AI-) · **Nature :** projet final de cours en IA générative.

## 1. Présentation générale

Ce projet compare des méthodes statistiques et génératives pour reconstruire des données partiellement masquées. Il traite deux modalités : des spectres cosmologiques Quijote et des images BloodMNIST. Le README le présente comme un projet final du cours *Introduction to Generative AI*.

## 2. Objectifs du projet

L’objectif est de comparer VAE, GAIN et diffusion à des baselines simples, puis d’évaluer la qualité des reconstructions et leur utilité sur une tâche aval. Une contrainte de conception importante consiste à ne pas exposer les modèles aux données propres lors de l’apprentissage : les données propres sont réservées à l’évaluation.

## 3. Fonctionnement et architecture

`src/data_quijote.py` et `src/data_blood.py` chargent les jeux de données; `src/generative/` contient les modèles et leur entraînement. `src/baselines.py` fournit les références non génératives. `src/evaluate.py` orchestre les comparaisons; `src/metrics.py` calcule les mesures, et `src/downstream.py` examine les performances de modèles aval sur les reconstructions. `scripts/run_all.py` exécute le notebook complet, produit un rapport et compile le document PDF.

## 4. Stack technique et outils

- **Python et PyTorch** : réseaux et entraînement génératif.
- **NumPy/SciPy et OpenCV** : manipulation des tableaux, masques et images.
- **scikit-learn** : métriques et tâches aval.
- **Jupyter, LaTeX et scripts Python** : expérimentation et génération du rapport.

## 5. Détails techniques et choix d’implémentation

Le dépôt compare moyenne, KNN/interpolation et méthodes d’inpainting à VAE, GAIN et diffusion conditionnelle. Les données observées servent à l’entraînement avec masquage d’auto-supervision; les valeurs propres sont chargées par les fonctions d’évaluation. Plusieurs configurations A–E distinguent qualité de reconstruction et impact sur les tâches aval. Les quatre fichiers de données d’entrée sont requis depuis un partage externe et ne sont pas inclus.

## 6. Résultats obtenus

Les résultats sauvegardés pour la configuration D donnent, sur Quijote, un R² moyen de **0,620** et une fraction récupérée de **0,901** pour la diffusion. Sur BloodMNIST, la configuration correspondante rapporte une accuracy de **0,795**, un macro-F1 de **0,767** et une fraction d’accuracy récupérée de **0,830**. Ces mesures décrivent des protocoles précis; elles ne se généralisent pas automatiquement à d’autres données. Le README indique que l’exécution complète peut prendre plusieurs heures.

## 7. Compétences mobilisées

Deep learning, modèles génératifs, traitement de données manquantes, vision par ordinateur, évaluation expérimentale, analyse de métriques et automatisation de rapports.

## 8. Perspectives d’amélioration

Fournir un jeu de démonstration partageable, documenter précisément les configurations A–E et leurs baselines, ajouter une analyse d’incertitude et rendre l’exécution moins coûteuse par des profils rapides. Une reproduction indépendante des scores renforcerait les conclusions.

## 9. Présentation courte pour le portfolio

### Comparer VAE, GAIN et diffusion pour reconstruire des données masquées

Projet expérimental sur des spectres cosmologiques et des images de cellules.
Il sépare l’apprentissage sur données corrompues de l’évaluation sur données propres et mesure l’effet sur des tâches aval.
**Technologies :** Python, PyTorch, NumPy, OpenCV, scikit-learn, Jupyter.
**Compétences :** deep learning, IA générative, évaluation et reproductibilité.
**Valeur ajoutée :** une comparaison multi-modale de méthodes de reconstruction avec une séparation explicite entre entraînement et évaluation.
