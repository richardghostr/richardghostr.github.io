# Espace Travel Tours — site et espace client d’agence de voyage

**Dépôt :** [EPT](https://github.com/richardghostr/EPT) · **Nature :** site vitrine et portail de demandes client.

## 1. Présentation générale

Le site présente les services d’une agence de voyage et met à disposition un espace client pour suivre certaines demandes. Le dépôt couvre notamment les voyages, réservations d’hôtel, billets, fret, assistance aéroportuaire et demandes de visa.

## 2. Objectifs du projet

L’objectif est de présenter l’offre de l’agence et de proposer des formulaires pour transmettre des demandes de contact, réservation, billet ou visa. Un espace client et une zone d’administration complètent la vitrine.

## 3. Fonctionnement et architecture

Les pages publiques en HTML/CSS/JavaScript présentent les services et l’agence. Les scripts PHP traitent les formulaires et les demandes. `client/` contient la connexion et le tableau de bord; `admin/` regroupe l’administration. Une configuration de base de données PDO et des pages de traitement sont présentes. Des bibliothèques d’animation et de navigation sont incluses dans le dépôt.

## 4. Stack technique et outils

- **PHP et PDO** : traitement des formulaires, sessions et accès aux données.
- **MySQL** : persistance configurée pour les demandes et comptes.
- **HTML5, CSS3 et JavaScript** : pages et interactions responsives.
- **AOS, Swiper et Font Awesome** : animations, carrousels et icônes.

## 5. Détails techniques et choix d’implémentation

Les demandes de services disposent de scripts de traitement séparés, comme les demandes de visa ou de billets. L’espace client est distinct des pages publiques. Le README contient des instructions d’installation et de déploiement, mais aucun déploiement actif ou test automatisé n’est établi par les fichiers consultés.

## 6. Résultats obtenus

Le dépôt comprend des pages publiques, un portail client, des pages d’administration et des traitements de formulaires. Aucune métrique de conversion, de trafic ou de qualité de service n’est fournie.

## 7. Compétences mobilisées

Développement PHP/MySQL, gestion de formulaires, sessions, intégration frontend, conception responsive et structuration d’un site transactionnel.

## 8. Perspectives d’amélioration

Ajouter des tests de validation des formulaires, une gestion centralisée des statuts de demande, un journal d’activité et des contrôles d’accès documentés. Un déploiement automatisé avec tests de sécurité et sauvegardes renforcerait l’exploitation.

## 9. Présentation courte pour le portfolio

### Donner aux clients un point d’entrée numérique pour leurs demandes de voyage

Site d’agence combinant présentation des services, formulaires et espace client.
Le backend traite les demandes de réservation, visa et billets avec une persistance MySQL.
**Technologies :** PHP, PDO, MySQL, HTML, CSS, JavaScript.
**Compétences :** développement web, workflows client et intégration UI.
**Valeur ajoutée :** une vitrine reliée à des parcours de demande et de suivi.
