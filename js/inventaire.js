let plantes = [];

async function chargerPlantes() {

    document.getElementById("chargement-inventaire").hidden = false;

    try {
        let reponse = await fetch("data/plants.json");

        if (!reponse.ok) {
            throw new Error("Erreur de chargement");
        }

        let donnees = await reponse.json();

        plantes = donnees.plants;

        console.log(plantes);
        afficherPlantes(plantes);
        calculerStatistiques();

    } catch (erreur) {
             document.getElementById("erreur-inventaire").textContent = erreur.message;

        document.getElementById("erreur-inventaire").hidden = false;

    }

    document.getElementById("chargement-inventaire").hidden = true;

}

function filtrerPlantes() {

    let recherche = document.getElementById("recherche").value;

    recherche = recherche.toLowerCase();

    let resultat = plantes.filter(function(plante) {

        return plante.name.toLowerCase().includes(recherche)
        || plante.scientificName.toLowerCase().includes(recherche);

    });
      let categorie = document.getElementById("filtre-categorie").value;

if (categorie !== "") {

    resultat = resultat.filter(function(plante) {

        return plante.category === categorie;

    });

}
let tri = document.getElementById("tri").value;

if (tri === "nom-asc") {

    resultat.sort(function(a, b) {
        return a.name.localeCompare(b.name);
    });

} else if (tri === "nom-desc") {

    resultat.sort(function(a, b) {
        return b.name.localeCompare(a.name);
    });

} else if (tri === "prix-asc") {

    resultat.sort(function(a, b) {
        return a.price - b.price;
    });

} else if (tri === "prix-desc") {

    resultat.sort(function(a, b) {
        return b.price - a.price;
    });

} else if (tri === "quantite-asc") {

    resultat.sort(function(a, b) {
        return a.quantity - b.quantity;
    });

} else if (tri === "quantite-desc") {

    resultat.sort(function(a, b) {
        return b.quantity - a.quantity;
    });

}

    afficherPlantes(resultat);

}
function ajouterPlante(event) {

    event.preventDefault();

    let nouvellePlante = {

        id: crypto.randomUUID(),

        name: document.getElementById("nom").value,

        scientificName: document.getElementById("nom-scientifique").value,

        category: document.getElementById("categorie").value,

        exposition: document.getElementById("exposition").value,

        quantity: Number(document.getElementById("quantite").value),

        price: Number(document.getElementById("prix").value),

        image: document.getElementById("image").value

    };

    plantes.push(nouvellePlante);

    filtrerPlantes();

    calculerStatistiques();

    document.getElementById("formulaire-plante").reset();

    document.getElementById("message-formulaire").textContent =
        "Plante ajoutée avec succès";

}
function supprimerPlante(id) {

    let confirmation = confirm("Voulez-vous supprimer cette plante ?");

    if (confirmation === true) {

        plantes = plantes.filter(function(plante) {

            return plante.id !== id;

        });

        filtrerPlantes();

        calculerStatistiques();

    }

}