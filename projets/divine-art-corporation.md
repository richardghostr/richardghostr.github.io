# Divine Art Corporation — plateforme web et outils de gestion

**Dépôt :** [divine-art-corp](https://github.com/richardghostr/divine-art-corp) · **Nature :** site vitrine, back-office et reporting métier.

## 1. Présentation générale

Cette plateforme présente les services d’une agence de communication et fournit un back-office pour gérer ses activités. Le périmètre couvre marketing, design, multimédia et impression, avec des flux de devis, de projets, de clients et de facturation. Le contexte de réalisation n’est pas détaillé dans le dépôt.

## 2. Objectifs du projet

Le site vise à présenter les services et le portfolio de l’agence, tout en centralisant le traitement des demandes de devis et le suivi client. Les fonctions de reporting et d’export cherchent à rendre les données commerciales et financières consultables depuis l’administration.

## 3. Fonctionnement et architecture

Le frontend PHP expose des pages publiques et des formulaires. Les répertoires `admin/` et `api/` regroupent les écrans de gestion et endpoints dédiés aux devis, clients, finances, contacts et portfolio. Les composants `includes/` fournissent les fonctions communes, l’authentification et le suivi analytique. La base SQL est initialisée par scripts; les endpoints d’export produisent des fichiers et des documents.

## 4. Stack technique et outils

- **PHP 8 et MySQL** : backend et persistance relationnelle.
- **HTML, CSS et JavaScript** : interface publique et administration.
- **Composer** : gestion des dépendances.
- **Dompdf et TCPDF** : génération de documents PDF.
- **PhpSpreadsheet** : exports Excel.
- **PHPMailer** : envoi de courriels.

## 5. Détails techniques et choix d’implémentation

Le projet sépare plusieurs domaines métier dans les pages administratives et les endpoints d’API. Il comprend des exports, des documents de devis/factures, du suivi de navigation et des fonctions de sauvegarde. Ces éléments constituent des capacités implémentées dans le dépôt; le README ne fournit pas de benchmark ni de validation indépendante des contrôles de sécurité annoncés.

## 6. Résultats obtenus

Le code contient le site, le back-office, plusieurs endpoints d’export, la génération de PDF et des modules d’analytics. Aucun indicateur mesuré de performance, de conversion ou de qualité du reporting n’est publié. Les sauvegardes SQL présentes dans le dépôt ne sont pas reprises dans cette fiche.

## 7. Compétences mobilisées

Développement PHP, intégration MySQL, conception d’interfaces d’administration, génération de documents, exports de données et reporting analytique.

## 8. Perspectives d’amélioration

Ajouter une suite de tests pour les flux devis/factures et les exports, centraliser la configuration et les secrets hors du dépôt, contrôler les permissions par rôle et documenter le cycle de vie des sauvegardes et des données de suivi.

## 9. Présentation courte pour le portfolio

### Relier vitrine commerciale, gestion client et reporting dans un même outil

Plateforme web d’agence avec pages de services, devis, portfolio et back-office métier.
Les modules couvrent le suivi client, la facturation PDF, les exports Excel et l’analytics.
**Technologies :** PHP, MySQL, JavaScript, Dompdf, TCPDF, PhpSpreadsheet.
**Compétences :** backend web, reporting, génération de documents et intégration de données.
**Valeur ajoutée :** un outil qui relie présence en ligne et opérations internes de l’agence.
