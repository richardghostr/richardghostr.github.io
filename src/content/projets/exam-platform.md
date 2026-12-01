# Exam Platform — plateforme de gestion d’examens en ligne

**Dépôt :** [exam-platform](https://github.com/richardghostr/exam-platform) · **Nature :** application web pour étudiants, enseignants et administrateurs.

## 1. Présentation générale

Exam Platform organise la création d’examens, leur passation par les étudiants et la consultation des résultats. Le dépôt comprend également des modules de surveillance côté navigateur. Le contexte de réalisation n’est pas détaillé dans le dépôt.

## 2. Objectifs du projet

L’objectif est de couvrir le cycle d’un examen : préparation des questions, inscriptions, sessions, soumission des réponses, correction et restitution des résultats. La surveillance vise à consigner certains incidents pendant une épreuve, sans que le dépôt établisse la validité d’un dispositif de proctoring.

## 3. Fonctionnement et architecture

Les espaces `teacher/`, `student/` et `admin/` répartissent les parcours selon les rôles. Les pages et APIs gèrent examens, réponses, résultats et signalements. Le schéma SQL distingue utilisateurs, cours, questions, tentatives, sessions et incidents. Des scripts navigateur couvrent notamment le suivi caméra/visage, du regard, de l’audio et de l’écran.

## 4. Stack technique et outils

- **PHP** : application serveur et pages par rôle.
- **MySQL** : stockage relationnel des examens et résultats.
- **JavaScript navigateur** : interactions et modules de surveillance.
- **Composer** : gestion des dépendances PHP, dont des bibliothèques de génération de documents et tableurs.

## 5. Détails techniques et choix d’implémentation

Les tentatives, réponses et résultats sont modélisés séparément, ce qui facilite le suivi d’un examen et de ses soumissions. Les incidents de surveillance sont aussi enregistrés dans une structure dédiée. Les contrôles côté navigateur signalent des événements; ils ne constituent pas une preuve fiable d’identité ou de fraude et ne démontrent pas une évaluation indépendante de la précision.

## 6. Résultats obtenus

Les parcours d’examen, de notation et de reporting sont présents dans le code, ainsi que des modules de surveillance et leurs ressources de modèles. Le dépôt ne contient pas de suite automatisée identifiée ni de preuve de déploiement. La conformité, l’accessibilité et l’efficacité des fonctions de surveillance ne sont pas évaluées.

## 7. Compétences mobilisées

Développement PHP, modélisation SQL, gestion des rôles et sessions, workflows d’évaluation, génération de rapports et intégration JavaScript navigateur.

## 8. Perspectives d’amélioration

Ajouter des tests couvrant les rôles, la soumission et le calcul des résultats; renforcer la sécurité des sessions; documenter la conservation et le consentement pour les données audio/vidéo; et évaluer les modules de surveillance avant tout usage à enjeux.

## 9. Présentation courte pour le portfolio

### Gérer un examen en ligne, de sa création à la restitution des résultats

Plateforme PHP/MySQL avec espaces enseignant, étudiant et administration.
Elle gère sessions, réponses, résultats et signalements navigateur, sans revendiquer une surveillance validée.
**Technologies :** PHP, MySQL, JavaScript, Composer.
**Compétences :** workflows web, modélisation relationnelle et gestion des rôles.
**Valeur ajoutée :** une application structurée autour du cycle complet d’évaluation.
