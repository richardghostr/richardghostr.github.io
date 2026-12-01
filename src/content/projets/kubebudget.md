# KubeBudget — gestion de budget par microservices

**Dépôt :** [KubeBudget](https://github.com/richardghostr/KubeBudget) · **Nature :** prototype d’architecture microservices événementielle.

## 1. Présentation générale

KubeBudget est une application de gestion de budget personnel découpée en services indépendants : authentification, utilisateurs, transactions, règles de budget et notifications. Le dépôt se concentre autant sur les choix d’architecture et d’exploitation que sur les fonctionnalités métier.

## 2. Objectifs du projet

Le système vise à gérer les transactions et à déclencher des réactions lorsque les règles budgétaires sont atteintes. Il sert aussi à mettre en pratique la communication asynchrone, l’isolation des bases de données par service, la conteneurisation, l’orchestration Kubernetes et l’observabilité.

## 3. Fonctionnement et architecture

Le client passe par une passerelle Nginx vers les services Node/Express. Le service transaction publie des événements RabbitMQ; le service budget les consomme et évalue les règles, tandis que le service notification peut envoyer des emails. Chaque service dispose de sa base PostgreSQL. Docker Compose permet un démarrage local; des manifests Kubernetes décrivent les services, l’infrastructure, l’ingress et le monitoring.

## 4. Stack technique et outils

- **Node.js 20 et Express** : API des microservices.
- **PostgreSQL 16** : stockage isolé par domaine/service.
- **RabbitMQ** : transport des événements métier.
- **Nginx** : passerelle HTTP.
- **Docker Compose et Kubernetes** : environnement local et configuration d’orchestration.
- **Prometheus et Grafana** : collecte et consultation des métriques.
- **JWT** : authentification documentée pour le service d’identité.

## 5. Détails techniques et choix d’implémentation

La communication événementielle dissocie l’enregistrement des transactions de l’évaluation des budgets et des notifications. Les manifests incluent des sondes de santé et des paramètres de déploiement. Cette architecture facilite l’évolution séparée des services, au prix d’une exploitation plus complexe qu’une application monolithique.

## 6. Résultats obtenus

Le dépôt contient les cinq services, les configurations Compose/Kubernetes, la passerelle, les dashboards Prometheus/Grafana et un [schéma d’architecture](https://github.com/richardghostr/KubeBudget/blob/main/kubebudget_architecture_overview.svg). Le README fournit une procédure de démarrage locale. Aucun test automatisé ni déploiement effectif sur un cluster n’a été confirmé dans le dépôt; les manifests représentent une configuration, pas la preuve d’une mise en production.

## 7. Compétences mobilisées

Conception de microservices, APIs Node.js, modélisation de données, messaging asynchrone, conteneurisation, orchestration et monitoring.

## 8. Perspectives d’amélioration

Ajouter des tests contractuels et d’intégration couvrant les événements, sécuriser la configuration des secrets, documenter les stratégies de reprise/idempotence et valider le déploiement sur un cluster réel. Des scénarios d’observabilité et de charge compléteraient le prototype.

## 9. Présentation courte pour le portfolio

### Concevoir une gestion de budget distribuée et pilotée par événements

Cinq microservices séparent comptes, transactions, règles budgétaires et notifications.
RabbitMQ relie le traitement métier à une infrastructure conteneurisée et monitorée.
**Technologies :** Node.js, Express, PostgreSQL, RabbitMQ, Docker, Kubernetes, Prometheus.
**Compétences :** architecture distribuée, APIs, événements et observabilité.
**Valeur ajoutée :** un cas concret de conception d’une stack microservices complète.
