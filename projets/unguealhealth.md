# UnguealHealth — plateforme d’aide à l’analyse des ongles

**Dépôt principal :** [projet-de-sante-ongle](https://github.com/richardghostr/projet-de-sante-ongle) · **Itérations privées liées :** [nail-health-helper-4774fbcb](https://github.com/richardghostr/nail-health-helper-4774fbcb), [soft-shine-sync](https://github.com/richardghostr/soft-shine-sync) · **Nature :** prototype web avec service d’inférence d’images.

## 1. Présentation générale

UnguealHealth est un prototype qui relie une interface de suivi à un service d’analyse d’images d’ongles. Il propose des espaces patient, professionnel et administrateur, ainsi qu’un historique des analyses. Le projet est une aide logicielle expérimentale et ne constitue pas un dispositif de diagnostic médical validé.

## 2. Objectifs du projet

L’objectif est de réunir dans une même application l’envoi d’une image, l’analyse automatisée et le suivi de ses résultats. Les objectifs secondaires incluent l’explicabilité visuelle par Grad-CAM, la gestion de comptes et la séparation des rôles. Le contexte de réalisation précis n’est pas détaillé dans le dépôt.

## 3. Fonctionnement et architecture

Le frontend React/TypeScript communique avec une API PHP qui gère les comptes, les profils et les analyses. Le service IA FastAPI reçoit les images, applique un prétraitement, exécute le classifieur PyTorch et peut générer une carte Grad-CAM. Docker Compose décrit le lancement des composants. Les contrôleurs PHP séparent les fonctions patient, professionnel et administrateur. Les dépôts liés représentent des étapes différentes : une version antérieure avec frontend JavaScript modulaire, puis une interface React distincte sans backend embarqué.

## 4. Stack technique et outils

- **React et TypeScript** : interface multipage et appels à l’API.
- **PHP et MySQL/PDO** : API métier et persistance applicative.
- **Python, FastAPI et PyTorch** : service d’inférence et modèle de classification.
- **OpenCV** : prétraitement des images.
- **Grad-CAM** : visualisation des régions ayant contribué à une prédiction.
- **Docker Compose** : orchestration locale des services.

## 5. Détails techniques et choix d’implémentation

Les responsabilités sont séparées entre interface, API métier et inférence. Les tests Python couvrent le prétraitement, le service de modèle et certains cas d’erreur. Des poids de modèle sont présents dans le dépôt, mais leur présence ne démontre ni la qualité clinique ni l’évaluation indépendante du classifieur. Les documents d’architecture contiennent aussi des recommandations qui ne correspondent pas toutes à la stack effectivement implémentée.

## 6. Résultats obtenus

Les routes d’interface, contrôleurs PHP, endpoint FastAPI, modèle, prétraitement et génération de cartes Grad-CAM sont représentés dans le code. **Aucune métrique de précision ni validation indépendante n’est publiée**; les tests disponibles ne remplacent pas une validation médicale. Le dépôt principal contient également des données de développement générées par l’application, qui ne sont pas reproduites dans cette fiche.

## 7. Compétences mobilisées

Développement full-stack, conception d’API, intégration de modèles PyTorch, traitement d’images, explicabilité, séparation de responsabilités et conteneurisation.

## 8. Perspectives d’amélioration

Constituer un protocole de validation avec des données autorisées, mesurer les performances par classe et examiner les biais, documenter consentement et protection des images, renforcer les contrôles d’accès et séparer clairement les environnements de démonstration et d’usage réel.

## 9. Présentation courte pour le portfolio

### Relier une application de suivi à un prototype d’analyse d’images

Plateforme web qui combine gestion de comptes, API métier et service de classification d’images.
Le prototype inclut du prétraitement et une visualisation Grad-CAM, sans revendication de validation clinique.
**Technologies :** React, TypeScript, PHP, FastAPI, PyTorch, OpenCV, Docker.
**Compétences :** intégration IA, API, vision par ordinateur et architecture full-stack.
**Valeur ajoutée :** une démonstration de bout en bout, de l’image utilisateur à une analyse explicable.
