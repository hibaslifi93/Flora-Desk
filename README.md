# FloraDesk — Gestion de pépinière et météo agricole

## Description

FloraDesk est une application web qui aide à gérer l'inventaire d'une pépinière. Elle permet de consulter les plantes, de suivre les quantités disponibles et de calculer la valeur du stock en dirhams (DH).

Ce projet pédagogique utilise HTML, CSS et JavaScript Vanilla, sans framework JavaScript. Il comprend aussi une section météo par ville, prévue pour aider à adapter l'entretien et l'arrosage des plantes.

## Fonctionnalités

### Tableau de bord

- Nombre total de références enregistrées.
- Quantité totale de plantes en stock.
- Valeur totale de l'inventaire : somme des quantités multipliées par les prix unitaires.
- Mise à jour des indicateurs après un ajout, une modification ou une suppression.

### Inventaire des plantes

- Chargement des données initiales depuis `data/plants.json` avec `fetch` et `async/await`.
- Affichage des plantes sous forme de cartes : nom, nom scientifique, catégorie, exposition, quantité, prix et image.
- Ajout d'une plante avec un identifiant unique généré par `crypto.randomUUID()`.
- Modification d'une plante à partir d'un formulaire prérempli.
- Suppression après confirmation.
- Badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.
- Affichage de quatre plantes au départ, avec un bouton « Voir plus / Voir moins ».
- Message lorsqu'aucune plante ne correspond à la recherche.
- Indicateur de chargement et message en cas d'erreur de chargement de l'inventaire.

### Recherche, filtre et tri

- Recherche dynamique par nom commun ou nom scientifique.
- Filtre par catégorie.
- Tri par nom, prix ou quantité, dans les deux sens.

### Formulaire

- Validation pendant la saisie et lors de l'enregistrement.
- Vérification du nom, de la quantité entière positive ou nulle et du prix strictement positif avec des expressions régulières (Regex).
- Choix obligatoire d'une catégorie et d'une exposition.
- Nom scientifique et URL de l'image optionnels.
- Vérification du format de l'URL de l'image lorsqu'elle est renseignée.
- Messages d'erreur associés aux champs et attributs ARIA pour l'accessibilité.

### Météo par ville

Le brief prévoit l'utilisation d'Open-Meteo pour afficher la température, le vent, les informations de pluie et un conseil d'entretien selon la ville saisie. L'interface contient les zones de résultat, de chargement et d'erreur.

**À vérifier dans la version finale :** le bon fonctionnement des requêtes météo. Le contenu de `meteo.js` transmis dans la conversation était une copie du code d'inventaire ; il ne permet donc pas de confirmer l'intégration de l'API.

## Technologies utilisées

- **HTML5** : structure des pages, formulaires et modèle de carte avec `<template>`.
- **CSS3** : présentation de l'interface et styles responsive.
- **JavaScript Vanilla (ES6+)** : événements, manipulation du DOM et gestion des données.
- **JSON** : stockage des données initiales des plantes.
- **Fetch API et async/await** : chargement asynchrone des données.
- **Open-Meteo** : service météo prévu par le brief.
- **Visual Studio Code et Live Server** : lancement local du projet.

## Structure du projet

```text
FloraDesk/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── inventaire.js
│   ├── ui.js
│   ├── validation.js
│   └── meteo.js
├── data/
│   └── plants.json
└── assets/
    └── images/
        ├── logo.png
        └── pepiniere.jpg
```

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de l'interface et formulaires. |
| `css/style.css` | Styles principaux. |
| `css/responsive.css` | Adaptation de l'affichage aux différentes tailles d'écran. |
| `js/main.js` | Démarrage de l'application et branchement des événements. |
| `js/inventaire.js` | Chargement, recherche, filtrage, tri, ajout, modification et suppression des plantes. |
| `js/ui.js` | Affichage des cartes, menu et calcul des indicateurs. |
| `js/validation.js` | Vérification des champs du formulaire. |
| `js/meteo.js` | Fichier destiné aux requêtes météo et à leurs résultats. |
| `data/plants.json` | Données initiales, dans un objet contenant un tableau `plants`. |

## Lancer le projet avec Live Server

### Prérequis

- Visual Studio Code.
- L'extension **Live Server** de Ritwick Dey installée dans VS Code.
- Un navigateur récent.
- Une connexion Internet pour les requêtes météo et les images hébergées en ligne.

### Étapes

1. Récupérer le dossier complet du projet et le décompresser si nécessaire.
2. Ouvrir Visual Studio Code.
3. Choisir **Fichier > Ouvrir un dossier**, puis sélectionner le dossier qui contient `index.html`.
4. Faire un clic droit sur `index.html`.
5. Cliquer sur **Open with Live Server**.
6. L'application s'ouvre dans le navigateur à l'adresse locale indiquée par Live Server.

Aucune installation de dépendances avec npm n'est nécessaire.

Utiliser Live Server plutôt qu'un double-clic sur `index.html` : le chargement de `plants.json` avec `fetch` nécessite de servir le projet via HTTP.

## Gestion des données en mémoire

Au démarrage, les plantes sont chargées depuis `data/plants.json` et placées dans le tableau JavaScript `plantes`.

Les ajouts, modifications et suppressions restent **uniquement en mémoire pendant l'utilisation de la page**. Ils ne modifient pas le fichier JSON.

**Après un rechargement de la page, les changements sont perdus et les données initiales du fichier JSON sont chargées à nouveau.** Le code d'inventaire fourni n'utilise ni base de données ni `localStorage`. La sauvegarde avec `localStorage` est un bonus du brief.

## Captures d'écran — à compléter


