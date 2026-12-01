# Plateforme e-commerce MERN

**Dépôt :** [MERN_Stack_Project_Ecommerce_Hayroo](https://github.com/richardghostr/MERN_Stack_Project_Ecommerce_Hayroo) · **Nature :** application web full-stack de commerce en ligne.

## 1. Présentation générale

Cette application e-commerce associe une interface React à une API Node.js/Express et à une base MongoDB. Le dépôt organise le projet en deux parties, `client/` et `server/`, et documente une intégration de paiement Braintree.

## 2. Objectifs du projet

Le projet couvre les principaux parcours d’une boutique en ligne : consulter des produits, gérer des comptes et des commandes, puis traiter un paiement. Il met en pratique une architecture JavaScript de bout en bout et une séparation entre interface et backend.

## 3. Fonctionnement et architecture

Le frontend React communique avec le serveur Express. Les routes et contrôleurs backend gèrent les utilisateurs, produits, catégories et commandes; Mongoose relie ces ressources à MongoDB. Le README donne des instructions de lancement local et décrit un déploiement du backend sur Render avec MongoDB Atlas. Des identifiants de paiement doivent être fournis via l’environnement, sans réutiliser de valeurs d’exemple.

## 4. Stack technique et outils

- **JavaScript et Node.js** : logique client et serveur.
- **React 16** : interface utilisateur.
- **Express** : API backend.
- **MongoDB et Mongoose** : stockage documentaire et modèles.
- **Braintree** : intégration de paiement décrite par le projet.
- **npm** : installation des dépendances côté client et serveur.

## 5. Détails techniques et choix d’implémentation

La séparation en deux applications permet de déployer le backend indépendamment du client. Les routes et contrôleurs organisent les ressources de la boutique. La version utilisée est ancienne; la procédure de déploiement est documentée, mais aucun manifeste ou résultat n’atteste d’un service encore déployé. Le script de test backend est un placeholder et n’exécute pas de véritable suite.

## 6. Résultats obtenus

Le dépôt contient des composants d’interface, un serveur Express, des contrôleurs et une intégration de paiement. Le README fournit une vidéo de démonstration et des étapes de mise en route. Aucun résultat de test automatisé ni validation de paiement en environnement réel n’est documenté.

## 7. Compétences mobilisées

Développement full-stack JavaScript, conception d’API REST, modélisation MongoDB, intégration de paiement et séparation frontend/backend.

## 8. Perspectives d’amélioration

Mettre à jour les dépendances, ajouter des tests d’API et de parcours de commande, sécuriser la configuration des paiements, documenter les rôles et les erreurs métier, puis valider le déploiement dans un environnement de test.

## 9. Présentation courte pour le portfolio

### Construire une boutique en ligne avec un backend JavaScript séparé

Application e-commerce composée d’un client React et d’une API Express reliée à MongoDB.
Le parcours couvre les produits, comptes, commandes et une intégration Braintree documentée.
**Technologies :** React, Node.js, Express, MongoDB, Mongoose, Braintree.
**Compétences :** full-stack, APIs, bases NoSQL et paiements en ligne.
**Valeur ajoutée :** une architecture complète mettant en pratique les principaux flux d’une boutique.
