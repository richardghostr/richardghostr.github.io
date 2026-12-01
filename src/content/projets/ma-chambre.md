# Ma Chambre — gestion de location de chambres

**Dépôt privé :** [Logement](https://github.com/richardghostr/Logement) · **Nature :** application de location avec espaces administrateur et locataire.

## 1. Présentation générale

Ma Chambre gère des chambres, locataires, contrats, paiements et relevés de compteurs. L’application propose un espace administratif pour le bailleur et un espace où les locataires consultent leurs informations et documents.

## 2. Objectifs du projet

Le projet vise à centraliser la gestion locative, à suivre les échéances et à produire des documents liés aux paiements et aux contrats. Il prend en charge plusieurs périodes de location et moyens de paiement décrits dans le README.

## 3. Fonctionnement et architecture

Les pages PHP exposent les fonctions d’administration et le parcours locataire. Les modules gèrent les chambres, contrats, paiements, relevés et factures. Le README décrit des notifications avant échéance, des rôles administratifs et le dépôt de pièces justificatives. Les fichiers `database/`, `config/` et `includes/` structurent respectivement la base, la configuration et les composants partagés.

## 4. Stack technique et outils

- **PHP 8 et MySQL 8** : logique serveur et stockage.
- **PDO/MySQL, HTML, CSS et JavaScript** : connexion aux données, interface et interactions.
- **Bootstrap, Font Awesome, Chart.js et AOS** : composants d’interface, graphiques et animations décrits dans le README.
- **GD et mbstring** : extensions PHP indiquées parmi les prérequis.

## 5. Détails techniques et choix d’implémentation

Le modèle sépare les parcours bailleur/locataire et prend en charge les contrats, paiements et relevés prépayés. Les fonctions de génération de documents sont conçues pour réduire la préparation manuelle. Comme le système peut manipuler des pièces d’identité et des informations de paiement, la confidentialité et la sécurité doivent être traitées comme des exigences de premier plan; aucun audit indépendant n’est fourni.

## 6. Résultats obtenus

Le dépôt contient des modules de gestion locative, des pages de contrat et de paiement et une base SQL. Aucun indicateur d’usage ou test automatisé n’est documenté. Des documents de travail sont présents dans le dépôt, mais aucune information personnelle n’est reprise dans cette fiche.

## 7. Compétences mobilisées

Développement PHP, conception de schéma relationnel, gestion de rôles, génération de documents, workflows de paiement et attention aux données sensibles.

## 8. Perspectives d’amélioration

Auditer les accès et le stockage des pièces justificatives, externaliser les secrets, définir les règles de conservation et de suppression, ajouter des tests de calcul des échéances et mettre en place une procédure de sauvegarde/restauration vérifiée.

## 9. Présentation courte pour le portfolio

### Organiser le cycle de location, du contrat au suivi des paiements

Application de gestion locative avec espaces administrateur et locataire.
Elle centralise chambres, contrats, paiements, factures et relevés de compteurs.
**Technologies :** PHP, MySQL, PDO, JavaScript, Bootstrap.
**Compétences :** développement métier, SQL, automatisation documentaire et gestion des accès.
**Valeur ajoutée :** une vue structurée des opérations locatives et de leurs échéances.
