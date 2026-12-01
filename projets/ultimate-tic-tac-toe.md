# Ultimate Tic-Tac-Toe — moteur de jeu et IA Minimax

**Dépôt :** [ultimate_tictactoe](https://github.com/richardghostr/ultimate_tictactoe) · **Nature :** moteur de jeu et intelligence artificielle en Python.

## 1. Présentation générale

Le projet implémente l’Ultimate Tic-Tac-Toe : neuf grilles imbriquées forment un plateau global, et le coup joué détermine la sous-grille où l’adversaire devra jouer. Une interface texte permet de jouer contre l’IA ou de faire s’affronter deux agents.

## 2. Objectifs du projet

L’objectif est de traduire les règles du jeu en moteur testable, puis d’implémenter une recherche de coups qui choisit des actions stratégiques. Le projet vise aussi à comparer les comportements d’agents par des parties automatisées.

## 3. Fonctionnement et architecture

Le moteur représente le plateau, génère les coups légaux et applique les actions. L’heuristique évalue les alignements, sous-grilles, positions et contraintes de grille active. L’IA explore les futurs coups avec Minimax, puis l’interface de `main.py` gère les parties et modes de jeu. Les tests de `tests/` couvrent les règles, l’évaluation et le comportement de l’IA.

## 4. Stack technique et outils

- **Python** : logique du jeu, IA et interface terminal.
- **pytest** : tests unitaires présents dans le dépôt.
- **setuptools** : configuration de distribution du paquet.

Le moteur ne requiert pas de bibliothèque tierce pour les fonctionnalités principales.

## 5. Détails techniques et choix d’implémentation

Minimax est optimisé par élagage alpha-bêta, ordre des coups et approfondissement itératif sous contrainte de temps. Le plateau est copié pour explorer les branches; une table de transposition est également utilisée. L’heuristique combine stratégie locale et globale, car une évaluation limitée à une seule sous-grille ne suffit pas pour ce jeu.

## 6. Résultats obtenus

Le dépôt contient un moteur jouable, des modes humain-IA et IA-IA, ainsi qu’une suite de tests couvrant plusieurs règles et cas de l’heuristique. Aucun benchmark quantifié des niveaux de jeu ni résultat d’exécution des tests n’est fourni dans cette fiche.

## 7. Compétences mobilisées

Programmation Python, algorithmique, recherche adversariale, heuristiques, modélisation d’états, tests unitaires et conception d’une interface en ligne de commande.

## 8. Perspectives d’amélioration

Mesurer le taux de victoire par profondeur, enrichir les tournois automatisés, comparer Minimax à Monte-Carlo Tree Search et ajouter une interface graphique. Des tests de performance permettraient de contrôler l’effet de l’ordre des coups et de la table de transposition.

## 9. Présentation courte pour le portfolio

### Faire jouer une IA à l’Ultimate Tic-Tac-Toe

Moteur Python complet pour un jeu de morpion imbriqué, avec interface terminal et matchs automatisés.
L’agent utilise Minimax, élagage alpha-bêta, heuristique et approfondissement itératif.
**Technologies :** Python, pytest, setuptools.
**Compétences :** algorithmique, IA déterministe, modélisation et tests.
**Valeur ajoutée :** une IA explicable et optimisée sur un jeu à contraintes imbriquées.
