chargerPlantes();

let boutonPlus = document.getElementById("bouton-plus");
let formulaire = document.getElementById("formulaire-plante");

boutonPlus.addEventListener("click", function() {
    if (afficherTout === false) {
        afficherTout = true;
        boutonPlus.textContent = "Voir moins de plantes";
    } else {
        afficherTout = false;
        boutonPlus.textContent = "Voir plus de plantes";
    }

    filtrerPlantes();
});

document.getElementById("recherche").addEventListener("input", filtrerPlantes);

document.getElementById("filtre-categorie").addEventListener("change", filtrerPlantes);

document.getElementById("tri").addEventListener("change", filtrerPlantes);

formulaire.addEventListener("submit", ajouterPlante);

formulaire.addEventListener("reset", function() {
    document.getElementById("identifiant-plante").value = "";
    document.getElementById("titre-formulaire").textContent = "Ajouter une plante";

    let erreurs = formulaire.querySelectorAll(".erreur");

    erreurs.forEach(function(erreur) {
        erreur.textContent = "";
    });
});

formulaire.addEventListener("input", validerFormulaire);

document.getElementById("formulaire-meteo").addEventListener("submit", afficherMeteo);