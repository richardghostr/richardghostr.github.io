# ALTERDUNE — RPG au tour par tour en C++

**Dépôt :** [ALTERDUNE](https://github.com/richardghostr/ALTERDUNE) · **Nature :** projet de programmation orientée objet réalisé en binôme.

## 1. Présentation générale

ALTERDUNE est un mini-RPG où le joueur affronte des monstres au tour par tour. Sa mécanique distinctive permet de combattre ou de pacifier les adversaires par des actions de dialogue. Le README le rattache à un projet de cours de programmation orientée objet.

## 2. Objectifs du projet

Le projet met en pratique la conception orientée objet dans un jeu complet : gestion des entités, combats, objets, progression et fins alternatives. Il cherche également à séparer les données de jeu du code pour faciliter l’ajout de monstres et d’objets.

## 3. Fonctionnement et architecture

Le point d’entrée console lance `Game`, qui orchestre les tours, actions et progression. Les classes de joueurs, monstres, objets et inventaire isolent les responsabilités. Les monstres sont chargés depuis un CSV. Les interactions ACT font évoluer une jauge Mercy; au-delà d’un seuil, l’adversaire peut être épargné. Une interface Qt Quick/QML et un pont C++ sont présents, mais le README décrit la GUI comme un squelette minimal dont l’intégration complète au moteur reste à poursuivre.

## 4. Stack technique et outils

- **C++17** : moteur du jeu et modèle orienté objet.
- **CSV** : configuration des monstres et de leurs caractéristiques.
- **Qt 6, Qt Quick et QML** : base d’interface graphique.
- **CMake et Makefile** : configuration de compilation.
- **Windows/MinGW et scripts PowerShell** : outils de compilation et de packaging mentionnés par le dépôt.

## 5. Détails techniques et choix d’implémentation

Le jeu combine des actions de dégâts aléatoires et des choix non violents qui modifient l’état du monstre. Les objets de soin sont utilisables au combat ou depuis le menu. La séparation en classes facilite l’extension du bestiaire; le CSV évite de coder chaque créature directement dans le moteur. Le projet contient des exécutables et des fichiers objets, mais cela ne remplace pas un processus de build reproductible.

## 6. Résultats obtenus

Le mode console, les combats, l’inventaire, la progression, le bestiaire et les fins conditionnelles sont décrits et représentés dans le code. Des fichiers de compilation Windows sont présents, ainsi qu’un [diagramme UML](https://github.com/richardghostr/ALTERDUNE/blob/main/docs/UML.pdf). Aucun test automatisé ni résultat de test documenté n’a été identifié. L’interface graphique reste moins aboutie que le moteur console.

## 7. Compétences mobilisées

C++, programmation orientée objet, conception d’un moteur de jeu, gestion d’état, parsing CSV, compilation multi-environnement et intégration d’interface.

## 8. Perspectives d’amélioration

Terminer le raccordement de Qt/QML au moteur, ajouter des tests de combat et d’inventaire, séparer les artefacts compilés du code source et fournir une procédure de build CI reproductible.

## 9. Présentation courte pour le portfolio

### Un RPG où la stratégie peut aussi passer par la négociation

Jeu C++ au tour par tour avec monstres, inventaire et fins déterminées par les choix du joueur.
Une jauge de clémence permet d’épargner les adversaires au lieu de les vaincre par la force.
**Technologies :** C++17, CSV, Qt Quick/QML, CMake.
**Compétences :** POO, logique de jeu, gestion d’état et intégration graphique.
**Valeur ajoutée :** un moteur de jeu extensible autour d’une mécanique de choix non violente.
