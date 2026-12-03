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

    afficherPlantes(plantes);

});