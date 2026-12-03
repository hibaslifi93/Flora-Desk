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

    } catch (erreur) {

        document.getElementById("erreur-inventaire").textContent =
            "Impossible de charger les plantes";

        document.getElementById("erreur-inventaire").hidden = false;

    }

    document.getElementById("chargement-inventaire").hidden = true;

}

