# Le Gastronome — gestion de restaurant et commandes en ligne

**Dépôt :** [restaurant](https://github.com/richardghostr/restaurant) · **Nature :** application web de commande, réservation et administration.

## 1. Présentation générale

Le Gastronome permet aux clients de consulter un menu, composer un panier, commander et réserver une table. Un back-office séparé prend en charge les plats, catégories, utilisateurs, réservations et commandes.

## 2. Objectifs du projet

L’objectif est de couvrir les parcours numériques courants d’un restaurant et de centraliser le suivi des opérations. Le système cherche à relier la consultation du catalogue aux commandes et réservations, plutôt que de proposer une simple vitrine statique.

## 3. Fonctionnement et architecture

Les pages PHP gèrent les parcours publics et les comptes clients. Le panier est manipulé par des scripts dédiés, dont `ajax_panier.php`; les commandes et réservations sont enregistrées dans la base. `BACKOFFICE/` regroupe l’administration, les statistiques et les opérations CRUD. Le schéma distingue utilisateurs, plats, catégories, commandes, lignes de commande, réservations, messages et suggestions.

## 4. Stack technique et outils

- **PHP 8.2+** : pages serveur et logique métier.
- **MySQL/MariaDB** : stockage du menu, des commandes et réservations.
- **HTML5, CSS3, JavaScript et Bootstrap 5** : interface responsive et interactions.
- **Apache/Nginx ou environnement Laragon** : serveur web documenté.

## 5. Détails techniques et choix d’implémentation

Le modèle sépare les commandes des lignes de plats, et les réservations des comptes, ce qui facilite leur suivi administratif. La gestion du panier inclut des interactions dynamiques. Le dépôt décrit plusieurs mesures de sécurité, mais elles ne sont pas équivalentes à un audit indépendant.

## 6. Résultats obtenus

Le code contient les pages client, la gestion du menu, les réservations, les commandes, l’historique, ainsi qu’un back-office et une page de statistiques. Aucune mesure de performance ou suite de tests automatisée n’est publiée.

## 7. Compétences mobilisées

Développement PHP, modélisation relationnelle, gestion des sessions et rôles, conception de parcours d’achat, CRUD, AJAX et interface responsive.

## 8. Perspectives d’amélioration

Ajouter des tests de bout en bout pour panier, réservation et commande; documenter les règles de disponibilité; renforcer les protections contre les soumissions invalides; et intégrer un environnement de paiement de test si le projet devait traiter de vraies transactions.

## 9. Présentation courte pour le portfolio

### Numériser le parcours client d’un restaurant, du menu à la réservation

Application web avec catalogue de plats, panier dynamique, commandes et réservations.
Un back-office permet de suivre les opérations et de gérer le menu.
**Technologies :** PHP, MySQL, Bootstrap, JavaScript, AJAX.
**Compétences :** développement full-stack web, SQL et workflows métier.
**Valeur ajoutée :** un parcours client complet relié aux outils d’administration du restaurant.
