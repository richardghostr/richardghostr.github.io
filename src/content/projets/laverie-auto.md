# Gestion de laverie automobile

**Dépôt privé :** [Laverie](https://github.com/richardghostr/Laverie) · **Nature :** application de gestion et suivi d’activité.

## 1. Présentation générale

Cette application gère une laverie automobile avec deux niveaux d’accès : administrateur et gestionnaire. Elle organise les clients, véhicules, employés, services, factures et opérations de lavage, ainsi que des statistiques de vente.

## 2. Objectifs du projet

Le projet vise à enregistrer les prestations et à rendre les opérations de gestion consultables dans une seule application. Une règle de partage des recettes est documentée : 40 % du montant d’un lavage pour l’employé chargé du service et 60 % pour l’entreprise.

## 3. Fonctionnement et architecture

Les utilisateurs se connectent avec des rôles distincts. Le gestionnaire enregistre les lavages et gère clients et véhicules; l’administration gère aussi employés, produits, fournisseurs, factures et statistiques. Le schéma SQL sépare les entités métier. Des pages d’export produisent des listes et factures.

## 4. Stack technique et outils

- **PHP** : pages d’administration, gestion et authentification.
- **MySQL** : données relationnelles des clients, employés, factures, véhicules et services.
- **HTML, CSS et JavaScript** : interface et interactions.
- **SQL** : schéma initial de la base.

## 5. Détails techniques et choix d’implémentation

La séparation des espaces admin/gestionnaire reflète les responsabilités de l’activité. Les commissions sont calculées au moment de l’enregistrement d’un lavage selon la règle métier documentée. Le code fournit des tableaux de bord et des exports, mais aucune évaluation financière de la règle ou des performances du système n’est publiée.

## 6. Résultats obtenus

Le dépôt contient les modules de gestion des prestations, des clients, des véhicules, des employés et des factures, avec statistiques et exports. Aucun test automatisé ni mesure d’usage en production n’est documenté.

## 7. Compétences mobilisées

Développement PHP, SQL, gestion des rôles, automatisation de calculs métier, reporting et conception de tableaux de bord.

## 8. Perspectives d’amélioration

Ajouter des tests sur le calcul des commissions et les autorisations, formaliser la traçabilité des corrections de facture, améliorer les exports comptables et documenter une procédure de sauvegarde/restauration de la base.

## 9. Présentation courte pour le portfolio

### Suivre les prestations et les recettes d’une laverie automobile

Application de gestion pour enregistrer lavages, véhicules, clients et factures.
Les espaces administrateur et gestionnaire séparent les opérations et le pilotage.
**Technologies :** PHP, MySQL, SQL, JavaScript.
**Compétences :** développement métier, rôles, calcul et reporting.
**Valeur ajoutée :** automatisation des opérations récurrentes et de la règle de commission.
