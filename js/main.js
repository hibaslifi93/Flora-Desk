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
            let erreurs = document.querySelectorAll("#formulaire-plante .erreur");

  erreurs.forEach(function(erreur) {
    erreur.textContent = "";
  });

   let champs = document.querySelectorAll("#formulaire-plante [aria-invalid]");

  champs.forEach(function(champ) {
    champ.setAttribute("aria-invalid", "false");
});

    });
    document.getElementById("formulaire-plante")
    .addEventListener("input", validerFormulaire);
    document.getElementById("formulaire-meteo")
    .addEventListener("submit", afficherMeteo);