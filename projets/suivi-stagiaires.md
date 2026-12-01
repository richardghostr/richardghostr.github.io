# Suivi de présence des stagiaires

**Dépôt :** [suivi_stagiere](https://github.com/richardghostr/suivi_stagiere) · **Nature :** application web de présence et d’encadrement.

## 1. Présentation générale

Le projet permet aux stagiaires d’enregistrer leur présence et aux encadreurs de suivre les personnes qui leur sont affectées. Le dépôt décrit un système destiné à une organisation, avec des espaces distincts pour stagiaires, encadreurs et administration.

## 2. Objectifs du projet

L’objectif est de remplacer un suivi manuel par des enregistrements centralisés et consultables. Les règles métier documentées empêchent plusieurs pointages le même jour et rendent une présence soumise non modifiable par l’utilisateur.

## 3. Fonctionnement et architecture

Les pages de connexion conduisent vers les tableaux de bord selon le profil. Le stagiaire marque sa présence le matin ou l’après-midi; l’encadreur visualise les présences de ses stagiaires sur les sept derniers jours. Les scripts `actions/` traitent notamment les permissions, commentaires, notifications et rapports. `db_structure.sql` définit les tables et des scripts SQL distincts ajoutent des fonctions d’accès.

## 4. Stack technique et outils

- **PHP** : logique serveur, tableaux de bord et actions.
- **MySQL** : persistance des utilisateurs, affectations et présences.
- **HTML, CSS et JavaScript** : écrans de connexion et interface responsive.
- **SQL** : schéma et scripts de mise à jour de la base.

## 5. Détails techniques et choix d’implémentation

Les rôles stagiaire/encadreur/administrateur déterminent les parcours et données accessibles. La présence est enregistrée selon deux plages horaires et un état de présence est présenté aux encadreurs (présent, partiel ou absent). Le dépôt comprend également des actions de notification et de génération de rapports; leur fonctionnement en environnement réel n’est pas mesuré.

## 6. Résultats obtenus

Les pages de connexion, tableaux de bord, marquage de présence, consultation et plusieurs actions administratives sont présentes. Le dépôt fournit un schéma et des données de test. Aucune suite de tests automatisés ni indicateur de fiabilité d’usage n’est publié.

## 7. Compétences mobilisées

Développement PHP, modélisation SQL, contrôle d’accès par rôle, workflows de présence, interface web et génération de rapports.

## 8. Perspectives d’amélioration

Ajouter des tests sur l’unicité et l’immutabilité des pointages, journaliser les modifications administratives, documenter les politiques de conservation des données et améliorer l’expérience mobile et les exports d’assiduité.

## 9. Présentation courte pour le portfolio

### Centraliser le pointage et le suivi des stagiaires

Application web qui relie pointages quotidiens, affectations et suivi par encadreur.
Les règles de présence et les rôles sont reflétés dans des espaces de travail dédiés.
**Technologies :** PHP, MySQL, HTML, CSS, JavaScript.
**Compétences :** SQL, gestion des accès et automatisation de processus.
**Valeur ajoutée :** un suivi d’assiduité structuré et consultable sans consolidation manuelle.
