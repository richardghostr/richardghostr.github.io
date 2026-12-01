# Site institutionnel IST-MAD

**Dépôt principal :** [istmad](https://github.com/richardghostr/istmad) · **Dépôt privé lié :** [MadAcademy](https://github.com/richardghostr/MadAcademy) · **Nature :** site institutionnel avec gestion de contenu.

## 1. Présentation générale

Le site présente l’Institut Supérieur de Technologie et du Management Appliqué au Développement. Il associe une vitrine publique multilingue et une interface d’administration pour actualiser les informations de l’établissement. Les deux dépôts sont des itérations du même projet; `istmad` contient davantage de pages et de modules que le snapshot `MadAcademy`.

## 2. Objectifs du projet

L’application vise à rendre accessibles les informations sur les formations, admissions, actualités et vie étudiante, tout en permettant aux administrateurs de gérer le contenu depuis un back-office. Le support français/anglais et l’affichage responsive répondent à des besoins de publication et d’accès sur différents appareils.

## 3. Fonctionnement et architecture

Les pages PHP rendent le contenu du site et présentent les formations et actualités. L’espace `admin/` gère les utilisateurs, formations, actualités, événements, pages, médias, messages et paramètres. Le schéma SQL fournit la persistance; les répertoires `includes/` et `templates/` partagent les composants communs. La version `istmad` ajoute notamment des pages de recherche et de vie étudiante.

## 4. Stack technique et outils

- **PHP 8 et MySQL 8** : backend et persistance.
- **HTML5, CSS3 et JavaScript ES6+** : pages, mise en forme et interactions.
- **Composer** : dépendances et outils PHP.
- **PHPUnit** : dépendance de test déclarée dans le manifeste.

## 5. Détails techniques et choix d’implémentation

Le contenu est géré via des modules d’administration, plutôt que d’être uniquement codé dans des pages statiques. Le système est conçu pour la traduction et le responsive design. Les tests présents ne sont pas une preuve de validation fiable : certains tests semblent incompatibles avec l’implémentation ou mal formés, et n’ont pas été exécutés pour cette fiche.

## 6. Résultats obtenus

Le dépôt contient le site public, l’authentification de l’administration, des modules de contenu et une base SQL. La documentation détaille l’installation, mais aucun déploiement actif ni validation fonctionnelle indépendante n’est établi par les fichiers consultés.

## 7. Compétences mobilisées

Développement web PHP, modélisation MySQL, interfaces d’administration, gestion de contenu, internationalisation et structuration d’une application en modules.

## 8. Perspectives d’amélioration

Exécuter et corriger les tests, renforcer les contrôles d’accès et la validation des contenus, clarifier la stratégie de traduction et mettre en place une procédure de déploiement reproductible avec sauvegardes.

## 9. Présentation courte pour le portfolio

### Créer une vitrine institutionnelle administrable et bilingue

Site PHP/MySQL qui présente formations, admissions, actualités et vie étudiante.
Un back-office modulaire permet de gérer les contenus, médias et messages.
**Technologies :** PHP, MySQL, HTML, CSS, JavaScript.
**Compétences :** développement web, CRUD, gestion de contenu et internationalisation.
**Valeur ajoutée :** une plateforme éditoriale complète, plutôt qu’un simple site statique.
