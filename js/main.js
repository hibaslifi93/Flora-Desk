chargerPlantes();
let boutonPlus = document.getElementById("bouton-plus");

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
document.getElementById("recherche")
    .addEventListener("input", filtrerPlantes);
    document.getElementById("filtre-categorie")
    .addEventListener("change", filtrerPlantes);
    document.getElementById("tri")
    .addEventListener("change", filtrerPlantes);
    document.getElementById("formulaire-plante")
    .addEventListener("submit", ajouterPlante);
    document.getElementById("formulaire-plante")
    .addEventListener("reset", function() {

        document.getElementById("identifiant-plante").value = "";

        document.getElementById("titre-formulaire").textContent =
            "Ajouter une plante";

    });