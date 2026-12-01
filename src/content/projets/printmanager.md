# PrintManager — gestion de parc d’imprimantes

**Dépôt privé :** [PrintManager](https://github.com/richardghostr/PrintManager) · **Nature :** application d’administration et de suivi d’équipements.

## 1. Présentation générale

PrintManager regroupe des fonctions de gestion d’imprimantes, de consommables, de commandes et de suivi d’activité. Le projet se distingue par la couverture opérationnelle du parc et l’automatisation de certaines opérations, dont des mises à jour via SNMP.

## 2. Objectifs du projet

Le système vise à centraliser les informations sur les équipements et les stocks, faciliter le suivi des interventions et aider à anticiper les ruptures de consommables. Les documents du dépôt décrivent aussi des fonctionnalités de journalisation, d’alertes et de reporting.

## 3. Fonctionnement et architecture

L’application PHP expose des pages d’administration et des points d’accès API. Les modules couvrent les imprimantes, consommables, utilisateurs, journaux et commandes automatiques. Une connexion PDO relie l’application à la base SQL; des scripts et documents expliquent la gestion, les exports et l’automatisation des commandes.

## 4. Stack technique et outils

- **PHP** : logique métier, interfaces et endpoints.
- **MySQL et PDO** : accès aux données relationnelles.
- **SNMP** : lecture ou mise à jour de données d’équipements réseau.
- **SQL** : schéma, scripts et sauvegardes.

Le dépôt ne présente pas de manifeste de dépendances ou de configuration de déploiement standardisée.

## 5. Détails techniques et choix d’implémentation

La séparation des pages d’administration, des API et de la couche de base de données permet de distinguer interface et opérations. Les fonctions documentées incluent l’inventaire, les niveaux de consommables, les historiques et le déclenchement de commandes. Les notes de maintenance montrent un travail d’itération, mais ne constituent pas en elles-mêmes une preuve de qualité ou de couverture fonctionnelle.

## 6. Résultats obtenus

Le dépôt contient des modules pour le suivi des imprimantes, des stocks, des logs, des commandes et des exports. **Aucun test automatisé ni déploiement vérifiable n’est fourni.** Les résultats de performance ou de réduction des coûts ne sont pas mesurés dans les fichiers consultés.

## 7. Compétences mobilisées

Développement PHP, accès SQL via PDO, conception d’API, automatisation de workflows et intégration de protocoles de supervision réseau.

## 8. Perspectives d’amélioration

Ajouter des tests d’intégration de la base et des API SNMP, formaliser la configuration et le déploiement, gérer les erreurs réseau, et documenter les règles d’approvisionnement avec des scénarios reproductibles. Un contrôle des accès et une stratégie de journalisation des données sensibles seraient également à préciser.

## 9. Présentation courte pour le portfolio

### Centraliser le suivi d’un parc d’imprimantes et de ses consommables

Application d’administration PHP pour l’inventaire des équipements, le suivi des stocks et les commandes.
Des endpoints et modules SNMP relient l’outil aux opérations de gestion du parc.
**Technologies :** PHP, PDO, MySQL, SQL, SNMP.
**Compétences :** développement backend, intégration système et automatisation.
**Valeur ajoutée :** un outil métier qui relie inventaire, consommation et approvisionnement.
