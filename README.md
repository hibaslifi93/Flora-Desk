# FloraDesk — Gestion de pépinière et météo agricole

## Description

FloraDesk est une application web permettant de gérer l’inventaire d’une pépinière et de consulter la météo selon une ville.

Ce projet est développé en HTML, CSS et JavaScript Vanilla, sans framework JavaScript.

## Fonctionnalités

### Tableau de bord

- Affichage du nombre total de références.
- Calcul de la quantité totale de plantes.
- Calcul de la valeur totale du stock en dirhams (DH).
- Mise à jour des indicateurs après chaque ajout, modification ou suppression.

### Gestion de l’inventaire

- Chargement des plantes depuis le fichier `data/plants.json`.
- Affichage des plantes sous forme de cartes.
- Ajout d’une plante avec un identifiant unique.
- Modification d’une plante avec un formulaire prérempli.
- Suppression d’une plante après confirmation.
- Affichage du badge « Stock critique » lorsque la quantité est inférieure ou égale à 5.
- Affichage de quatre plantes au départ, avec un bouton « Voir plus / Voir moins ».
- Message de confirmation après l’enregistrement d’une plante, sans rechargement de la page.

### Recherche, filtrage et tri

- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix ou quantité, dans les deux sens.
- Message lorsqu’aucune plante ne correspond à la recherche.

### Validation du formulaire

- Vérification des champs pendant la saisie et à la soumission.
- Nom obligatoire.
- Quantité entière positive ou nulle.
- Prix strictement positif, avec au maximum deux décimales.
- Catégorie et exposition obligatoires.
- Nom scientifique et URL de l’image optionnels.
- Vérification du format de l’URL lorsqu’une image est renseignée.
- Messages d’erreur associés aux champs.

### Météo par ville

- Recherche d’une ville avec l’API de géocodage Open-Meteo.
- Récupération de la température, de la vitesse du vent et de la probabilité de pluie.
- Affichage d’un conseil d’entretien selon les conditions météo.
- Indicateur de chargement pendant la recherche.
- Message d’erreur en cas de ville introuvable ou de problème réseau.

### Interface

- Affichage adapté aux ordinateurs et aux mobiles.
- Menu de navigation avec bouton pour les petits écrans.
- Labels et attributs ARIA pour faciliter l’utilisation des formulaires.

## Technologies utilisées

- **HTML5** : structure de l’interface.
- **CSS3** : styles et adaptation aux différentes tailles d’écran.
- **JavaScript Vanilla (ES6+)** : événements, affichage dynamique et gestion des données.
- **JSON** : données initiales des plantes.
- **Fetch API et async/await** : chargement des données et requêtes météo.
- **Regex** : validation des champs.
- **Open-Meteo** : géocodage et données météo.
- **Visual Studio Code et Live Server** : développement et lancement local.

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
    ├── images/
    │   ├── logo.png
    │   └── pepiniere.jpg
    └── captures/
        ├── floradesk-desktop.jpeg
        └── floradesk-mobile.jpeg
```

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page, formulaires et modèle des cartes. |
| `style.css` | Styles principaux de l’application. |
| `responsive.css` | Adaptation de l’affichage aux différentes tailles d’écran. |
| `main.js` | Démarrage de l’application et gestion des événements. |
| `inventaire.js` | Chargement et gestion des plantes, recherche, filtre et tri. |
| `ui.js` | Menu, affichage des cartes et calcul des statistiques. |
| `validation.js` | Validation des champs du formulaire. |
| `meteo.js` | Recherche des villes, récupération météo et conseils d’entretien. |
| `plants.json` | Données initiales de l’inventaire. |

## Lancement avec Live Server

### Prérequis

- Visual Studio Code.
- L’extension **Live Server** de Ritwick Dey.
- Un navigateur récent.
- Une connexion Internet pour la météo et les images hébergées en ligne.

### Étapes

1. Récupérer le dossier complet du projet.
2. Ouvrir ce dossier dans Visual Studio Code.
3. Vérifier que le fichier `index.html` se trouve à la racine du dossier.
4. Faire un clic droit sur `index.html`.
5. Sélectionner **Open with Live Server**.
6. Consulter l’application dans le navigateur.

Aucune installation avec npm n’est nécessaire.

Utiliser Live Server pour permettre le chargement du fichier JSON avec `fetch`. L’ouverture directe de `index.html` par double-clic peut bloquer ce chargement.

## Utilisation

1. Consulter les indicateurs du tableau de bord.
2. Saisir une ville et cliquer sur **Consulter la météo**.
3. Rechercher, filtrer ou trier les plantes dans l’inventaire.
4. Remplir le formulaire pour ajouter une plante.
5. Cliquer sur **Modifier** pour changer les informations d’une plante.
6. Cliquer sur **Supprimer**, puis confirmer pour retirer une plante.

Les cartes et les statistiques sont mises à jour sans recharger la page.

## Gestion des données en mémoire

Les données initiales sont chargées depuis `data/plants.json`, puis conservées dans le tableau JavaScript `plantes`.

Les ajouts, modifications et suppressions sont effectués uniquement en mémoire. Ils ne modifient pas le fichier JSON.

**Après un rechargement de la page, les changements sont perdus et les données initiales sont chargées à nouveau.**

Cette version ne possède ni base de données ni sauvegarde avec `localStorage`.

qué ci-dessous.


## API utilisée

Le projet utilise deux services Open-Meteo :

- Le géocodage pour convertir le nom d’une ville en coordonnées.
- Les prévisions météo pour récupérer les conditions à ces coordonnées.

## Améliorations possibles

- Sauvegarder l’inventaire avec `localStorage`.
- Conserver la dernière ville recherchée.
- Ajouter une image de remplacement lorsqu’une photo est absente.
- Exporter l’inventaire au format CSV.
- Ajouter un suivi des dates d’arrosage.


